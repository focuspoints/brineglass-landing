// Inventory icons and dialogue portraits: ticket, wick, oil can, hook, clapper, stamp.
import { PALETTE, fillRoundRect, roundRect } from './drawing.js';
/** A ticket at (x, y): the point is its bottom centre, as if it lay on a bench. */
export function drawTicketProp(ctx, x, y, scale = 1, stamped = false) {
 ctx.save();
 ctx.translate(x, y);
 ctx.scale(scale, scale);
 ctx.fillStyle = 'rgba(4, 9, 11, 0.35)';
 ctx.beginPath();
 ctx.ellipse(0, 4, 25, 7, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.rotate(-0.07);
 const paper = ctx.createLinearGradient(-24, -34, 24, 2);
 paper.addColorStop(0, '#c14a3c');
 paper.addColorStop(0.5, '#b5322c');
 paper.addColorStop(1, '#8d2624');
 ctx.fillStyle = paper;
 ctx.beginPath();
 ctx.moveTo(-24, -34);
 ctx.lineTo(24, -38);
 ctx.lineTo(26, -2);
 ctx.lineTo(-22, 2);
 ctx.closePath();
 ctx.fill();
 ctx.strokeStyle = 'rgba(64, 16, 16, 0.7)';
 ctx.lineWidth = 1;
 ctx.stroke();
 ctx.strokeStyle = 'rgba(244, 223, 190, 0.62)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(8, -37);
 ctx.lineTo(9, 0);
 ctx.stroke();
 ctx.fillStyle = 'rgba(245, 228, 196, 0.78)';
 ctx.fillRect(-18, -26, 20, 2);
 ctx.fillRect(-18, -20, 14, 1.4);
 ctx.fillRect(-18, -16, 17, 1.4);
 ctx.font = '700 8px Georgia, serif';
 ctx.fillStyle = 'rgba(247, 229, 196, 0.86)';
 ctx.fillText('MIRA', -18, -7);
 ctx.font = '6px Georgia, serif';
 ctx.fillText('ONE CROSSING', -18, -1);
 ctx.fillStyle = 'rgba(72, 18, 18, 0.8)';
 ctx.beginPath();
 ctx.arc(18, -32, 2, 0, Math.PI * 2);
 ctx.fill();
 ctx.fillStyle = 'rgba(238, 219, 184, 0.5)';
 ctx.beginPath();
 ctx.moveTo(-24, -34);
 ctx.lineTo(-18, -34);
 ctx.lineTo(-24, -28);
 ctx.closePath();
 ctx.fill();
 if (stamped) {
  ctx.save();
  ctx.translate(-2, -18);
  ctx.rotate(-0.18);
  ctx.strokeStyle = 'rgba(38, 22, 20, 0.86)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(38, 22, 20, 0.9)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-8, -1);
  ctx.quadraticCurveTo(-3, -6, 0, -2);
  ctx.quadraticCurveTo(3, -6, 8, -1);
  ctx.stroke();
  ctx.fillStyle = 'rgba(38, 22, 20, 0.9)';
  ctx.font = '700 5px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BRINEGLASS', 0, 8);
  ctx.restore();
 }
 ctx.restore();
}
/** A coil of new wick, cream against the dark, with a brass-tipped loose end. */
export function drawWickProp(ctx, x, y, scale = 1) {
 ctx.save();
 ctx.translate(x, y);
 ctx.scale(scale, scale);
 ctx.fillStyle = 'rgba(4, 9, 11, 0.3)';
 ctx.beginPath();
 ctx.ellipse(0, 12, 22, 6, 0, 0, Math.PI * 2);
 ctx.fill();
 ctx.strokeStyle = '#cfc4a3';
 ctx.lineWidth = 3.3;
 ctx.lineCap = 'round';
 ctx.beginPath();
 let first = true;
 for (let a = 0; a <= Math.PI * 5.6; a += 0.1) {
  const r = 1.6 + a * 0.9;
  const px = Math.cos(a) * r;
  const py = Math.sin(a) * r * 0.62 + 1;
  if (first) {
   ctx.moveTo(px, py);
   first = false;
  } else {
   ctx.lineTo(px, py);
  }
 }
 ctx.stroke();
 ctx.strokeStyle = 'rgba(248, 240, 213, 0.62)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 for (let a = 0; a <= Math.PI * 4.4; a += 0.1) {
  const r = 10 + a * 0.72;
  const px = Math.cos(a) * r;
  const py = Math.sin(a) * r * 0.62 + 1;
  if (a === 0) ctx.moveTo(px, py);
  else ctx.lineTo(px, py);
 }
 ctx.stroke();
 ctx.strokeStyle = 'rgba(92, 78, 51, 0.45)';
 ctx.lineWidth = 0.8;
 for (let i = 0; i < 9; i += 1) {
  const a = 0.3 + i * 0.58;
  const r = 1.6 + a * 0.9;
  const px = Math.cos(a) * r;
  const py = Math.sin(a) * r * 0.62 + 1;
  ctx.beginPath();
  ctx.moveTo(px - 2, py - 1.4);
  ctx.lineTo(px + 2, py + 1.4);
  ctx.stroke();
 }
 ctx.strokeStyle = '#cfc4a3';
 ctx.lineWidth = 2.6;
 ctx.beginPath();
 ctx.moveTo(16, -4);
 ctx.bezierCurveTo(24, -8, 25, -15, 27, -22);
 ctx.stroke();
 ctx.fillStyle = '#b58a4d';
 ctx.beginPath();
 ctx.arc(28, -24, 3.2, 0, Math.PI * 2);
 ctx.fill();
 ctx.strokeStyle = 'rgba(244, 222, 167, 0.5)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.arc(27.2, -24.8, 1.4, 0, Math.PI * 2);
 ctx.stroke();
 ctx.lineCap = 'butt';
 ctx.restore();
}
/** A squat copper oil can with a bent spout. */
export function drawOilCanProp(ctx, x, y, scale = 1) {
 ctx.save();
 ctx.translate(x, y);
 ctx.scale(scale, scale);
 ctx.fillStyle = 'rgba(4, 9, 11, 0.3)';
 ctx.beginPath();
 ctx.ellipse(0, 14, 18, 5, 0, 0, Math.PI * 2);
 ctx.fill();
 const can = ctx.createLinearGradient(-14, -14, 14, 14);
 can.addColorStop(0, '#8a5a35');
 can.addColorStop(0.4, '#b27644');
 can.addColorStop(1, '#4e3322');
 ctx.fillStyle = can;
 roundRect(ctx, -13, -12, 26, 26, 4);
 ctx.fill();
 ctx.strokeStyle = 'rgba(24, 15, 10, 0.8)';
 ctx.lineWidth = 1.2;
 ctx.stroke();
 ctx.strokeStyle = '#8e6842';
 ctx.lineWidth = 3;
 ctx.beginPath();
 ctx.moveTo(7, -12);
 ctx.lineTo(17, -26);
 ctx.lineTo(14, -32);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(232, 202, 156, 0.4)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(8, -13);
 ctx.lineTo(16, -25);
 ctx.stroke();
 ctx.strokeStyle = '#3b2a1c';
 ctx.lineWidth = 4;
 ctx.beginPath();
 ctx.arc(-13, -2, 9, -Math.PI / 2, Math.PI / 2);
 ctx.stroke();
 ctx.fillStyle = 'rgba(229, 214, 176, 0.6)';
 ctx.fillRect(-9, -4, 18, 2);
 ctx.font = '700 6px Georgia, serif';
 ctx.textAlign = 'center';
 ctx.fillText('LAMP', 0, 8);
 ctx.restore();
}
/** The boat hook: a worn pole with an iron crook. */
export function drawHookProp(ctx, x, y, scale = 1) {
 ctx.save();
 ctx.translate(x, y);
 ctx.scale(scale, scale);
 ctx.strokeStyle = '#5b4930';
 ctx.lineWidth = 5;
 ctx.lineCap = 'round';
 ctx.beginPath();
 ctx.moveTo(0, 38);
 ctx.lineTo(0, -26);
 ctx.stroke();
 ctx.strokeStyle = '#77705c';
 ctx.lineWidth = 4;
 ctx.beginPath();
 ctx.moveTo(0, -22);
 ctx.quadraticCurveTo(0, -42, 18, -39);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(231, 219, 188, 0.32)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(-2, 34);
 ctx.lineTo(-2, -22);
 ctx.stroke();
 ctx.fillStyle = '#b58a4d';
 ctx.fillRect(-4, 24, 8, 3);
 ctx.lineCap = 'butt';
 ctx.restore();
}
/** The fog bell's missing tongue: a dark iron rod with a knuckle at the end. */
export function drawClapperProp(ctx, x, y, scale = 1) {
 ctx.save();
 ctx.translate(x, y);
 ctx.scale(scale, scale);
 ctx.strokeStyle = '#2b2e28';
 ctx.lineWidth = 6;
 ctx.lineCap = 'round';
 ctx.beginPath();
 ctx.moveTo(0, -22);
 ctx.lineTo(0, 18);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(190, 203, 186, 0.28)';
 ctx.lineWidth = 1.2;
 ctx.beginPath();
 ctx.moveTo(-2, -18);
 ctx.lineTo(-2, 14);
 ctx.stroke();
 ctx.fillStyle = '#2f322b';
 ctx.beginPath();
 ctx.arc(0, 22, 8, 0, Math.PI * 2);
 ctx.fill();
 ctx.strokeStyle = '#4c4a3d';
 ctx.lineWidth = 2;
 ctx.beginPath();
 ctx.arc(0, -24, 5, 0, Math.PI * 2);
 ctx.stroke();
 ctx.lineCap = 'butt';
 ctx.restore();
}
/** The station stamp: brass foot, dark wooden handle. */
export function drawStampProp(ctx, x, y, scale = 1) {
 ctx.save();
 ctx.translate(x, y);
 ctx.scale(scale, scale);
 ctx.fillStyle = 'rgba(4, 9, 11, 0.3)';
 ctx.beginPath();
 ctx.ellipse(0, 20, 16, 4, 0, 0, Math.PI * 2);
 ctx.fill();
 const brass = ctx.createLinearGradient(-14, 4, 14, 18);
 brass.addColorStop(0, '#d9b36d');
 brass.addColorStop(0.55, '#a87e42');
 brass.addColorStop(1, '#5d4524');
 ctx.fillStyle = brass;
 roundRect(ctx, -15, 6, 30, 12, 2);
 ctx.fill();
 ctx.strokeStyle = 'rgba(45, 31, 15, 0.8)';
 ctx.lineWidth = 1;
 ctx.stroke();
 ctx.fillStyle = 'rgba(45, 31, 15, 0.6)';
 ctx.fillRect(-11, 15, 22, 2);
 const wood = ctx.createLinearGradient(-6, -24, 6, 6);
 wood.addColorStop(0, '#8b6438');
 wood.addColorStop(1, '#3b2716');
 ctx.fillStyle = wood;
 roundRect(ctx, -5, -24, 10, 32, 3);
 ctx.fill();
 ctx.strokeStyle = 'rgba(25, 15, 9, 0.8)';
 ctx.lineWidth = 1;
 ctx.stroke();
 ctx.fillStyle = 'rgba(236, 214, 169, 0.3)';
 ctx.fillRect(-3, -21, 2, 20);
 ctx.restore();
}
/** An inventory icon, centred in a size box. */
export function drawItemIcon(ctx, id, state, cx, cy, size) {
 ctx.save();
 const scale = size / 64;
 ctx.translate(cx, cy);
 ctx.scale(scale, scale);
 switch (id) {
  case 'ticket':
   drawTicketProp(ctx, 0, 22, 1.25, state.flags.ticketStamped);
   break;
  case 'wick':
   drawWickProp(ctx, 0, 2, 1.05);
   break;
  case 'oil':
   drawOilCanProp(ctx, 0, 3, 1.05);
   break;
  case 'hook':
   drawHookProp(ctx, 0, 0, 0.86);
   break;
  case 'clapper':
   drawClapperProp(ctx, 0, 0, 1.15);
   break;
  case 'stamp':
   drawStampProp(ctx, 0, -2, 1.1);
   break;
  default:
   break;
 }
 ctx.restore();
}
/** A small bust in a roundel, so the dialogue box names a face as well as a speaker. */
export function drawSpeakerPortrait(ctx, who, cx, cy, r, lit) {
 ctx.save();
 ctx.beginPath();
 ctx.arc(cx, cy, r, 0, Math.PI * 2);
 ctx.clip();
 const back = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.4, 2, cx, cy, r);
 back.addColorStop(0, '#22464a');
 back.addColorStop(1, '#081419');
 ctx.fillStyle = back;
 ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
 ctx.translate(cx, cy + r * 0.62);
 const scale = r / 54;
 ctx.scale(scale, scale);
 const silhouette = '#081116';
 const rim = lit ? 'rgba(255, 185, 92, 0.55)' : 'rgba(116, 168, 160, 0.4)';
 if (who === 'IVO') {
  ctx.fillStyle = silhouette;
  ctx.beginPath();
  ctx.moveTo(-52, 50);
  ctx.bezierCurveTo(-48, 8, -32, -4, -10, -8);
  ctx.lineTo(22, -6);
  ctx.bezierCurveTo(42, 0, 50, 20, 52, 50);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -30, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-2, -44, 37, 9, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-30, -54);
  ctx.quadraticCurveTo(0, -86, 30, -52);
  ctx.quadraticCurveTo(22, -68, 0, -74);
  ctx.quadraticCurveTo(-22, -66, -30, -54);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, -30, 25, -2.4, -0.5);
  ctx.stroke();
  ctx.strokeStyle = '#3d3323';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(14, -24);
  ctx.lineTo(34, -22);
  ctx.stroke();
  ctx.fillStyle = '#d17f36';
  ctx.beginPath();
  ctx.arc(35, -24, 2.6, 0, Math.PI * 2);
  ctx.fill();
 } else if (who === 'MIRA') {
  ctx.fillStyle = silhouette;
  ctx.beginPath();
  ctx.moveTo(-44, 50);
  ctx.bezierCurveTo(-38, 12, -22, 2, 0, 0);
  ctx.bezierCurveTo(22, 2, 38, 12, 44, 50);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -26, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7d2622';
  ctx.beginPath();
  ctx.moveTo(-14, -6);
  ctx.quadraticCurveTo(6, 0, 20, 8);
  ctx.lineTo(14, 16);
  ctx.quadraticCurveTo(0, 8, -16, 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, -26, 22, -2.5, -0.4);
  ctx.stroke();
 } else {
  ctx.fillStyle = silhouette;
  ctx.beginPath();
  ctx.moveTo(-40, 50);
  ctx.bezierCurveTo(-34, 10, -20, 0, 0, -2);
  ctx.bezierCurveTo(20, 0, 34, 10, 40, 50);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -28, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-2, -40, 30, 7, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-20, -46);
  ctx.quadraticCurveTo(0, -72, 20, -46);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(12, -38);
  ctx.lineTo(38, -34);
  ctx.lineTo(13, -29);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, -28, 21, -2.5, -0.4);
  ctx.stroke();
 }
 ctx.restore();
 ctx.save();
 ctx.strokeStyle = 'rgba(181, 138, 77, 0.55)';
 ctx.lineWidth = 1.5;
 ctx.beginPath();
 ctx.arc(cx, cy, r - 1, 0, Math.PI * 2);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(4, 9, 11, 0.75)';
 ctx.lineWidth = 3;
 ctx.beginPath();
 ctx.arc(cx, cy, r + 1, 0, Math.PI * 2);
 ctx.stroke();
 ctx.restore();
}
