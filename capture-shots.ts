// Captures the four screenshots from the real game, using the deterministic ?shot= staging.
// It starts serve.ts, opens each URL in headless Chrome, waits for window.__shotReady, and writes
// JPEGs under screenshots/. Playwright is only needed for this recapture, never to play the game.
//
//   node capture-shots.ts
//   PLAYWRIGHT_MODULE=/path/to/node_modules/playwright node capture-shots.ts
//   CHROME_PATH=/usr/bin/google-chrome node capture-shots.ts
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const require = createRequire(import.meta.url);

function loadPlaywright() {
  const candidates = [
    process.env.PLAYWRIGHT_MODULE,
    'playwright',
    'playwright-core',
  ].filter(Boolean);
  for (const candidate of candidates) {
    try {
      return require(candidate);
    } catch {
      // Try the next place the caller said Playwright might be.
    }
  }
  console.error('capture-shots.ts: Playwright not found. Install it, or set PLAYWRIGHT_MODULE to its package directory.');
  process.exit(1);
}

const { chromium } = loadPlaywright();
const port = Number(process.env.CAPTURE_PORT || 8124);
const base = `http://127.0.0.1:${port}`;
const chromePath = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const shots = JSON.parse(await readFile(join(here, 'shots.json'), 'utf8'));
const outDir = join(here, 'screenshots');
await mkdir(outDir, { recursive: true });

const server = spawn(process.execPath, [join(here, 'serve.ts'), '--port', String(port)], {
  cwd: here,
  stdio: 'ignore',
});

async function waitForServer() {
  for (let i = 0; i < 80; i += 1) {
    try {
      const response = await fetch(base + '/');
      if (response.ok) return;
    } catch {
      // Not up yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('serve.ts did not answer in time');
}

async function waitForStableShot(page) {
  await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 20000 });
  await page.waitForTimeout(250);
}

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
  });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  for (const shot of shots) {
    await page.goto(`${base}/${shot.query}`, { waitUntil: 'load' });
    await waitForStableShot(page);
    const target = join(outDir, shot.name);
    let bytes = null;
    let usedQuality = 0;
    for (const quality of [92, 88, 84, 80, 76, 72, 68, 64]) {
      const buffer = await page.screenshot({ type: 'jpeg', quality });
      if (buffer.length <= 262144) {
        bytes = buffer;
        usedQuality = quality;
        break;
      }
    }
    if (!bytes) throw new Error(`${shot.name} cannot be written under 256 KiB as a JPEG`);
    await writeFile(target, bytes);
    const size = (await stat(target)).size;
    console.log(`${shot.name}: ${size} bytes, quality ${usedQuality}, 1280x800`);
  }
  if (pageErrors.length > 0) {
    console.error('page errors while capturing:\n' + pageErrors.join('\n'));
    process.exitCode = 1;
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  server.kill('SIGTERM');
}
