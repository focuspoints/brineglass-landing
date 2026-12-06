// Wren, Ivo and Mira: near-black silhouettes with a fog backlight and a lamp-side rim.
import { radialWash } from './drawing.js';
/** A soft ellipse of shadow beneath a standing figure. */
export function drawFigureShadow(ctx, x, y, width, alpha = 0.32) {
 ctx.save();
 ctx.fillStyle = `rgba(3, 8, 10, ${alpha})`;
 ctx.beginPath();
 ctx.ellipse(x, y + 2, width, width * 0.22, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.restore();
}
function rimColors(lit) {
 return {
  edge: lit ? 'rgba(255, 190, 98, 0.78)' : 'rgba(139, 190, 180, 0.46)',
  soft: lit ? 'rgba(255, 172, 74, 0.40)' : 'rgba(114, 164, 158, 0.24)',
  face: lit ? 'rgba(255, 198, 118, 0.28)' : 'rgba(150, 189, 179, 0.16)',
 };
}
/** A breath of pale fog behind a figure, so a silhouette never melts into the hull. */
export function drawFigureHalo(ctx, x, y, scale = 1) {
 radialWash(ctx, x, y - 70 * scale, 6, 96 * scale, [
  [0, 'rgba(139, 180, 172, 0.075)'],
  [0.55, 'rgba(120, 163, 158, 0.045)'],
  [1, 'rgba(110, 154, 150, 0)'],
 ]);
}
/** Wren: a long cloak, a peaked cap, and a clerk's satchel. */
export function drawWren(ctx, wren, { lit = false, scale = 1 } = {}) {
 const bob = wren.walking ? -Math.abs(Math.sin(wren.phase)) * 2.2 : 0;
 const sway = wren.walking ? Math.sin(wren.phase) * 2.4 : Math.sin(wren.phase * 0.2) * 0.6;
 const rim = rimColors(lit);
 const localRim = wren.facing * (wren.x > 300 ? -1 : 1);
 drawFigureHalo(ctx, wren.x, wren.y, scale);
 ctx.save();
 ctx.translate(wren.x, wren.y + bob);
 ctx.scale(wren.facing * scale, scale);
 drawFigureShadow(ctx, 0, -bob, 27, 0.32);
 const cloth = ctx.createLinearGradient(0, -128, 0, 0);
 cloth.addColorStop(0, '#12262b');
 cloth.addColorStop(0.45, '#0b1a1f');
 cloth.addColorStop(1, '#050c0f');
 ctx.fillStyle = '#040a0d';
 ctx.beginPath();
 ctx.ellipse(-10 + sway * 0.3, -4, 7, 5, 0, 0, Math.PI * 2);
 ctx.ellipse(9 - sway * 0.3, -4, 7, 5, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.beginPath();
 ctx.moveTo(-17, -121);
 ctx.bezierCurveTo(-24, -108, -27, -82, -29, -44);
 ctx.bezierCurveTo(-31, -22, -34 + sway, -12, -32 + sway, -6);
 ctx.lineTo(-21 + sway, -3);
 ctx.lineTo(-13 + sway * 0.6, -7);
 ctx.lineTo(-3, -3);
 ctx.lineTo(7 + sway * 0.4, -8);
 ctx.lineTo(17, -3);
 ctx.lineTo(31 + sway, -8);
 ctx.bezierCurveTo(33, -22, 31, -46, 29, -72);
 ctx.bezierCurveTo(27, -99, 23, -114, 16, -122);
 ctx.closePath();
 ctx.fillStyle = cloth;
 ctx.fill();
 ctx.strokeStyle = 'rgba(138, 180, 171, 0.32)';
 ctx.lineWidth = 1.1;
 ctx.stroke();
 ctx.strokeStyle = 'rgba(92, 132, 128, 0.13)';
 ctx.lineWidth = 1.3;
 ctx.beginPath();
 ctx.moveTo(-13, -100);
 ctx.quadraticCurveTo(-20, -56, -18 + sway * 0.4, -12);
 ctx.moveTo(10, -104);
 ctx.quadraticCurveTo(17, -62, 19 + sway * 0.5, -12);
 ctx.stroke();
 ctx.beginPath();
 ctx.moveTo(-17, -120);
 ctx.quadraticCurveTo(-11, -134, 0, -136);
 ctx.quadraticCurveTo(12, -134, 18, -121);
 ctx.quadraticCurveTo(6, -126, -17, -120);
 ctx.closePath();
 ctx.fillStyle = '#0a171c';
 ctx.fill();
 ctx.beginPath();
 ctx.arc(2, -146, 12.5, 0, Math.PI * 2);
 ctx.fillStyle = '#081317';
 ctx.fill();
 ctx.fillStyle = rim.face;
 ctx.beginPath();
 ctx.ellipse(localRim * 9, -144, 3.2, 7.5, 0.2 * localRim, 0, Math.PI * 2);
 ctx.fill();
 ctx.fillStyle = '#061014';
 ctx.beginPath();
 ctx.moveTo(-14, -154);
 ctx.quadraticCurveTo(-2, -167, 13, -158);
 ctx.quadraticCurveTo(17, -154, 13, -150);
 ctx.lineTo(-13, -150);
 ctx.closePath();
 ctx.fill();
 ctx.beginPath();
 ctx.moveTo(-13, -151);
 ctx.lineTo(11, -153);
 ctx.lineTo(31, -148);
 ctx.quadraticCurveTo(14, -143, -13, -147);
 ctx.closePath();
 ctx.fill();
 ctx.fillStyle = lit ? 'rgba(255, 194, 104, 0.7)' : 'rgba(181, 193, 175, 0.35)';
 ctx.beginPath();
 ctx.arc(-3, -156, 1.6, 0, Math.PI * 2);
 ctx.fill();
 ctx.strokeStyle = '#2b2016';
 ctx.lineWidth = 3.6;
 ctx.beginPath();
 ctx.moveTo(localRim * -9, -118);
 ctx.lineTo(localRim * 14, -54);
 ctx.stroke();
 ctx.fillStyle = '#241a12';
 ctx.beginPath();
 ctx.ellipse(localRim * 17, -46, 9, 12, 0.15 * localRim, 0, Math.PI * 2);
 ctx.fill();
 ctx.fillStyle = lit ? 'rgba(255, 186, 92, 0.4)' : 'rgba(180, 190, 172, 0.2)';
 ctx.fillRect(localRim * 14 - 3, -52, 6, 2);
 const rx = localRim * 24;
 ctx.strokeStyle = rim.edge;
 ctx.lineWidth = 1.7;
 ctx.beginPath();
 ctx.moveTo(rx - localRim * 6, -118);
 ctx.quadraticCurveTo(rx + localRim * 3, -82, rx + localRim * 4, -16);
 ctx.stroke();
 ctx.strokeStyle = rim.soft;
 ctx.lineWidth = 4;
 ctx.stroke();
 ctx.strokeStyle = rim.edge;
 ctx.lineWidth = 1.4;
 ctx.beginPath();
 ctx.arc(2, -146, 12.8, localRim > 0 ? -1.6 : Math.PI - 1.6, localRim > 0 ? 0.9 : Math.PI + 0.9);
 ctx.stroke();
 ctx.restore();
}
/** Ivo: barrel chest, sou'wester, pipe. He can also hold the ferry's mooring rope. */
export function drawIvo(ctx, x, y, { lit = false, scale = 1, facing = -1, holdingRope = false, time = 0 } = {}) {
 const rim = rimColors(lit);
 const localRim = facing * (x > 300 ? -1 : 1);
 drawFigureHalo(ctx, x, y, scale);
 ctx.save();
 ctx.translate(x, y);
 ctx.scale(facing * scale, scale);
 drawFigureShadow(ctx, 0, 0, 42, 0.38);
 const coat = ctx.createLinearGradient(0, -150, 0, 0);
 coat.addColorStop(0, '#122329');
 coat.addColorStop(0.5, '#0a181d');
 coat.addColorStop(1, '#040b0e');
 ctx.fillStyle = '#040a0c';
 ctx.beginPath();
 ctx.ellipse(-20, -5, 11, 6, 0, 0, Math.PI * 2);
 ctx.ellipse(18, -5, 11, 6, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.beginPath();
 ctx.moveTo(-31, -133);
 ctx.bezierCurveTo(-44, -126, -46, -104, -44, -78);
 ctx.bezierCurveTo(-43, -47, -47, -22, -45, -12);
 ctx.lineTo(45, -12);
 ctx.bezierCurveTo(47, -26, 44, -56, 45, -82);
 ctx.bezierCurveTo(46, -108, 41, -128, 30, -136);
 ctx.quadraticCurveTo(0, -145, -31, -133);
 ctx.closePath();
 ctx.fillStyle = coat;
 ctx.fill();
 ctx.strokeStyle = 'rgba(145, 185, 175, 0.34)';
 ctx.lineWidth = 1.1;
 ctx.stroke();
 ctx.strokeStyle = 'rgba(84, 121, 119, 0.18)';
 ctx.lineWidth = 1.4;
 ctx.beginPath();
 ctx.moveTo(-6, -122);
 ctx.lineTo(-8, -10);
 ctx.stroke();
 for (let i = 0; i < 4; i += 1) {
  ctx.fillStyle = 'rgba(181, 160, 118, 0.32)';
  ctx.beginPath();
  ctx.arc(-10, -100 + i * 20, 1.7, 0, Math.PI * 2);
  ctx.fill();
 }
 ctx.beginPath();
 ctx.moveTo(localRim * -26, -126);
 ctx.bezierCurveTo(localRim * -44, -112, localRim * -46, -78, localRim * -34, -60);
 ctx.quadraticCurveTo(localRim * -26, -58, localRim * -24, -70);
 ctx.bezierCurveTo(localRim * -30, -88, localRim * -28, -108, localRim * -18, -120);
 ctx.closePath();
 ctx.fillStyle = '#09161b';
 ctx.fill();
 ctx.beginPath();
 ctx.arc(-1, -150, 13.5, 0, Math.PI * 2);
 ctx.fillStyle = '#071116';
 ctx.fill();
 ctx.beginPath();
 ctx.moveTo(-12, -148);
 ctx.quadraticCurveTo(-9, -132, 4, -132);
 ctx.quadraticCurveTo(14, -134, 13, -146);
 ctx.quadraticCurveTo(2, -140, -12, -148);
 ctx.closePath();
 ctx.fillStyle = 'rgba(9, 18, 22, 0.95)';
 ctx.fill();
 ctx.fillStyle = rim.face;
 ctx.beginPath();
 ctx.ellipse(localRim * 10, -149, 3.4, 8, 0.18 * localRim, 0, Math.PI * 2);
 ctx.fill();
 ctx.fillStyle = '#061014';
 ctx.beginPath();
 ctx.ellipse(-1, -160, 37, 8.5, -0.04, 0, Math.PI * 2);
 ctx.fill();
 ctx.beginPath();
 ctx.moveTo(-35, -161);
 ctx.quadraticCurveTo(-28, -190, 0, -192);
 ctx.quadraticCurveTo(28, -190, 35, -160);
 ctx.quadraticCurveTo(4, -169, -35, -161);
 ctx.closePath();
 ctx.fill();
 ctx.strokeStyle = 'rgba(157, 194, 181, 0.34)';
 ctx.lineWidth = 1;
 ctx.stroke();
 ctx.beginPath();
 ctx.moveTo(-30, -160);
 ctx.quadraticCurveTo(-36, -144, -24, -137);
 ctx.quadraticCurveTo(-18, -146, -22, -159);
 ctx.closePath();
 ctx.fill();
 ctx.strokeStyle = '#4a3a26';
 ctx.lineWidth = 4;
 ctx.beginPath();
 ctx.moveTo(10, -142);
 ctx.quadraticCurveTo(22, -140, 27, -144);
 ctx.stroke();
 ctx.fillStyle = '#2b2118';
 ctx.beginPath();
 ctx.ellipse(30, -146, 5, 6, 0.2, 0, Math.PI * 2);
 ctx.fill();
 radialWash(ctx, 30, -149, 1, 16, [
  [0, 'rgba(255, 154, 67, 0.55)'],
  [1, 'rgba(255, 140, 58, 0)'],
 ]);
 ctx.fillStyle = 'rgba(244, 147, 66, 1)';
 ctx.beginPath();
 ctx.arc(30, -149, 2.8, 0, Math.PI * 2);
 ctx.fill();
 if (time > 0) {
  ctx.strokeStyle = 'rgba(159, 184, 175, 0.13)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 3; i += 1) {
   const drift = Math.sin(time * 0.8 + i * 1.7) * 5;
   ctx.beginPath();
   ctx.moveTo(30 + drift * 0.3, -155 - i * 10);
   ctx.bezierCurveTo(38 + drift, -163 - i * 10, 26 + drift, -170 - i * 10, 34 + drift, -180 - i * 10);
   ctx.stroke();
  }
 }
 if (holdingRope) {
  ctx.strokeStyle = 'rgba(196, 181, 146, 0.7)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(localRim * 30, -70);
  ctx.quadraticCurveTo(localRim * 52, -34, localRim * 46, 0);
  ctx.stroke();
 }
 ctx.strokeStyle = 'rgba(176, 158, 121, 0.52)';
 ctx.lineWidth = 4;
 for (const [cx, cy, rx, ry, rot] of [[-7, -96, 24, 11, -0.28], [-5, -100, 20, 9, -0.22], [-3, -104, 15, 7, -0.16]]) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, rot, 0.1, Math.PI * 1.88);
  ctx.stroke();
 }
 ctx.strokeStyle = 'rgba(218, 199, 155, 0.22)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.ellipse(-6, -99, 24, 10, -0.28, 0.3, Math.PI * 1.7);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(121, 105, 76, 0.45)';
 ctx.lineWidth = 1.2;
 for (let i = 0; i < 4; i += 1) {
  const a = -1.9 + i * 0.55;
  ctx.beginPath();
  ctx.moveTo(-7 + Math.cos(a) * 19, -98 + Math.sin(a) * 8);
  ctx.lineTo(-7 + Math.cos(a) * 25, -98 + Math.sin(a) * 11);
  ctx.stroke();
 }
 ctx.fillStyle = '#040a0c';
 ctx.beginPath();
 ctx.ellipse(-25, -3, 12, 7, 0, 0, Math.PI * 2);
 ctx.ellipse(23, -3, 12, 7, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.fillStyle = 'rgba(150, 184, 172, 0.2)';
 ctx.fillRect(-34, -8, 14, 1.6);
 ctx.fillRect(20, -8, 14, 1.6);
 const rx = localRim * 40;
 ctx.strokeStyle = rim.edge;
 ctx.lineWidth = 1.8;
 ctx.beginPath();
 ctx.moveTo(rx - localRim * 4, -126);
 ctx.quadraticCurveTo(rx + localRim * 6, -76, rx + localRim * 4, -12);
 ctx.stroke();
 ctx.strokeStyle = rim.soft;
 ctx.lineWidth = 5;
 ctx.stroke();
 ctx.strokeStyle = rim.edge;
 ctx.lineWidth = 1.5;
 ctx.beginPath();
 ctx.arc(-1, -150, 13.8, localRim > 0 ? -1.5 : Math.PI - 1.5, localRim > 0 ? 0.8 : Math.PI + 0.8);
 ctx.stroke();
 ctx.restore();
}
/** Mira: a narrow coat, a trailing scarf, a bag she went back for. */
export function drawMira(ctx, mira, { lit = false, scale = 1 } = {}) {
 const bob = mira.walking ? -Math.abs(Math.sin(mira.phase)) * 2 : 0;
 const sway = mira.walking ? Math.sin(mira.phase) * 2.2 : Math.sin(mira.phase * 0.17) * 0.5;
 const rim = rimColors(lit);
 const localRim = mira.facing * (mira.x > 300 ? -1 : 1);
 drawFigureHalo(ctx, mira.x, mira.y, scale);
 ctx.save();
 ctx.translate(mira.x, mira.y + bob);
 ctx.scale(mira.facing * scale, scale);
 drawFigureShadow(ctx, 0, -bob, 25, 0.3);
 const coat = ctx.createLinearGradient(0, -122, 0, 0);
 coat.addColorStop(0, '#142228');
 coat.addColorStop(1, '#060d10');
 ctx.fillStyle = '#040a0c';
 ctx.beginPath();
 ctx.ellipse(-8 + sway * 0.2, -4, 6, 4.5, 0, 0, Math.PI * 2);
 ctx.ellipse(8 - sway * 0.2, -4, 6, 4.5, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.beginPath();
 ctx.moveTo(-15, -112);
 ctx.bezierCurveTo(-21, -96, -22, -66, -23 + sway, -30);
 ctx.lineTo(-25 + sway, -5);
 ctx.lineTo(22 + sway, -5);
 ctx.lineTo(20 + sway, -34);
 ctx.bezierCurveTo(19, -68, 19, -96, 14, -114);
 ctx.closePath();
 ctx.fillStyle = coat;
 ctx.fill();
 ctx.strokeStyle = 'rgba(138, 180, 171, 0.28)';
 ctx.lineWidth = 1;
 ctx.stroke();
 ctx.strokeStyle = 'rgba(96, 132, 128, 0.14)';
 ctx.lineWidth = 1.2;
 ctx.beginPath();
 ctx.moveTo(-9, -96);
 ctx.quadraticCurveTo(-14, -52, -15 + sway * 0.5, -10);
 ctx.stroke();
 ctx.beginPath();
 ctx.arc(1, -128, 11.5, 0, Math.PI * 2);
 ctx.fillStyle = '#081216';
 ctx.fill();
 ctx.fillStyle = rim.face;
 ctx.beginPath();
 ctx.ellipse(localRim * 8.5, -126, 3, 7, 0.2 * localRim, 0, Math.PI * 2);
 ctx.fill();
 ctx.beginPath();
 ctx.arc(-2, -135, 8, Math.PI * 0.9, Math.PI * 2.1);
 ctx.fillStyle = '#0a1519';
 ctx.fill();
 ctx.fillStyle = '#7d2a25';
 ctx.beginPath();
 ctx.moveTo(-12, -120);
 ctx.quadraticCurveTo(0, -114, 13, -118);
 ctx.lineTo(12, -109);
 ctx.quadraticCurveTo(0, -104, -13, -110);
 ctx.closePath();
 ctx.fill();
 ctx.beginPath();
 ctx.moveTo(-3, -113);
 ctx.quadraticCurveTo(-14 + sway, -96, -26 + sway * 1.3, -92);
 ctx.lineTo(-27 + sway * 1.3, -84);
 ctx.quadraticCurveTo(-12 + sway, -88, 2, -107);
 ctx.closePath();
 ctx.fill();
 ctx.strokeStyle = 'rgba(194, 88, 72, 0.45)';
 ctx.lineWidth = 1.2;
 ctx.beginPath();
 ctx.moveTo(-22 + sway * 1.2, -89);
 ctx.quadraticCurveTo(-15, -96, -5, -108);
 ctx.stroke();
 ctx.fillStyle = '#2a1c13';
 ctx.beginPath();
 ctx.ellipse(localRim * 17, -50, 11, 16, 0.12 * localRim, 0, Math.PI * 2);
 ctx.fill();
 ctx.strokeStyle = '#4a3521';
 ctx.lineWidth = 2;
 ctx.beginPath();
 ctx.arc(localRim * 16, -67, 6, Math.PI, Math.PI * 2);
 ctx.stroke();
 ctx.fillStyle = 'rgba(202, 172, 118, 0.2)';
 ctx.fillRect(localRim * 14 - 4, -53, 8, 1.6);
 const rx = localRim * 20;
 ctx.strokeStyle = rim.edge;
 ctx.lineWidth = 1.5;
 ctx.beginPath();
 ctx.moveTo(rx - localRim * 3, -106);
 ctx.quadraticCurveTo(rx + localRim * 3, -60, rx + localRim * 3, -12);
 ctx.stroke();
 ctx.strokeStyle = rim.soft;
 ctx.lineWidth = 4;
 ctx.stroke();
 ctx.strokeStyle = rim.edge;
 ctx.lineWidth = 1.3;
 ctx.beginPath();
 ctx.arc(1, -128, 11.8, localRim > 0 ? -1.5 : Math.PI - 1.5, localRim > 0 ? 0.9 : Math.PI + 0.9);
 ctx.stroke();
 ctx.restore();
}
