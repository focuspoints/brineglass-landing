// Canvas vocabulary: seeded texture, paths, panels, wrapped prose and letterspaced lettering.
/** The game's deliberate palette: indigo weather, teal water, one amber source, bone paper. */
export const PALETTE = {
 ink: '#050b0f',
 inkSoft: '#08141a',
 night: '#0b1c24',
 deep: '#102a33',
 deepTeal: '#173b42',
 teal: '#23555b',
 tealLit: '#3f7f7c',
 fog: '#a8c2bb',
 fogDim: '#6f918c',
 bone: '#ece3cd',
 boneDim: '#c8bda4',
 paper: '#d7c9ac',
 amber: '#ffb451',
 amberHot: '#ffe0a1',
 amberDeep: '#c4782c',
 scarlet: '#b5322c',
 scarletDark: '#7d201e',
 rust: '#88412f',
 brass: '#b58a4d',
 brassDark: '#6d5229',
 white: '#f6f0df',
 black: '#03080b',
};
export function clamp(value, low, high) {
 return value < low ? low : value > high ? high : value;
}
export function lerp(a, b, t) {
 return a + (b - a) * t;
}
/** A small deterministic random source, so the painted grain is the same on every visit. */
export function makeRng(seed) {
 let a = seed >>> 0;
 return function next() {
  a += 0x6d2b79f5;
  let t = a;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
 };
}
/** A rounded rectangle path. */
export function roundRect(ctx, x, y, w, h, r) {
 const radius = Math.min(r, w / 2, h / 2);
 ctx.beginPath();
 ctx.moveTo(x + radius, y);
 ctx.lineTo(x + w - radius, y);
 ctx.arcTo(x + w, y, x + w, y + radius, radius);
 ctx.lineTo(x + w, y + h - radius);
 ctx.arcTo(x + w, y + h, x + w - radius, y + h, radius);
 ctx.lineTo(x + radius, y + h);
 ctx.arcTo(x, y + h, x, y + h - radius, radius);
 ctx.lineTo(x, y + radius);
 ctx.arcTo(x, y, x + radius, y, radius);
 ctx.closePath();
}
export function fillRoundRect(ctx, x, y, w, h, r) {
 roundRect(ctx, x, y, w, h, r);
 ctx.fill();
}
export function strokeRoundRect(ctx, x, y, w, h, r) {
 roundRect(ctx, x, y, w, h, r);
 ctx.stroke();
}
/** A closed polygon from [x, y] pairs. */
export function polygon(ctx, points) {
 ctx.beginPath();
 ctx.moveTo(points[0][0], points[0][1]);
 for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
 ctx.closePath();
}
/** Draws letter-by-letter with a fixed gap; used for the title and the little brass plaques. */
export function drawSpacedText(ctx, text, x, y, spacing, align = 'left') {
 const widths = [];
 let total = 0;
 for (const ch of text) {
  const w = ctx.measureText(ch).width;
  widths.push(w);
  total += w;
 }
 total += spacing * Math.max(0, widths.length - 1);
 let cursor = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
 for (let i = 0; i < widths.length; i += 1) {
  ctx.fillText(text[i], cursor, y);
  cursor += widths[i] + spacing;
 }
 return total;
}
/** Greedy word wrap for dialogue and captions. */
export function wrapLines(ctx, text, maxWidth) {
 const words = text.split(/\s+/);
 const lines = [];
 let line = '';
 for (const word of words) {
  const test = line === '' ? word : `${line} ${word}`;
  if (line !== '' && ctx.measureText(test).width > maxWidth) {
   lines.push(line);
   line = word;
  } else {
   line = test;
  }
 }
 if (line !== '') lines.push(line);
 return lines;
}
/** A soft radial wash: the workhorse for fog, lamp light and auras. */
export function radialWash(ctx, x, y, r0, r1, stops) {
 const gradient = ctx.createRadialGradient(x, y, r0, x, y, r1);
 for (const [at, color] of stops) gradient.addColorStop(at, color);
 ctx.fillStyle = gradient;
 ctx.beginPath();
 ctx.arc(x, y, r1, 0, Math.PI * 2);
 ctx.fill();
}
/** A vertical gradient rectangle. */
export function verticalWash(ctx, x, y, w, h, stops) {
 const gradient = ctx.createLinearGradient(0, y, 0, y + h);
 for (const [at, color] of stops) gradient.addColorStop(at, color);
 ctx.fillStyle = gradient;
 ctx.fillRect(x, y, w, h);
}
/** A wavering horizontal band, used for water and fog edges. */
export function wavyBand(ctx, x0, x1, y, amplitude, step, phase) {
 ctx.beginPath();
 ctx.moveTo(x0, y);
 for (let x = x0; x <= x1; x += step) {
  const yy = y + Math.sin(x * 0.016 + phase) * amplitude + Math.sin(x * 0.043 + phase * 1.7) * amplitude * 0.35;
  ctx.lineTo(x, yy);
 }
}
/**
 * Draws a figure as a near-black painted silhouette with a faint rim on the lamp side. `body`
 * is called inside a translated, facing-flipped frame whose origin is the figure's feet.
 */
export function withFigure(ctx, x, y, facing, scale, body) {
 ctx.save();
 ctx.translate(x, y);
 ctx.scale(facing * scale, scale);
 body();
 ctx.restore();
}
/** A soft, slightly irregular painted edge, so shapes do not read as clean vector rectangles. */
export function grainPath(ctx, points, rng, jitter) {
 ctx.beginPath();
 for (let i = 0; i < points.length; i += 1) {
  const [x, y] = points[i];
  const jx = x + (rng() - 0.5) * jitter;
  const jy = y + (rng() - 0.5) * jitter;
  if (i === 0) ctx.moveTo(jx, jy);
  else ctx.lineTo(jx, jy);
 }
 ctx.closePath();
}
