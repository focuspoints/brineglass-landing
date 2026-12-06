// The painter: cached landing layers, ferry, fog, lamp light, figures in depth, rain and rings.
import { radialWash } from './drawing.js';
import { drawBoothGlow, drawFarLayer, drawFerry, drawNearLayer, drawRain, drawWaterShimmer } from './art-landing.js';
import { drawIvo, drawMira, drawWren } from './art-figures.js';
import { CAST } from './scene.js';
let farCanvas = null;
let nearCanvas = null;
let nearKey = '';
let fogSprites = null;
function makeCanvas(w, h) {
 const canvas = document.createElement('canvas');
 canvas.width = w;
 canvas.height = h;
 return canvas;
}
function ensureFar() {
 if (farCanvas) return farCanvas;
 farCanvas = makeCanvas(1280, 800);
 drawFarLayer(farCanvas.getContext('2d'));
 return farCanvas;
}
function backdropKey(state) {
 const f = state.flags;
 return [
  f.lanternLit, f.ticketFound, f.crateOpen, f.wickTaken, f.oilTaken,
  f.boothOpen, f.clapperTaken, f.stampTaken, f.clapperInBell, f.dialMark,
 ].join('|');
}
function ensureNear(state) {
 const key = backdropKey(state);
 if (nearCanvas && key === nearKey) return nearCanvas;
 nearCanvas = makeCanvas(1280, 800);
 drawNearLayer(nearCanvas.getContext('2d'), state);
 nearKey = key;
 return nearCanvas;
}
function makeFogSprite(seed) {
 const canvas = makeCanvas(760, 280);
 const ctx = canvas.getContext('2d');
 let a = seed;
 const rng = () => {
  a = (a * 1664525 + 1013904223) >>> 0;
  return a / 4294967296;
 };
 for (let i = 0; i < 22; i += 1) {
  const x = 60 + rng() * 640;
  const y = 90 + rng() * 110;
  const r = 70 + rng() * 150;
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  const alpha = 0.035 + rng() * 0.05;
  grad.addColorStop(0, `rgba(190, 214, 206, ${alpha})`);
  grad.addColorStop(0.6, `rgba(166, 196, 190, ${alpha * 0.55})`);
  grad.addColorStop(1, 'rgba(150, 184, 180, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.45, rng() * 0.2 - 0.1, 0, Math.PI * 2);
  ctx.fill();
 }
 return canvas;
}
function ensureFog() {
 if (fogSprites) return fogSprites;
 fogSprites = [makeFogSprite(17), makeFogSprite(83), makeFogSprite(151)];
 return fogSprites;
}
function drawFogBand(ctx, index, x, y, width, alpha, time) {
 const sprites = ensureFog();
 const sprite = sprites[index % sprites.length];
 ctx.save();
 ctx.globalAlpha = alpha;
 ctx.drawImage(sprite, x, y, width, (width / 760) * 280);
 ctx.restore();
}
/** The lamp's warm world: halo, wet reflection, and a soft wash across the boards. */
function drawLanternLight(ctx, state) {
 if (!state.flags.lanternLit) return;
 const t = state.time;
 const flicker = 0.92 + Math.sin(t * 7.3) * 0.04 + Math.sin(t * 13.1 + 1.3) * 0.025;
 radialWash(ctx, 300, 372, 40, 520, [
  [0, `rgba(255, 190, 104, ${0.20 * flicker})`],
  [0.35, `rgba(255, 164, 76, ${0.09 * flicker})`],
  [1, 'rgba(255, 160, 70, 0)'],
 ]);
 radialWash(ctx, 300, 376, 4, 120, [
  [0, `rgba(255, 246, 210, ${0.72 * flicker})`],
  [0.18, `rgba(255, 208, 128, ${0.38 * flicker})`],
  [0.55, `rgba(255, 172, 76, ${0.13 * flicker})`],
  [1, 'rgba(255, 160, 70, 0)'],
 ]);
 ctx.save();
 const pool = ctx.createRadialGradient(300, 664, 4, 300, 668, 180);
 pool.addColorStop(0, `rgba(255, 190, 98, ${0.28 * flicker})`);
 pool.addColorStop(0.45, `rgba(255, 172, 78, ${0.12 * flicker})`);
 pool.addColorStop(1, 'rgba(255, 164, 70, 0)');
 ctx.fillStyle = pool;
 ctx.beginPath();
 ctx.ellipse(300, 668, 185, 48, 0, 0, Math.PI * 2);
 ctx.fill();
 const smear = ctx.createLinearGradient(0, 620, 0, 748);
 smear.addColorStop(0, `rgba(255, 190, 96, ${0.30 * flicker})`);
 smear.addColorStop(1, 'rgba(255, 180, 80, 0)');
 ctx.fillStyle = smear;
 ctx.beginPath();
 ctx.moveTo(286, 616);
 ctx.lineTo(314, 616);
 ctx.lineTo(346, 744);
 ctx.lineTo(254, 744);
 ctx.closePath();
 ctx.fill();
 ctx.restore();
 for (let i = 0; i < 5; i += 1) {
  const yy = 628 + i * 22;
  const drift = Math.sin(t * 1.1 + i) * 10;
  ctx.strokeStyle = `rgba(255, 205, 128, ${0.12 - i * 0.017})`;
  ctx.lineWidth = 2 - i * 0.2;
  ctx.beginPath();
  ctx.moveTo(300 - 52 + i * 8 + drift, yy);
  ctx.lineTo(300 - 14 + i * 4 + drift, yy + 1);
  ctx.stroke();
 }
}
/** Cold moonlight caught in the dead lamp: enough to make it the eye of the scene. */
function drawColdLantern(ctx, state) {
 if (state.flags.lanternLit) return;
 const breath = 0.9 + Math.sin(state.time * 1.3) * 0.1;
 radialWash(ctx, 300, 374, 12, 185, [
  [0, `rgba(186, 219, 208, ${0.055 * breath})`],
  [0.45, `rgba(148, 190, 184, ${0.028 * breath})`],
  [1, 'rgba(130, 175, 172, 0)'],
 ]);
 radialWash(ctx, 300, 648, 4, 110, [
  [0, 'rgba(147, 188, 180, 0.05)'],
  [1, 'rgba(130, 175, 172, 0)'],
 ]);
}
/** Pale rings leaving the fog bell once it has spoken. */
function drawBellRings(ctx, state) {
 if (!state.flags.bellRung) return;
 const phase = state.screen === 'ending' ? state.endingT : state.time;
 ctx.save();
 for (let i = 0; i < 3; i += 1) {
  const progress = ((phase * 0.28 + i * 0.33) % 1);
  const rx = 52 + progress * 86;
  const ry = 40 + progress * 62;
  ctx.strokeStyle = `rgba(226, 233, 211, ${0.22 * (1 - progress)})`;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(944, 456, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
 }
 ctx.restore();
}
/**
 * Paints one complete frame of the landing. UI is drawn afterwards, so this never covers a
 * dialogue line or an inventory icon.
 */
export function paintScene(ctx, state) {
 const t = state.time;
 ctx.clearRect(0, 0, 1280, 800);
 ctx.drawImage(ensureFar(), 0, 0);
 const castOff = state.flags.castOff;
 const ferryOffset = castOff ? -Math.min(170, state.endingT * 34) : 0;
 drawFerry(ctx, ferryOffset, castOff);
 drawWaterShimmer(ctx, t);
 drawFogBand(ctx, 0, -180 + ((t * 5) % 260), 300, 900, 0.55, t);
 drawFogBand(ctx, 1, 420 - ((t * 4) % 300), 420, 1000, 0.45, t);
 ctx.drawImage(ensureNear(state), 0, 0);
 drawBoothGlow(ctx, state, t);
 drawLanternLight(ctx, state);
 drawColdLantern(ctx, state);
 drawBellRings(ctx, state);
 if (castOff) {
  drawIvo(ctx, 758, 664, { lit: state.flags.lanternLit, scale: 1, facing: 1, holdingRope: true, time: t });
  drawWren(ctx, { ...state.wren, x: 858, y: 668 }, { lit: state.flags.lanternLit, scale: 1 });
  const mira = state.mira
   ? { ...state.mira, x: Math.max(940, state.mira.x), walking: false, facing: -1 }
   : { x: 952, y: 668, facing: -1, walking: false, phase: 1 };
  drawMira(ctx, mira, { lit: state.flags.lanternLit, scale: 1 });
 } else {
  drawIvo(ctx, CAST.ivo.x, CAST.ivo.y, { lit: state.flags.lanternLit, scale: 1, facing: -1, time: t });
  drawWren(ctx, state.wren, { lit: state.flags.lanternLit, scale: 1 });
  if (state.mira) drawMira(ctx, state.mira, { lit: state.flags.lanternLit, scale: 1 });
 }
 drawFogBand(ctx, 2, 260 - ((t * 7) % 420), 210, 1100, 0.34, t);
 drawFogBand(ctx, 1, -320 + ((t * 6) % 380), 500, 980, 0.26, t);
 drawRain(ctx, t);
 const vignette = ctx.createRadialGradient(610, 430, 260, 640, 430, 830);
 vignette.addColorStop(0, 'rgba(3, 8, 10, 0)');
 vignette.addColorStop(1, 'rgba(2, 6, 8, 0.42)');
 ctx.fillStyle = vignette;
 ctx.fillRect(0, 0, 1280, 800);
}
