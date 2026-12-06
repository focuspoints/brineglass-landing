// The still landing: sky, moon, water, dock, lantern, crate, bench, bell frame, booth and dial.
import { fillRoundRect, makeRng, polygon, radialWash, roundRect } from './drawing.js';
import { DIAL, DIAL_MARKS } from './scene.js';
import { drawClapperProp, drawOilCanProp, drawStampProp, drawTicketProp, drawWickProp } from './art-items.js';
const HORIZON = 428;
const WATER_BOTTOM = 572;
const DOCK_BACK = 556;
/** The frozen part of the scene: sky, moon haze, far shore, and the channel water. */
export function drawFarLayer(ctx) {
 const sky = ctx.createLinearGradient(0, 0, 0, HORIZON);
 sky.addColorStop(0, '#050c12');
 sky.addColorStop(0.45, '#0a1a22');
 sky.addColorStop(0.8, '#15323a');
 sky.addColorStop(1, '#204249');
 ctx.fillStyle = sky;
 ctx.fillRect(0, 0, 1280, HORIZON);
 radialWash(ctx, 1010, 142, 10, 260, [
  [0, 'rgba(214, 228, 218, 0.22)'],
  [0.22, 'rgba(188, 210, 202, 0.11)'],
  [1, 'rgba(188, 210, 202, 0)'],
 ]);
 ctx.fillStyle = 'rgba(223, 231, 219, 0.19)';
 ctx.beginPath();
 ctx.arc(1010, 142, 33, 0, Math.PI * 2);
 ctx.fill();
 ctx.fillStyle = 'rgba(240, 238, 222, 0.10)';
 ctx.beginPath();
 ctx.arc(1002, 134, 17, 0, Math.PI * 2);
 ctx.fill();
 const rng = makeRng(4113);
 for (let i = 0; i < 12; i += 1) {
  const y = 80 + rng() * 260;
  const x = rng() * 1280;
  const w = 180 + rng() * 380;
  const h = 18 + rng() * 38;
  const cloud = ctx.createLinearGradient(0, y - h, 0, y + h);
  cloud.addColorStop(0, 'rgba(92, 125, 128, 0)');
  cloud.addColorStop(0.5, `rgba(96, 130, 132, ${0.035 + rng() * 0.04})`);
  cloud.addColorStop(1, 'rgba(92, 125, 128, 0)');
  ctx.fillStyle = cloud;
  ctx.beginPath();
  ctx.ellipse(x, y, w / 2, h, rng() * 0.08 - 0.04, 0, Math.PI * 2);
  ctx.fill();
 }
 ctx.fillStyle = '#0a171c';
 ctx.beginPath();
 ctx.moveTo(0, 422);
 ctx.bezierCurveTo(80, 406, 150, 416, 232, 410);
 ctx.bezierCurveTo(282, 406, 320, 418, 352, 426);
 ctx.lineTo(352, 450);
 ctx.lineTo(0, 450);
 ctx.closePath();
 ctx.fill();
 ctx.fillStyle = '#0b1d23';
 ctx.beginPath();
 ctx.moveTo(1280, 410);
 ctx.bezierCurveTo(1210, 400, 1150, 416, 1090, 407);
 ctx.bezierCurveTo(1030, 399, 980, 421, 920, 430);
 ctx.lineTo(920, 450);
 ctx.lineTo(1280, 450);
 ctx.closePath();
 ctx.fill();
 ctx.strokeStyle = 'rgba(7, 15, 18, 0.85)';
 ctx.lineWidth = 4;
 ctx.beginPath();
 ctx.moveTo(392, 448);
 ctx.lineTo(390, 404);
 ctx.stroke();
 ctx.fillStyle = 'rgba(190, 205, 190, 0.14)';
 ctx.beginPath();
 ctx.arc(390, 401, 4, 0, Math.PI * 2);
 ctx.fill();
 const water = ctx.createLinearGradient(0, HORIZON, 0, WATER_BOTTOM);
 water.addColorStop(0, '#1d4148');
 water.addColorStop(0.25, '#15343b');
 water.addColorStop(0.7, '#0b2026');
 water.addColorStop(1, '#07161b');
 ctx.fillStyle = water;
 ctx.fillRect(0, HORIZON, 1280, WATER_BOTTOM - HORIZON);
 radialWash(ctx, 640, 468, 80, 760, [
  [0, 'rgba(156, 190, 184, 0.12)'],
  [0.55, 'rgba(120, 158, 155, 0.05)'],
  [1, 'rgba(120, 158, 155, 0)'],
 ]);
 ctx.fillStyle = 'rgba(180, 204, 195, 0.045)';
 ctx.fillRect(0, HORIZON - 2, 1280, 10);
 for (let i = 0; i < 230; i += 1) {
  const y = 446 + rng() * 122;
  const depth = (y - HORIZON) / (WATER_BOTTOM - HORIZON);
  const x = rng() * 1280;
  const len = 10 + rng() * (18 + depth * 70);
  ctx.strokeStyle = `rgba(${118 + Math.floor(rng() * 50)}, ${154 + Math.floor(rng() * 40)}, 152, ${0.025 + rng() * 0.06})`;
  ctx.lineWidth = 0.7 + rng() * 1.2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + len * 0.5, y - 1.5, x + len, y);
  ctx.stroke();
 }
 const low = ctx.createLinearGradient(0, 392, 0, 434);
 low.addColorStop(0, 'rgba(150, 190, 184, 0)');
 low.addColorStop(1, 'rgba(170, 204, 196, 0.055)');
 ctx.fillStyle = low;
 ctx.fillRect(0, 392, 1280, 42);
 for (const [x, warm] of [[86, 1], [150, 0], [232, 1]]) {
  radialWash(ctx, x, 433, 0, warm ? 17 : 12, [
   [0, warm ? 'rgba(255, 196, 112, 0.5)' : 'rgba(196, 222, 210, 0.4)'],
   [1, 'rgba(255, 196, 112, 0)'],
  ]);
  ctx.fillStyle = warm ? 'rgba(255, 208, 132, 0.9)' : 'rgba(206, 228, 214, 0.8)';
  ctx.fillRect(x - 1, 432, 2, 2);
  ctx.strokeStyle = 'rgba(255, 200, 120, 0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, 438);
  ctx.lineTo(x, 450 + (x % 7));
  ctx.stroke();
 }
 const ferryReflection = ctx.createLinearGradient(0, 500, 0, 574);
 ferryReflection.addColorStop(0, 'rgba(4, 10, 13, 0.38)');
 ferryReflection.addColorStop(1, 'rgba(4, 10, 13, 0)');
 ctx.fillStyle = ferryReflection;
 ctx.beginPath();
 ctx.ellipse(770, 548, 270, 34, 0, 0, Math.PI * 2);
 ctx.fill();
}
/** The night ferry's hull and cabin. `offset` is negative once she begins to cast off. */
export function drawFerry(ctx, offset = 0, castOff = false) {
 ctx.save();
 ctx.translate(offset, 0);
 ctx.fillStyle = 'rgba(3, 8, 10, 0.34)';
 ctx.beginPath();
 ctx.ellipse(775, 560, 255, 24, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.beginPath();
 ctx.moveTo(512, 546);
 ctx.bezierCurveTo(506, 512, 522, 492, 556, 484);
 ctx.bezierCurveTo(610, 470, 730, 463, 848, 462);
 ctx.bezierCurveTo(936, 461, 1002, 464, 1038, 470);
 ctx.lineTo(1032, 552);
 ctx.bezierCurveTo(1000, 568, 930, 574, 842, 574);
 ctx.bezierCurveTo(710, 574, 584, 568, 512, 546);
 ctx.closePath();
 ctx.fillStyle = '#060f14';
 ctx.fill();
 ctx.strokeStyle = 'rgba(47, 82, 82, 0.65)';
 ctx.lineWidth = 2.2;
 ctx.beginPath();
 ctx.moveTo(518, 528);
 ctx.bezierCurveTo(610, 505, 760, 496, 1031, 495);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(122, 58, 39, 0.55)';
 ctx.lineWidth = 4;
 ctx.beginPath();
 ctx.moveTo(558, 532);
 ctx.bezierCurveTo(660, 516, 780, 506, 1018, 502);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(190, 207, 192, 0.10)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(530, 497);
 ctx.bezierCurveTo(650, 478, 800, 470, 1022, 468);
 ctx.stroke();
 for (let i = 0; i < 5; i += 1) {
  ctx.strokeStyle = `rgba(0, 0, 0, ${0.2 + i * 0.03})`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(560 + i * 22, 520 + i * 3);
  ctx.bezierCurveTo(700, 502 + i * 4, 880, 498 + i * 4, 1025, 501 + i * 3);
  ctx.stroke();
 }
 ctx.fillStyle = '#050c10';
 ctx.fillRect(1016, 452, 18, 112);
 ctx.beginPath();
 ctx.moveTo(724, 472);
 ctx.lineTo(724, 390);
 ctx.quadraticCurveTo(728, 370, 754, 366);
 ctx.lineTo(966, 362);
 ctx.quadraticCurveTo(992, 364, 998, 386);
 ctx.lineTo(1004, 470);
 ctx.closePath();
 ctx.fillStyle = '#081218';
 ctx.fill();
 ctx.strokeStyle = 'rgba(55, 91, 91, 0.38)';
 ctx.lineWidth = 2;
 ctx.stroke();
 ctx.fillStyle = '#071015';
 ctx.beginPath();
 ctx.moveTo(714, 384);
 ctx.quadraticCurveTo(724, 354, 760, 352);
 ctx.lineTo(968, 348);
 ctx.quadraticCurveTo(1004, 350, 1012, 378);
 ctx.lineTo(1006, 390);
 ctx.lineTo(720, 394);
 ctx.closePath();
 ctx.fill();
 ctx.strokeStyle = 'rgba(113, 144, 138, 0.22)';
 ctx.lineWidth = 1.2;
 ctx.stroke();
 for (let i = 0; i < 3; i += 1) {
  const x = 760 + i * 78;
  const glow = ctx.createLinearGradient(0, 402, 0, 440);
  glow.addColorStop(0, 'rgba(72, 118, 115, 0.16)');
  glow.addColorStop(1, 'rgba(16, 35, 38, 0.08)');
  ctx.fillStyle = glow;
  fillRoundRect(ctx, x, 404, 54, 34, 5);
  ctx.strokeStyle = 'rgba(3, 9, 11, 0.8)';
  ctx.lineWidth = 2;
  roundRect(ctx, x, 404, 54, 34, 5);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(139, 168, 158, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 27, 406);
  ctx.lineTo(x + 27, 436);
  ctx.stroke();
 }
 ctx.fillStyle = '#081116';
 ctx.beginPath();
 ctx.moveTo(920, 352);
 ctx.lineTo(924, 310);
 ctx.lineTo(942, 310);
 ctx.lineTo(946, 352);
 ctx.closePath();
 ctx.fill();
 ctx.fillStyle = 'rgba(137, 61, 40, 0.7)';
 ctx.fillRect(925, 318, 16, 5);
 ctx.strokeStyle = 'rgba(9, 19, 23, 0.9)';
 ctx.lineWidth = 3;
 ctx.beginPath();
 ctx.moveTo(700, 472);
 ctx.lineTo(696, 306);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(86, 116, 112, 0.16)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(696, 306);
 ctx.quadraticCurveTo(800, 320, 900, 360);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(104, 134, 128, 0.25)';
 ctx.lineWidth = 2;
 ctx.beginPath();
 ctx.moveTo(534, 496);
 ctx.bezierCurveTo(590, 483, 664, 476, 724, 474);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(7, 14, 17, 0.9)';
 ctx.lineWidth = 4;
 ctx.beginPath();
 ctx.arc(530, 512, 8, 0, Math.PI * 2);
 ctx.stroke();
 if (castOff) {
  ctx.strokeStyle = 'rgba(168, 200, 192, 0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i += 1) {
   ctx.beginPath();
   ctx.moveTo(1020 + i * 14, 552 + i * 5);
   ctx.quadraticCurveTo(1090 + i * 20, 546 + i * 7, 1160 + i * 24, 552 + i * 9);
   ctx.stroke();
  }
 }
 ctx.restore();
}
/** The dock, props and booth. Repainted whenever a story flag changes what stands there. */
export function drawNearLayer(ctx, state) {
 const f = state.flags;
 drawDock(ctx);
 drawLanternPost(ctx, f.lanternLit);
 drawCrate(ctx, state);
 drawBench(ctx, state);
 drawBellFrame(ctx, state);
 drawHook(ctx, state);
 drawBooth(ctx, state);
 drawForegroundAwning(ctx);
}
function drawDock(ctx) {
 const rng = makeRng(90210);
 ctx.save();
 ctx.beginPath();
 ctx.rect(0, DOCK_BACK, 1280, 800 - DOCK_BACK);
 ctx.clip();
 const base = ctx.createLinearGradient(0, DOCK_BACK, 0, 800);
 base.addColorStop(0, '#1b2c2d');
 base.addColorStop(0.28, '#142326');
 base.addColorStop(1, '#091316');
 ctx.fillStyle = base;
 ctx.fillRect(0, DOCK_BACK, 1280, 800 - DOCK_BACK);
 const vpX = 640;
 const vpY = 300;
 const fronts = [];
 for (let x = -260; x <= 1540; x += 82) fronts.push(x + (rng() - 0.5) * 10);
 for (let i = 0; i < fronts.length - 1; i += 1) {
  const ax = fronts[i];
  const bx = fronts[i + 1];
  const topA = vpX + (ax - vpX) * ((DOCK_BACK - vpY) / (800 - vpY));
  const topB = vpX + (bx - vpX) * ((DOCK_BACK - vpY) / (800 - vpY));
  const shade = 12 + Math.floor(rng() * 8) + (i % 3) * 2;
  ctx.fillStyle = `rgb(${shade + 5}, ${shade + 15}, ${shade + 16})`;
  polygon(ctx, [[topA, DOCK_BACK], [topB, DOCK_BACK], [bx, 800], [ax, 800]]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(3, 8, 9, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(topA, DOCK_BACK);
  ctx.lineTo(ax, 800);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(124, 154, 146, 0.055)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(topA + 1.8, DOCK_BACK);
  ctx.lineTo(ax + 1.8, 800);
  ctx.stroke();
  for (let g = 0; g < 3; g += 1) {
   const y1 = 570 + rng() * 90;
   const y2 = y1 + 90 + rng() * 120;
   const t1 = (y1 - vpY) / (800 - vpY);
   const t2 = (y2 - vpY) / (800 - vpY);
   const off = 0.2 + rng() * 0.6;
   const x1 = vpX + (ax + (bx - ax) * off - vpX) * t1;
   const x2 = vpX + (ax + (bx - ax) * (off + 0.06) - vpX) * t2;
   ctx.strokeStyle = `rgba(184, 196, 178, ${0.018 + rng() * 0.035})`;
   ctx.lineWidth = 0.7 + rng() * 0.6;
   ctx.beginPath();
   ctx.moveTo(x1, y1);
   ctx.lineTo(x2, y2);
   ctx.stroke();
  }
  if (i % 3 !== 0) {
   const jointY = 590 + rng() * 150;
   const t = (jointY - vpY) / (800 - vpY);
   const jx1 = vpX + (ax - vpX) * t;
   const jx2 = vpX + (bx - vpX) * t;
   ctx.strokeStyle = 'rgba(4, 9, 10, 0.5)';
   ctx.lineWidth = 1.2;
   ctx.beginPath();
   ctx.moveTo(jx1 + 1, jointY + rng() * 2);
   ctx.lineTo(jx2 - 1, jointY + rng() * 2 + 1);
   ctx.stroke();
   ctx.fillStyle = 'rgba(116, 129, 118, 0.16)';
   ctx.beginPath();
   ctx.arc(jx1 + 6, jointY + 2, 1.3, 0, Math.PI * 2);
   ctx.arc(jx2 - 6, jointY + 2, 1.3, 0, Math.PI * 2);
   ctx.fill();
  }
  if (i % 4 === 1) {
   const knotY = 610 + rng() * 120;
   const t = (knotY - vpY) / (800 - vpY);
   const kx = vpX + (ax + (bx - ax) * (0.35 + rng() * 0.3) - vpX) * t;
   ctx.strokeStyle = 'rgba(38, 34, 27, 0.35)';
   ctx.lineWidth = 1;
   ctx.beginPath();
   ctx.ellipse(kx, knotY, 2.6, 1.4, 0.2, 0, Math.PI * 2);
   ctx.stroke();
  }
 }
 const sheen = ctx.createLinearGradient(0, 568, 0, 740);
 sheen.addColorStop(0, 'rgba(95, 139, 136, 0.10)');
 sheen.addColorStop(0.45, 'rgba(29, 62, 65, 0.05)');
 sheen.addColorStop(1, 'rgba(5, 12, 14, 0.12)');
 ctx.fillStyle = sheen;
 ctx.fillRect(0, DOCK_BACK, 1280, 200);
 const puddles = [
  [392, 646, 92, 12],
  [566, 690, 130, 15],
  [858, 622, 74, 8],
  [1094, 676, 108, 13],
  [244, 700, 96, 11],
 ];
 for (const [x, y, rx, ry] of puddles) {
  const puddle = ctx.createLinearGradient(0, y - ry, 0, y + ry);
  puddle.addColorStop(0, 'rgba(125, 164, 158, 0.20)');
  puddle.addColorStop(0.55, 'rgba(38, 78, 79, 0.20)');
  puddle.addColorStop(1, 'rgba(50, 86, 84, 0.06)');
  ctx.fillStyle = puddle;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, -0.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(173, 198, 186, 0.10)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(x, y - 2, rx * 0.82, ry * 0.55, 0, 0, Math.PI * 2);
  ctx.stroke();
 }
 for (let i = 0; i < 24; i += 1) {
  const x = rng() * 1280;
  const y = 600 + rng() * 150;
  ctx.strokeStyle = `rgba(178, 193, 177, ${0.02 + rng() * 0.04})`;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 8 + rng() * 14, y - 2, x + 24 + rng() * 26, y + 1);
  ctx.stroke();
 }
 ctx.fillStyle = 'rgba(22, 16, 14, 0.75)';
 ctx.beginPath();
 ctx.ellipse(646, 682, 13, 6, 0.25, 0, Math.PI * 2);
 ctx.fill();
 ctx.fillStyle = 'rgba(52, 38, 31, 0.7)';
 ctx.beginPath();
 ctx.ellipse(639, 680, 6, 3, 0.3, 0, Math.PI * 2);
 ctx.fill();
 ctx.strokeStyle = 'rgba(130, 155, 146, 0.18)';
 ctx.lineWidth = 2;
 ctx.beginPath();
 ctx.moveTo(0, DOCK_BACK);
 ctx.lineTo(1280, DOCK_BACK);
 ctx.stroke();
 ctx.restore();
}
function drawLanternPost(ctx, lit) {
 ctx.fillStyle = 'rgba(3, 8, 10, 0.35)';
 ctx.beginPath();
 ctx.ellipse(302, 668, 42, 8, 0, 0, Math.PI * 2);
 ctx.fill();
 if (lit) {
  const reflect = ctx.createLinearGradient(0, 640, 0, 720);
  reflect.addColorStop(0, 'rgba(255, 180, 81, 0.32)');
  reflect.addColorStop(1, 'rgba(255, 180, 81, 0)');
  ctx.fillStyle = reflect;
  polygon(ctx, [[294, 644], [310, 644], [338, 712], [266, 712]]);
  ctx.fill();
 }
 ctx.beginPath();
 ctx.moveTo(292, 424);
 ctx.lineTo(308, 424);
 ctx.lineTo(314, 666);
 ctx.lineTo(286, 666);
 ctx.closePath();
 const post = ctx.createLinearGradient(286, 0, 314, 0);
 post.addColorStop(0, '#0a1518');
 post.addColorStop(0.55, '#1a2b2b');
 post.addColorStop(1, '#263a36');
 ctx.fillStyle = post;
 ctx.fill();
 ctx.strokeStyle = 'rgba(150, 170, 155, 0.14)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(305, 430);
 ctx.lineTo(309, 660);
 ctx.stroke();
 for (const y of [482, 566, 642]) {
  ctx.fillStyle = '#0a1214';
  ctx.fillRect(283, y, 34, 6);
  ctx.fillStyle = 'rgba(160, 175, 160, 0.14)';
  ctx.fillRect(286, y + 1, 28, 1);
 }
 ctx.strokeStyle = '#0a1315';
 ctx.lineWidth = 7;
 ctx.beginPath();
 ctx.moveTo(300, 430);
 ctx.lineTo(300, 406);
 ctx.stroke();
 ctx.fillStyle = '#091215';
 polygon(ctx, [[248, 338], [300, 314], [352, 338], [342, 356], [258, 356]]);
 ctx.fill();
 ctx.strokeStyle = 'rgba(118, 145, 136, 0.22)';
 ctx.lineWidth = 1;
 polygon(ctx, [[254, 338], [300, 318], [346, 338]]);
 ctx.stroke();
 ctx.fillStyle = '#060d10';
 polygon(ctx, [[300, 328], [350, 344], [350, 402], [300, 420], [250, 402], [250, 344]]);
 ctx.fill();
 ctx.strokeStyle = 'rgba(3, 8, 10, 0.9)';
 ctx.lineWidth = 1.5;
 ctx.stroke();
 const glassShape = [[300, 337], [342, 351], [342, 397], [300, 411], [258, 397], [258, 351]];
 const inner = ctx.createLinearGradient(258, 348, 342, 406);
 if (lit) {
  inner.addColorStop(0, 'rgba(255, 240, 190, 0.98)');
  inner.addColorStop(0.35, 'rgba(255, 199, 104, 0.98)');
  inner.addColorStop(0.75, 'rgba(220, 127, 46, 0.96)');
  inner.addColorStop(1, 'rgba(168, 84, 29, 0.94)');
 } else {
  inner.addColorStop(0, 'rgba(164, 191, 182, 0.50)');
  inner.addColorStop(0.45, 'rgba(92, 126, 125, 0.40)');
  inner.addColorStop(0.8, 'rgba(42, 72, 76, 0.52)');
  inner.addColorStop(1, 'rgba(22, 43, 48, 0.62)');
 }
 ctx.fillStyle = inner;
 polygon(ctx, glassShape);
 ctx.fill();
 if (!lit) {
  ctx.save();
  polygon(ctx, glassShape);
  ctx.clip();
  const cold = ctx.createLinearGradient(258, 344, 326, 398);
  cold.addColorStop(0, 'rgba(214, 232, 222, 0.20)');
  cold.addColorStop(0.45, 'rgba(168, 198, 190, 0.07)');
  cold.addColorStop(1, 'rgba(147, 184, 181, 0)');
  ctx.fillStyle = cold;
  ctx.fillRect(250, 334, 100, 90);
  ctx.fillStyle = 'rgba(225, 238, 226, 0.18)';
  polygon(ctx, [[266, 354], [298, 343], [298, 372], [272, 383]]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 238, 226, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(264, 356);
  ctx.lineTo(292, 346);
  ctx.stroke();
  ctx.fillStyle = 'rgba(9, 16, 17, 0.9)';
  ctx.beginPath();
  ctx.ellipse(300, 399, 16, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(196, 160, 92, 0.62)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(300, 398, 15, 4.6, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(214, 198, 158, 0.85)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(300, 397);
  ctx.lineTo(300, 381);
  ctx.stroke();
  ctx.fillStyle = 'rgba(48, 37, 24, 0.95)';
  ctx.beginPath();
  ctx.arc(300, 380, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(222, 235, 224, 0.3)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(338, 356);
  ctx.lineTo(338, 394);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255, 186, 96, 0.10)';
  polygon(ctx, [[260, 354], [268, 351], [268, 392], [260, 396]]);
  ctx.fill();
  ctx.restore();
 }
 ctx.strokeStyle = 'rgba(5, 12, 14, 0.94)';
 ctx.lineWidth = 3.2;
 for (const [x1, y1, x2, y2] of [
  [300, 337, 300, 411],
  [258, 351, 300, 337],
  [300, 337, 342, 351],
  [258, 397, 300, 411],
  [300, 411, 342, 397],
 ]) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
 }
 ctx.strokeStyle = 'rgba(173, 190, 174, 0.16)';
 ctx.lineWidth = 1;
 polygon(ctx, [[300, 339], [340, 352], [340, 396], [300, 409], [260, 396], [260, 352]]);
 ctx.stroke();
 ctx.fillStyle = 'rgba(181, 138, 77, 0.75)';
 ctx.fillRect(336, 374, 4, 12);
 ctx.fillStyle = 'rgba(255, 222, 155, 0.35)';
 ctx.fillRect(337, 376, 1, 8);
 if (lit) {
  const flame = ctx.createRadialGradient(300, 386, 2, 300, 384, 26);
  flame.addColorStop(0, 'rgba(255, 255, 230, 0.98)');
  flame.addColorStop(0.35, 'rgba(255, 218, 132, 0.9)');
  flame.addColorStop(1, 'rgba(255, 170, 66, 0)');
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.ellipse(300, 384, 18, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff8dc';
  ctx.beginPath();
  ctx.ellipse(300, 386, 4, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(95, 49, 20, 0.5)';
  ctx.beginPath();
  ctx.ellipse(300, 402, 11, 4, 0, 0, Math.PI * 2);
  ctx.fill();
 }
 ctx.fillStyle = '#081113';
 ctx.fillRect(286, 408, 28, 8);
 ctx.fillRect(276, 414, 48, 8);
 ctx.beginPath();
 ctx.arc(300, 326, 7, 0, Math.PI * 2);
 ctx.strokeStyle = '#0a1417';
 ctx.lineWidth = 3;
 ctx.stroke();
 ctx.fillStyle = 'rgba(184, 201, 187, 0.18)';
 ctx.beginPath();
 ctx.arc(299, 324, 2.5, 0, Math.PI * 2);
 ctx.fill();
}
function drawCrate(ctx, state) {
 const f = state.flags;
 const x = 142;
 const y = 598;
 ctx.fillStyle = 'rgba(3, 8, 10, 0.34)';
 ctx.beginPath();
 ctx.ellipse(206, 674, 74, 11, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.beginPath();
 ctx.moveTo(x + 12, y + 8);
 ctx.lineTo(x + 112, y);
 ctx.lineTo(x + 128, y + 16);
 ctx.lineTo(x + 128, y + 72);
 ctx.lineTo(x + 16, y + 80);
 ctx.lineTo(x, y + 68);
 ctx.lineTo(x, y + 16);
 ctx.closePath();
 const wood = ctx.createLinearGradient(x, y, x + 128, y + 80);
 wood.addColorStop(0, '#2d2a22');
 wood.addColorStop(0.5, '#45382a');
 wood.addColorStop(1, '#241f1a');
 ctx.fillStyle = wood;
 ctx.fill();
 ctx.strokeStyle = 'rgba(7, 11, 11, 0.8)';
 ctx.lineWidth = 2;
 ctx.stroke();
 for (let i = 1; i < 4; i += 1) {
  ctx.strokeStyle = 'rgba(10, 12, 10, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 16 + i * 16);
  ctx.lineTo(x + 126, y + 8 + i * 16);
  ctx.stroke();
 }
 ctx.fillStyle = 'rgba(9, 14, 13, 0.9)';
 ctx.fillRect(x + 2, y + 14, 5, 54);
 ctx.fillRect(x + 121, y + 10, 5, 54);
 ctx.save();
 ctx.fillStyle = 'rgba(212, 201, 168, 0.62)';
 ctx.font = '700 15px Georgia, serif';
 ctx.textAlign = 'center';
 ctx.fillText('OIL', x + 62, y + 50);
 ctx.font = '9px Georgia, serif';
 ctx.fillStyle = 'rgba(212, 201, 168, 0.42)';
 ctx.fillText('BRINEGLASS', x + 62, y + 63);
 ctx.restore();
 if (!f.crateOpen) {
  ctx.beginPath();
  ctx.moveTo(x + 8, y + 7);
  ctx.lineTo(x + 112, y - 2);
  ctx.lineTo(x + 130, y + 13);
  ctx.lineTo(x + 20, y + 19);
  ctx.closePath();
  ctx.fillStyle = '#3b3025';
  ctx.fill();
  ctx.strokeStyle = 'rgba(7, 11, 11, 0.75)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(181, 138, 77, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 46, y + 10);
  ctx.lineTo(x + 48, y + 18);
  ctx.stroke();
 } else {
  ctx.save();
  ctx.translate(x + 18, y - 4);
  ctx.rotate(-0.22);
  ctx.fillStyle = '#3b3025';
  ctx.fillRect(0, 0, 108, 12);
  ctx.strokeStyle = 'rgba(7, 11, 11, 0.8)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(0, 0, 108, 12);
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(x + 10, y + 8);
  ctx.lineTo(x + 112, y + 1);
  ctx.lineTo(x + 124, y + 12);
  ctx.lineTo(x + 18, y + 20);
  ctx.closePath();
  ctx.fillStyle = '#0a0e0d';
  ctx.fill();
  if (!f.wickTaken) drawWickProp(ctx, 181, 630, 1);
  if (!f.oilTaken) drawOilCanProp(ctx, 234, 642, 0.85);
 }
}
function drawBench(ctx, state) {
 const f = state.flags;
 ctx.fillStyle = 'rgba(3, 8, 10, 0.3)';
 ctx.beginPath();
 ctx.ellipse(550, 660, 92, 9, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.strokeStyle = '#0a1113';
 ctx.lineWidth = 6;
 for (const x of [486, 614]) {
  ctx.beginPath();
  ctx.moveTo(x, 608);
  ctx.quadraticCurveTo(x - 2, 640, x - 8, 662);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, 662);
  ctx.lineTo(x + 12, 662);
  ctx.stroke();
 }
 ctx.fillStyle = '#2d3029';
 polygon(ctx, [[470, 598], [630, 592], [634, 610], [474, 618]]);
 ctx.fill();
 ctx.strokeStyle = 'rgba(160, 175, 158, 0.16)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(472, 600);
 ctx.lineTo(632, 594);
 ctx.stroke();
 ctx.fillStyle = 'rgba(7, 11, 11, 0.65)';
 ctx.fillRect(476, 616, 154, 4);
 if (!f.ticketFound) drawTicketProp(ctx, 543, 604, 0.9, false);
 ctx.save();
 ctx.translate(604, 654);
 ctx.rotate(-0.12);
 ctx.fillStyle = f.noteRead ? 'rgba(206, 195, 167, 0.7)' : 'rgba(226, 215, 186, 0.92)';
 polygon(ctx, [[-13, -5], [13, -7], [15, 5], [-11, 7]]);
 ctx.fill();
 ctx.strokeStyle = 'rgba(78, 70, 53, 0.55)';
 ctx.lineWidth = 0.8;
 ctx.beginPath();
 ctx.moveTo(-10, -2);
 ctx.lineTo(10, -4);
 ctx.stroke();
 ctx.restore();
}
function drawBellFrame(ctx, state) {
 const hasClapper = state.flags.clapperInBell;
 const lit = state.flags.lanternLit;
 ctx.fillStyle = 'rgba(3, 8, 10, 0.32)';
 ctx.beginPath();
 ctx.ellipse(944, 568, 62, 8, 0, 0, Math.PI * 2);
 ctx.fill();
 for (const x of [890, 994]) {
  const wood = ctx.createLinearGradient(x, 360, x + 14, 560);
  wood.addColorStop(0, '#22302c');
  wood.addColorStop(0.5, '#14211f');
  wood.addColorStop(1, '#0a1314');
  ctx.fillStyle = wood;
  ctx.fillRect(x, 356, 12, 208);
  ctx.strokeStyle = 'rgba(8, 14, 14, 0.85)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, 356, 12, 208);
  ctx.strokeStyle = 'rgba(159, 178, 161, 0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 1.5, 364);
  ctx.lineTo(x + 1.5, 558);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(5, 10, 11, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 5, 556);
  ctx.lineTo(x + 17, 556);
  ctx.stroke();
 }
 ctx.fillStyle = '#192622';
 ctx.fillRect(884, 346, 128, 14);
 ctx.strokeStyle = 'rgba(7, 12, 12, 0.9)';
 ctx.lineWidth = 1.5;
 ctx.strokeRect(884, 346, 128, 14);
 ctx.fillStyle = 'rgba(158, 179, 162, 0.22)';
 ctx.fillRect(888, 347, 120, 2);
 ctx.fillStyle = '#0a1213';
 for (const x of [902, 978]) ctx.fillRect(x, 343, 10, 20);
 ctx.strokeStyle = '#101c1c';
 ctx.lineWidth = 5;
 ctx.beginPath();
 ctx.moveTo(894, 470);
 ctx.lineTo(936, 428);
 ctx.moveTo(1000, 470);
 ctx.lineTo(958, 428);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(139, 157, 143, 0.2)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(893, 468);
 ctx.lineTo(935, 426);
 ctx.stroke();
 ctx.strokeStyle = '#0b1315';
 ctx.lineWidth = 5;
 ctx.beginPath();
 ctx.moveTo(944, 359);
 ctx.lineTo(944, 392);
 ctx.stroke();
 ctx.strokeStyle = '#1c2929';
 ctx.lineWidth = 9;
 ctx.beginPath();
 ctx.moveTo(914, 396);
 ctx.lineTo(974, 396);
 ctx.stroke();
 ctx.fillStyle = '#0b1416';
 for (const x of [918, 970]) {
  ctx.beginPath();
  ctx.arc(x, 396, 3, 0, Math.PI * 2);
  ctx.fill();
 }
 ctx.strokeStyle = 'rgba(169, 185, 166, 0.25)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(916, 393);
 ctx.lineTo(972, 393);
 ctx.stroke();
 const shell = ctx.createLinearGradient(900, 394, 990, 500);
 shell.addColorStop(0, '#d9d0bb');
 shell.addColorStop(0.25, '#c2b9a3');
 shell.addColorStop(0.55, '#a39c88');
 shell.addColorStop(0.82, '#7d7e6d');
 shell.addColorStop(1, '#bdb4a0');
 ctx.beginPath();
 ctx.moveTo(932, 398);
 ctx.bezierCurveTo(918, 406, 912, 424, 910, 446);
 ctx.bezierCurveTo(908, 466, 904, 480, 902, 490);
 ctx.quadraticCurveTo(944, 506, 986, 490);
 ctx.bezierCurveTo(984, 480, 980, 466, 978, 446);
 ctx.bezierCurveTo(976, 424, 970, 406, 956, 398);
 ctx.quadraticCurveTo(944, 392, 932, 398);
 ctx.closePath();
 ctx.fillStyle = shell;
 ctx.fill();
 ctx.strokeStyle = 'rgba(54, 54, 45, 0.65)';
 ctx.lineWidth = 1.3;
 ctx.stroke();
 ctx.strokeStyle = 'rgba(84, 83, 69, 0.38)';
 ctx.lineWidth = 1;
 for (const y of [428, 458]) {
  ctx.beginPath();
  ctx.moveTo(911, y);
  ctx.quadraticCurveTo(944, y + 8, 977, y);
  ctx.stroke();
 }
 ctx.strokeStyle = 'rgba(70, 92, 81, 0.22)';
 ctx.lineWidth = 2;
 ctx.beginPath();
 ctx.moveTo(928, 408);
 ctx.quadraticCurveTo(922, 444, 918, 482);
 ctx.stroke();
 ctx.fillStyle = lit ? 'rgba(255, 199, 112, 0.18)' : 'rgba(235, 240, 224, 0.20)';
 ctx.beginPath();
 ctx.ellipse(921, 436, 5, 30, 0.14, 0, Math.PI * 2);
 ctx.fill();
 ctx.beginPath();
 ctx.ellipse(944, 491, 42, 11, 0, 0, Math.PI * 2);
 ctx.fillStyle = '#b9b09c';
 ctx.fill();
 ctx.strokeStyle = 'rgba(57, 56, 46, 0.75)';
 ctx.lineWidth = 1.2;
 ctx.stroke();
 ctx.beginPath();
 ctx.ellipse(944, 492, 34, 7.5, 0, 0, Math.PI * 2);
 ctx.fillStyle = '#23241f';
 ctx.fill();
 ctx.strokeStyle = 'rgba(233, 225, 202, 0.16)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.ellipse(944, 489, 36, 8, 0, 3.3, 6.1);
 ctx.stroke();
 if (hasClapper) {
  ctx.strokeStyle = '#2a2c26';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(944, 401);
  ctx.lineTo(944, 472);
  ctx.stroke();
  ctx.fillStyle = '#30322b';
  ctx.beginPath();
  ctx.arc(944, 476, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(196, 203, 183, 0.3)';
  ctx.beginPath();
  ctx.arc(942, 474, 2, 0, Math.PI * 2);
  ctx.fill();
 } else {
  ctx.strokeStyle = 'rgba(9, 14, 14, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(944, 408);
  ctx.lineTo(944, 448);
  ctx.stroke();
 }
 ctx.strokeStyle = 'rgba(193, 178, 144, 0.6)';
 ctx.lineWidth = 1.8;
 ctx.beginPath();
 ctx.moveTo(976, 492);
 ctx.quadraticCurveTo(994, 522, 988, 558);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(193, 178, 144, 0.28)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(979, 495);
 ctx.quadraticCurveTo(996, 524, 990, 556);
 ctx.stroke();
 ctx.fillStyle = 'rgba(178, 161, 126, 0.8)';
 ctx.fillRect(984, 552, 8, 18);
 ctx.strokeStyle = 'rgba(54, 43, 29, 0.6)';
 ctx.strokeRect(984, 552, 8, 18);
 ctx.strokeStyle = 'rgba(32, 44, 40, 0.75)';
 ctx.lineWidth = 1.4;
 ctx.beginPath();
 ctx.moveTo(916, 397);
 ctx.lineTo(906, 420);
 ctx.moveTo(972, 397);
 ctx.lineTo(982, 420);
 ctx.stroke();
}
function drawHook(ctx, state) {
 const taken = state.flags.hookTaken === true || state.inventory.includes('hook');
 ctx.fillStyle = '#0a1214';
 ctx.beginPath();
 ctx.arc(1008, 560, 4, 0, Math.PI * 2);
 ctx.fill();
 if (taken && !state.flags.crateOpen) return;
 if (taken) {
  ctx.strokeStyle = 'rgba(180, 195, 180, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(1008, 560, 6, 0, Math.PI * 2);
  ctx.stroke();
  return;
 }
 ctx.strokeStyle = '#3b3226';
 ctx.lineWidth = 6;
 ctx.lineCap = 'round';
 ctx.beginPath();
 ctx.moveTo(1008, 566);
 ctx.lineTo(1008, 646);
 ctx.stroke();
 ctx.strokeStyle = '#3f3b31';
 ctx.lineWidth = 4;
 ctx.beginPath();
 ctx.moveTo(1008, 570);
 ctx.quadraticCurveTo(1008, 550, 1024, 552);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(198, 210, 191, 0.2)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(1005, 574);
 ctx.lineTo(1005, 642);
 ctx.stroke();
 ctx.lineCap = 'butt';
}
function drawBooth(ctx, state) {
 const f = state.flags;
 ctx.fillStyle = 'rgba(3, 8, 10, 0.38)';
 ctx.beginPath();
 ctx.ellipse(1148, 670, 138, 12, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.beginPath();
 ctx.moveTo(1026, 420);
 ctx.lineTo(1266, 420);
 ctx.lineTo(1266, 668);
 ctx.lineTo(1026, 668);
 ctx.closePath();
 const body = ctx.createLinearGradient(1026, 0, 1266, 0);
 body.addColorStop(0, '#10262a');
 body.addColorStop(0.45, '#183a3b');
 body.addColorStop(1, '#0d2226');
 ctx.fillStyle = body;
 ctx.fill();
 ctx.strokeStyle = 'rgba(6, 11, 12, 0.85)';
 ctx.lineWidth = 2;
 ctx.stroke();
 ctx.strokeStyle = 'rgba(5, 12, 13, 0.3)';
 ctx.lineWidth = 1;
 for (let x = 1042; x < 1266; x += 16) {
  ctx.beginPath();
  ctx.moveTo(x, 424);
  ctx.lineTo(x, 664);
  ctx.stroke();
 }
 ctx.strokeStyle = 'rgba(184, 190, 165, 0.16)';
 ctx.lineWidth = 2;
 ctx.strokeRect(1030, 426, 232, 238);
 ctx.strokeStyle = 'rgba(216, 206, 176, 0.22)';
 ctx.lineWidth = 1.5;
 ctx.beginPath();
 ctx.moveTo(1032, 654);
 ctx.lineTo(1258, 654);
 ctx.stroke();
 ctx.beginPath();
 ctx.moveTo(1012, 372);
 ctx.lineTo(1278, 366);
 ctx.lineTo(1280, 406);
 ctx.lineTo(1014, 414);
 ctx.closePath();
 ctx.fillStyle = '#0a171a';
 ctx.fill();
 ctx.strokeStyle = 'rgba(142, 159, 145, 0.18)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(1018, 398);
 ctx.lineTo(1276, 392);
 ctx.stroke();
 ctx.fillStyle = '#172c2c';
 ctx.fillRect(1016, 410, 262, 8);
 ctx.fillStyle = '#0b1719';
 fillRoundRect(ctx, 1036, 430, 134, 20, 2);
 ctx.strokeStyle = 'rgba(197, 181, 143, 0.35)';
 ctx.lineWidth = 1;
 roundRect(ctx, 1036, 430, 134, 20, 2);
 ctx.stroke();
 ctx.fillStyle = 'rgba(226, 215, 185, 0.78)';
 ctx.font = '600 10px "Segoe UI", system-ui, sans-serif';
 ctx.textAlign = 'center';
 ctx.fillText('T I C K E T S', 1103, 444);
 drawSlate(ctx, f);
 drawBoothWindow(ctx, state);
 drawDial(ctx, state);
}
function drawSlate(ctx, f) {
 ctx.save();
 ctx.translate(1038, 456);
 ctx.rotate(-0.012);
 ctx.fillStyle = '#1b2323';
 ctx.beginPath();
 ctx.moveTo(0, 4);
 ctx.lineTo(64, 0);
 ctx.lineTo(70, 84);
 ctx.lineTo(5, 88);
 ctx.closePath();
 ctx.fill();
 ctx.strokeStyle = 'rgba(6, 10, 10, 0.9)';
 ctx.lineWidth = 2;
 ctx.stroke();
 ctx.strokeStyle = 'rgba(220, 224, 205, 0.4)';
 ctx.lineWidth = 0.9;
 ctx.strokeRect(6, 8, 55, 72);
 ctx.fillStyle = 'rgba(226, 228, 207, 0.82)';
 ctx.font = '700 9px Georgia, serif';
 ctx.textAlign = 'center';
 ctx.fillText('TONIGHT', 35, 24);
 ctx.strokeStyle = 'rgba(232, 233, 211, 0.88)';
 ctx.lineWidth = 1.4;
 ctx.lineCap = 'round';
 ctx.beginPath();
 ctx.moveTo(18, 51);
 ctx.quadraticCurveTo(28, 42, 35, 49);
 ctx.quadraticCurveTo(42, 42, 53, 50);
 ctx.stroke();
 ctx.beginPath();
 ctx.moveTo(35, 49);
 ctx.lineTo(33, 56);
 ctx.stroke();
 ctx.fillStyle = 'rgba(232, 233, 211, 0.9)';
 ctx.font = '700 11px Georgia, serif';
 ctx.fillText('GULL', 35, 73);
 ctx.lineCap = 'butt';
 ctx.strokeStyle = 'rgba(205, 195, 164, 0.35)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(62, 82);
 ctx.quadraticCurveTo(68, 94, 63, 100);
 ctx.stroke();
 ctx.fillStyle = 'rgba(232, 227, 203, 0.8)';
 ctx.fillRect(60, 98, 6, 2);
 ctx.restore();
}
function drawBoothWindow(ctx, state) {
 const f = state.flags;
 ctx.fillStyle = '#152a2b';
 ctx.fillRect(1124, 456, 132, 150);
 ctx.strokeStyle = 'rgba(216, 203, 171, 0.28)';
 ctx.lineWidth = 2;
 ctx.strokeRect(1124, 456, 132, 150);
 if (!f.boothOpen) {
  for (const [x, y, w, h] of [
   [1130, 462, 60, 138],
   [1192, 462, 58, 138],
  ]) {
   const shutter = ctx.createLinearGradient(x, y, x + w, y + h);
   shutter.addColorStop(0, '#1d3a3b');
   shutter.addColorStop(0.5, '#173233');
   shutter.addColorStop(1, '#0e2326');
   ctx.fillStyle = shutter;
   ctx.fillRect(x, y, w, h);
   ctx.strokeStyle = 'rgba(5, 11, 12, 0.75)';
   ctx.lineWidth = 1.2;
   ctx.strokeRect(x, y, w, h);
   for (let sy = y + 14; sy < y + h; sy += 18) {
    ctx.strokeStyle = 'rgba(6, 13, 14, 0.4)';
    ctx.beginPath();
    ctx.moveTo(x + 3, sy);
    ctx.lineTo(x + w - 3, sy);
    ctx.stroke();
   }
   ctx.strokeStyle = 'rgba(139, 164, 151, 0.12)';
   ctx.beginPath();
   ctx.moveTo(x + 4, y + 8);
   ctx.lineTo(x + w - 4, y + 8);
   ctx.stroke();
  }
  ctx.fillStyle = '#8b6f3c';
  ctx.fillRect(1186, 552, 8, 16);
  ctx.fillStyle = 'rgba(245, 222, 158, 0.45)';
  ctx.beginPath();
  ctx.arc(1190, 560, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(157, 188, 178, 0.06)';
  ctx.beginPath();
  ctx.ellipse(1178, 486, 54, 16, -0.2, 0, Math.PI * 2);
  ctx.fill();
  return;
 }
 const inside = ctx.createLinearGradient(0, 460, 0, 600);
 inside.addColorStop(0, '#6d4a25');
 inside.addColorStop(0.3, '#c88c42');
 inside.addColorStop(0.75, '#7d5229');
 inside.addColorStop(1, '#3b2c1d');
 ctx.fillStyle = inside;
 ctx.fillRect(1130, 462, 120, 138);
 ctx.strokeStyle = 'rgba(58, 35, 17, 0.42)';
 ctx.lineWidth = 1;
 for (let x = 1140; x < 1250; x += 18) {
  ctx.beginPath();
  ctx.moveTo(x, 464);
  ctx.lineTo(x, 598);
  ctx.stroke();
 }
 ctx.fillStyle = 'rgba(226, 211, 177, 0.55)';
 ctx.fillRect(1218, 474, 20, 25);
 ctx.strokeStyle = 'rgba(58, 42, 24, 0.5)';
 ctx.strokeRect(1218, 474, 20, 25);
 ctx.fillStyle = 'rgba(58, 42, 24, 0.4)';
 ctx.fillRect(1221, 480, 14, 1);
 ctx.fillRect(1221, 484, 14, 1);
 ctx.fillRect(1221, 488, 10, 1);
 ctx.fillStyle = 'rgba(49, 33, 20, 0.85)';
 ctx.fillRect(1134, 570, 114, 7);
 ctx.fillStyle = 'rgba(255, 221, 158, 0.25)';
 ctx.fillRect(1134, 568, 114, 2);
 if (!state.flags.clapperTaken) drawClapperProp(ctx, 1158, 564, 0.9);
 if (!state.flags.stampTaken) drawStampProp(ctx, 1212, 566, 0.9);
 ctx.fillStyle = '#173436';
 ctx.beginPath();
 ctx.moveTo(1124, 462);
 ctx.lineTo(1102, 450);
 ctx.lineTo(1102, 588);
 ctx.lineTo(1124, 598);
 ctx.closePath();
 ctx.fill();
 ctx.strokeStyle = 'rgba(7, 12, 13, 0.7)';
 ctx.lineWidth = 1.5;
 ctx.stroke();
 ctx.beginPath();
 ctx.moveTo(1256, 462);
 ctx.lineTo(1278, 450);
 ctx.lineTo(1278, 588);
 ctx.lineTo(1256, 598);
 ctx.closePath();
 ctx.fill();
 ctx.stroke();
 const spill = ctx.createLinearGradient(0, 590, 0, 626);
 spill.addColorStop(0, 'rgba(255, 188, 94, 0.35)');
 spill.addColorStop(1, 'rgba(255, 188, 94, 0)');
 ctx.fillStyle = spill;
 ctx.fillRect(1120, 590, 138, 36);
}
function drawDial(ctx, state) {
 const open = state.flags.boothOpen;
 const mark = state.flags.boothOpen ? 2 : state.flags.dialMark ?? 0;
 ctx.save();
 ctx.translate(DIAL.x, DIAL.y);
 ctx.fillStyle = 'rgba(3, 8, 9, 0.4)';
 ctx.beginPath();
 ctx.ellipse(0, 28, 34, 5, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.fillStyle = '#6b522d';
 ctx.beginPath();
 ctx.arc(0, 0, 30, 0, Math.PI * 2);
 ctx.fill();
 const brass = ctx.createRadialGradient(-8, -10, 3, 0, 0, 30);
 brass.addColorStop(0, '#e0b878');
 brass.addColorStop(0.55, '#a97f43');
 brass.addColorStop(1, '#5d4524');
 ctx.fillStyle = brass;
 ctx.beginPath();
 ctx.arc(0, 0, 26, 0, Math.PI * 2);
 ctx.fill();
 ctx.strokeStyle = 'rgba(37, 27, 14, 0.7)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.arc(0, 0, 21, 0, Math.PI * 2);
 ctx.stroke();
 const labels = ['M', 'A', 'G', 'S'];
 for (let i = 0; i < 4; i += 1) {
  const a = -Math.PI / 2 + (i * Math.PI) / 2;
  ctx.fillStyle = 'rgba(47, 34, 16, 0.72)';
  ctx.font = '700 8px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(labels[i], Math.cos(a) * 16, Math.sin(a) * 16 + 3);
  ctx.strokeStyle = 'rgba(47, 34, 16, 0.55)';
  ctx.beginPath();
  ctx.moveTo(Math.cos(a) * 19, Math.sin(a) * 19);
  ctx.lineTo(Math.cos(a) * 22, Math.sin(a) * 22);
  ctx.stroke();
 }
 const turn = -Math.PI / 2 + (mark * Math.PI) / 2;
 ctx.strokeStyle = open ? '#6b2c1d' : '#392a15';
 ctx.lineWidth = 3;
 ctx.beginPath();
 ctx.moveTo(Math.cos(turn) * 4, Math.sin(turn) * 4);
 ctx.lineTo(Math.cos(turn) * 19, Math.sin(turn) * 19);
 ctx.stroke();
 ctx.fillStyle = '#2f2414';
 ctx.beginPath();
 ctx.arc(0, 0, 4, 0, Math.PI * 2);
 ctx.fill();
 ctx.fillStyle = 'rgba(245, 224, 173, 0.24)';
 ctx.beginPath();
 ctx.arc(-8, -9, 2, 0, Math.PI * 2);
 ctx.fill();
 ctx.fillStyle = 'rgba(232, 218, 182, 0.7)';
 ctx.font = '600 9px "Segoe UI", system-ui, sans-serif';
 ctx.textAlign = 'center';
 const name = open ? 'SET' : DIAL_MARKS[mark];
 ctx.fillText(name, 0, 42);
 ctx.restore();
}
function drawForegroundAwning(ctx) {
 const left = ctx.createLinearGradient(0, 0, 120, 0);
 left.addColorStop(0, 'rgba(3, 8, 10, 0.55)');
 left.addColorStop(1, 'rgba(3, 8, 10, 0)');
 ctx.fillStyle = left;
 ctx.fillRect(0, 0, 120, 800);
 const right = ctx.createLinearGradient(1280, 0, 1160, 0);
 right.addColorStop(0, 'rgba(3, 8, 10, 0.5)');
 right.addColorStop(1, 'rgba(3, 8, 10, 0)');
 ctx.fillStyle = right;
 ctx.fillRect(1160, 0, 120, 800);
}
/** Live water: a few pale slivers drifting over the channel. */
export function drawWaterShimmer(ctx, time) {
 ctx.save();
 ctx.beginPath();
 ctx.rect(0, HORIZON, 1280, WATER_BOTTOM - HORIZON);
 ctx.clip();
 const rng = makeRng(7127);
 for (let i = 0; i < 48; i += 1) {
  const baseX = rng() * 1280;
  const y = 446 + rng() * 116;
  const speed = 8 + rng() * 12;
  const len = 14 + rng() * 40;
  const x = ((baseX + time * speed) % 1400) - 60;
  const alpha = 0.035 + rng() * 0.045;
  ctx.strokeStyle = `rgba(181, 204, 193, ${alpha})`;
  ctx.lineWidth = 0.8 + rng() * 0.8;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + len, y + (rng() - 0.5) * 1.5);
  ctx.stroke();
 }
 ctx.restore();
}
/** Rain, kept thin: enough to hear in the still, not enough to scribble over the art. */
export function drawRain(ctx, time) {
 const rng = makeRng(5501);
 ctx.save();
 ctx.strokeStyle = 'rgba(178, 202, 192, 0.09)';
 ctx.lineWidth = 0.8;
 for (let i = 0; i < 46; i += 1) {
  const x = (rng() * 1440 + time * (36 + rng() * 30)) % 1440 - 80;
  const y = (rng() * 820 + time * (140 + rng() * 80)) % 840 - 20;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - 4, y + 22);
  ctx.stroke();
 }
 ctx.restore();
}
/** Warm spill from the open ticket window; the lamp's own halo is painted in art.js. */
export function drawBoothGlow(ctx, state, time) {
 if (!state.flags.boothOpen) return;
 const flicker = 0.9 + Math.sin(time * 5.1) * 0.05 + Math.sin(time * 11.7) * 0.03;
 radialWash(ctx, 1190, 540, 20, 150, [
  [0, `rgba(255, 190, 96, ${0.20 * flicker})`],
  [0.4, `rgba(255, 168, 74, ${0.09 * flicker})`],
  [1, 'rgba(255, 168, 74, 0)'],
 ]);
}
