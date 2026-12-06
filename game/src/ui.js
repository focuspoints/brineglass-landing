// Title/how-to, dialogue box, inventory strip, hotspot labels and ending card.
import { PALETTE, drawSpacedText, fillRoundRect, radialWash, roundRect, verticalWash, wrapLines } from './drawing.js';
import { DIALOGUE, INVENTORY, INVENTORY_SLOTS, VIEW } from './scene.js';
import { itemAtSlot, slotRect } from './inventory.js';
import { currentLine } from './dialogue.js';
import { hasItem, itemShort } from './state.js';
import { drawItemIcon, drawSpeakerPortrait } from './art-items.js';
export const SOUND_BUTTON = { x: 1176, y: 18, w: 86, h: 30 };
export const BEGIN_BUTTON = { x: 496, y: 590, w: 288, h: 56 };
export const REPLAY_BUTTON = { x: 512, y: 738, w: 256, h: 38 };
const UI_FONT = '"Segoe UI", system-ui, -apple-system, sans-serif';
const SERIF = 'Georgia, "Times New Roman", serif';
const SECONDARY = {
 ticket: 'MIRA\'S',
 wick: 'NEW',
 oil: 'LAMP',
 hook: 'BOAT',
 clapper: 'IRON',
 stamp: 'STATION',
};
let measureCanvas = null;
/** Height and side of the dialogue panel. It moves opposite Wren, so the clerk and her work stay visible. */
export function dialoguePanelRect(state) {
 const line = currentLine(state);
 const text = line ? line.text : '';
 if (!measureCanvas) measureCanvas = document.createElement('canvas');
 const ctx = measureCanvas.getContext('2d');
 ctx.font = `24px ${SERIF}`;
 const lines = wrapLines(ctx, text, 500);
 const shown = Math.max(1, Math.min(4, lines.length));
 const height = Math.min(196, 58 + shown * 30 + 14);
 const width = DIALOGUE.right - DIALOGUE.x;
 const left = state.wren && state.wren.x < 640 ? VIEW.w - DIALOGUE.x - width : DIALOGUE.x;
 return { x: left, y: DIALOGUE.bottom - height, w: width, h: height };
}
/** The painted title band: the full name, always readable, with the sound toggle at the corner. */
export function drawHeader(ctx, state) {
 const fade = ctx.createLinearGradient(0, 0, 0, 84);
 fade.addColorStop(0, 'rgba(4, 10, 13, 0.92)');
 fade.addColorStop(0.72, 'rgba(4, 10, 13, 0.62)');
 fade.addColorStop(1, 'rgba(4, 10, 13, 0)');
 ctx.fillStyle = fade;
 ctx.fillRect(0, 0, VIEW.w, 84);
 ctx.save();
 ctx.font = `700 31px ${SERIF}`;
 ctx.textAlign = 'left';
 ctx.textBaseline = 'alphabetic';
 ctx.fillStyle = 'rgba(3, 8, 10, 0.8)';
 ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
 ctx.shadowBlur = 12;
 ctx.shadowOffsetY = 2;
 drawSpacedText(ctx, 'THE LAST BELL AT BRINEGLASS', 640, 42, 4.4, 'center');
 ctx.shadowColor = 'transparent';
 ctx.fillStyle = PALETTE.bone;
 drawSpacedText(ctx, 'THE LAST BELL AT BRINEGLASS', 640, 41, 4.4, 'center');
 ctx.strokeStyle = 'rgba(181, 138, 77, 0.45)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(430, 54);
 ctx.lineTo(621, 54);
 ctx.moveTo(659, 54);
 ctx.lineTo(850, 54);
 ctx.stroke();
 ctx.fillStyle = 'rgba(229, 191, 126, 0.7)';
 ctx.beginPath();
 ctx.moveTo(640, 50);
 ctx.lineTo(644, 54);
 ctx.lineTo(640, 58);
 ctx.lineTo(636, 54);
 ctx.closePath();
 ctx.fill();
 ctx.restore();
 drawSoundButton(ctx, state);
}
function drawSoundButton(ctx, state) {
 const r = SOUND_BUTTON;
 const hovered = pointIn(state.pointer, r);
 ctx.save();
 ctx.fillStyle = hovered ? 'rgba(255, 190, 100, 0.12)' : 'rgba(8, 20, 24, 0.55)';
 fillRoundRect(ctx, r.x, r.y, r.w, r.h, 4);
 ctx.strokeStyle = hovered ? 'rgba(255, 196, 110, 0.7)' : 'rgba(168, 194, 187, 0.25)';
 ctx.lineWidth = 1;
 roundRect(ctx, r.x, r.y, r.w, r.h, 4);
 ctx.stroke();
 ctx.fillStyle = state.muted ? 'rgba(200, 189, 164, 0.5)' : PALETTE.boneDim;
 ctx.beginPath();
 ctx.moveTo(r.x + 12, r.y + 13);
 ctx.lineTo(r.x + 17, r.y + 13);
 ctx.lineTo(r.x + 23, r.y + 8);
 ctx.lineTo(r.x + 23, r.y + 22);
 ctx.lineTo(r.x + 17, r.y + 17);
 ctx.lineTo(r.x + 12, r.y + 17);
 ctx.closePath();
 ctx.fill();
 if (state.muted) {
  ctx.strokeStyle = 'rgba(200, 120, 100, 0.8)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(r.x + 12, r.y + 12);
  ctx.lineTo(r.x + 28, r.y + 26);
  ctx.stroke();
 } else {
  ctx.strokeStyle = 'rgba(220, 209, 180, 0.7)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(r.x + 25, r.y + 15, 6, -0.7, 0.7);
  ctx.stroke();
 }
 ctx.fillStyle = 'rgba(222, 210, 184, 0.68)';
 ctx.font = `600 9px ${UI_FONT}`;
 ctx.textAlign = 'left';
 ctx.fillText(state.muted ? 'SOUND OFF' : 'SOUND ON', r.x + 34, r.y + 19);
 ctx.restore();
}
function pointIn(p, r) {
 return p && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
}
/** The open dialogue: portrait, speaker, one full line, and a visible way forward. */
export function drawDialogue(ctx, state) {
 const line = currentLine(state);
 if (!line) return;
 const panel = dialoguePanelRect(state);
 ctx.save();
 ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
 ctx.shadowBlur = 22;
 ctx.shadowOffsetY = 6;
 const bg = ctx.createLinearGradient(panel.x, panel.y, panel.x, panel.y + panel.h);
 bg.addColorStop(0, 'rgba(10, 27, 32, 0.97)');
 bg.addColorStop(1, 'rgba(5, 15, 19, 0.98)');
 ctx.fillStyle = bg;
 fillRoundRect(ctx, panel.x, panel.y, panel.w, panel.h, 6);
 ctx.shadowColor = 'transparent';
 ctx.strokeStyle = 'rgba(181, 138, 77, 0.55)';
 ctx.lineWidth = 1.2;
 roundRect(ctx, panel.x, panel.y, panel.w, panel.h, 6);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(228, 213, 181, 0.10)';
 ctx.lineWidth = 1;
 roundRect(ctx, panel.x + 4, panel.y + 4, panel.w - 8, panel.h - 8, 4);
 ctx.stroke();
 const portraitY = panel.y + 52;
 drawSpeakerPortrait(ctx, line.who, panel.x + 44, portraitY, 28, state.flags.lanternLit);
 ctx.fillStyle = 'rgba(255, 191, 101, 0.9)';
 ctx.font = `700 11px ${UI_FONT}`;
 ctx.textAlign = 'left';
 drawSpacedText(ctx, line.who, panel.x + 84, panel.y + 24, 2.2, 'left');
 ctx.fillStyle = PALETTE.bone;
 ctx.font = `24px ${SERIF}`;
 ctx.textBaseline = 'alphabetic';
 const textX = panel.x + 84;
 const maxWidth = panel.w - 84 - 24;
 const lines = wrapLines(ctx, line.text, maxWidth).slice(0, 4);
 lines.forEach((textLine, i) => {
  ctx.fillText(textLine, textX, panel.y + 54 + i * 30);
 });
 const blink = 0.55 + Math.sin(state.time * 3.5) * 0.2;
 ctx.globalAlpha = blink;
 ctx.fillStyle = 'rgba(255, 214, 145, 0.8)';
 ctx.font = `600 9px ${UI_FONT}`;
 ctx.textAlign = 'right';
 drawSpacedText(ctx, 'CLICK  /  SPACE', panel.x + panel.w - 20, panel.y + panel.h - 14, 1.6, 'right');
 ctx.beginPath();
 ctx.moveTo(panel.x + panel.w - 14, panel.y + panel.h - 20);
 ctx.lineTo(panel.x + panel.w - 9, panel.y + panel.h - 17);
 ctx.lineTo(panel.x + panel.w - 14, panel.y + panel.h - 14);
 ctx.closePath();
 ctx.fill();
 ctx.globalAlpha = 1;
 const total = state.dialogue?.lines.length ?? 1;
 const index = state.dialogue?.index ?? 0;
 if (total > 1) {
  for (let i = 0; i < total; i += 1) {
   ctx.fillStyle = i === index ? 'rgba(255, 196, 112, 0.85)' : 'rgba(200, 190, 166, 0.28)';
   ctx.beginPath();
   ctx.arc(panel.x + panel.w - 20 - (total - 1 - i) * 9, panel.y + 14, 2, 0, Math.PI * 2);
   ctx.fill();
  }
 }
 ctx.restore();
}
/** The inventory bar: a distinct leather-and-brass shelf, not a crumb of HUD. */
export function drawInventory(ctx, state) {
 const y = INVENTORY.y;
 ctx.save();
 verticalWash(ctx, 0, y, VIEW.w, INVENTORY.h, [
  [0, 'rgba(5, 14, 17, 0.98)'],
  [0.4, 'rgba(9, 24, 28, 0.99)'],
  [1, 'rgba(4, 11, 14, 1)'],
 ]);
 ctx.strokeStyle = 'rgba(181, 138, 77, 0.5)';
 ctx.lineWidth = 1.4;
 ctx.beginPath();
 ctx.moveTo(0, y + 0.5);
 ctx.lineTo(VIEW.w, y + 0.5);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(232, 220, 190, 0.06)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(0, y + 4);
 ctx.lineTo(VIEW.w, y + 4);
 ctx.stroke();
 const rng = (n) => Math.sin(n * 91.7) * 0.5 + 0.5;
 for (let i = 0; i < 34; i += 1) {
  const x = rng(i) * VIEW.w;
  ctx.strokeStyle = `rgba(146, 168, 156, ${0.012 + rng(i + 4) * 0.02})`;
  ctx.beginPath();
  ctx.moveTo(x, y + 8);
  ctx.lineTo(x + 26 + rng(i + 7) * 40, y + 8);
  ctx.stroke();
 }
 ctx.fillStyle = 'rgba(255, 196, 112, 0.72)';
 ctx.font = `700 10px ${UI_FONT}`;
 ctx.textAlign = 'left';
 drawSpacedText(ctx, 'WREN CARRIES', 36, y + 26, 1.6, 'left');
 ctx.fillStyle = 'rgba(201, 199, 178, 0.5)';
 ctx.font = `11px ${UI_FONT}`;
 ctx.fillText('click an item,', 36, y + 45);
 ctx.fillText('then its target', 36, y + 60);
 ctx.fillStyle = 'rgba(201, 199, 178, 0.32)';
 ctx.fillText('Esc puts it away', 36, y + 76);
 for (let i = 0; i < INVENTORY_SLOTS; i += 1) {
  const r = slotRect(i);
  const id = itemAtSlot(state, i);
  const selected = id && state.selected === id;
  const hovered = id && state.hover && state.hover.text && state.pointer.x >= r.x && state.pointer.x <= r.x + r.w && state.pointer.y >= r.y && state.pointer.y <= r.y + r.h;
  const fill = ctx.createLinearGradient(r.x, r.y, r.x, r.y + r.h);
  fill.addColorStop(0, selected ? 'rgba(86, 58, 26, 0.65)' : 'rgba(10, 27, 32, 0.85)');
  fill.addColorStop(1, selected ? 'rgba(40, 28, 16, 0.7)' : 'rgba(6, 17, 21, 0.9)');
  ctx.fillStyle = fill;
  fillRoundRect(ctx, r.x, r.y, r.w, r.h, 5);
  ctx.strokeStyle = selected
   ? 'rgba(255, 200, 118, 0.9)'
   : hovered
    ? 'rgba(214, 196, 158, 0.5)'
    : 'rgba(58, 96, 96, 0.45)';
  ctx.lineWidth = selected ? 1.6 : 1;
  roundRect(ctx, r.x, r.y, r.w, r.h, 5);
  ctx.stroke();
  if (selected) {
   ctx.shadowColor = 'rgba(255, 180, 81, 0.35)';
   ctx.shadowBlur = 14;
   roundRect(ctx, r.x, r.y, r.w, r.h, 5);
   ctx.stroke();
   ctx.shadowColor = 'transparent';
  }
  if (!id) {
   ctx.strokeStyle = 'rgba(102, 135, 130, 0.14)';
   ctx.lineWidth = 1;
   ctx.beginPath();
   ctx.moveTo(r.x + r.w / 2 - 6, r.y + r.h / 2);
   ctx.lineTo(r.x + r.w / 2 + 6, r.y + r.h / 2);
   ctx.stroke();
   continue;
  }
  drawItemIcon(ctx, id, state, r.x + 38, r.y + 38, 52);
  ctx.fillStyle = selected ? PALETTE.amberHot : PALETTE.bone;
  ctx.font = `700 15px ${UI_FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText(itemShort(state, id), r.x + 72, r.y + 34);
  ctx.fillStyle = 'rgba(196, 195, 174, 0.55)';
  ctx.font = `9px ${UI_FONT}`;
  drawSpacedText(ctx, id === 'ticket' && state.flags.ticketStamped ? 'STAMPED' : SECONDARY[id] ?? '', r.x + 72, r.y + 49, 1, 'left');
  if (selected) {
   ctx.fillStyle = 'rgba(255, 196, 112, 0.9)';
   ctx.font = `700 8px ${UI_FONT}`;
   ctx.textAlign = 'right';
   drawSpacedText(ctx, 'READY', r.x + r.w - 8, r.y + 14, 1, 'right');
  }
 }
 const right = 1244;
 if (state.selected) {
  ctx.fillStyle = PALETTE.amberHot;
  ctx.font = `700 14px ${UI_FONT}`;
  ctx.textAlign = 'right';
  drawSpacedText(ctx, `${itemShort(state, state.selected)} READY`, right, y + 34, 1.6, 'right');
  ctx.fillStyle = 'rgba(232, 223, 199, 0.72)';
  ctx.font = `12px ${UI_FONT}`;
  ctx.fillText('Choose what it touches.', right, y + 54);
  ctx.fillStyle = 'rgba(200, 194, 172, 0.45)';
  ctx.font = `11px ${UI_FONT}`;
  ctx.fillText('Esc puts it away.', right, y + 72);
 } else if (state.inventory.length === 0) {
  ctx.fillStyle = 'rgba(203, 198, 176, 0.42)';
  ctx.font = `italic 13px ${SERIF}`;
  ctx.textAlign = 'right';
  ctx.fillText('Nothing yet but wet pockets.', right, y + 50);
 } else {
  ctx.fillStyle = 'rgba(201, 197, 176, 0.48)';
  ctx.font = `12px ${UI_FONT}`;
  ctx.textAlign = 'right';
  ctx.fillText('Click an item, then its target.', right, y + 42);
  ctx.fillStyle = 'rgba(201, 197, 176, 0.3)';
  ctx.font = `10px ${UI_FONT}`;
  ctx.fillText('Keys 1-5 select; Esc cancels.', right, y + 60);
 }
 ctx.restore();
}
/** Pulsing auras and always-on labels for the lantern, Ivo and the fog bell. */
export function drawHotspotUI(ctx, state) {
 const t = state.time;
 const key = [
  { id: 'lantern', x: 300, y: 372, label: 'LANTERN', labelY: 492, color: 'rgba(255, 186, 94, ', lit: state.flags.lanternLit },
  { id: 'ivo', x: 840, y: 558, label: 'IVO', labelY: 456, color: 'rgba(150, 203, 193, ' },
  { id: 'bell', x: 944, y: 452, label: 'FOG BELL', labelY: 548, color: 'rgba(236, 226, 199, ' },
 ];
 for (const spot of key) {
  const phase = t * 2.3 + (spot.id === 'ivo' ? 1.1 : spot.id === 'bell' ? 2.2 : 0);
  const pulse = 0.5 + Math.sin(phase) * 0.5;
  const alpha = 0.045 + pulse * 0.07;
  radialWash(ctx, spot.x, spot.y, 8, 92 + pulse * 8, [
   [0, `${spot.color}${alpha + 0.03})`],
   [0.55, `${spot.color}${alpha})`],
   [1, `${spot.color}0)`],
  ]);
  ctx.save();
  ctx.strokeStyle = `${spot.color}${0.10 + pulse * 0.10})`;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 5]);
  ctx.beginPath();
  ctx.ellipse(spot.x, spot.y + 8, 46 + pulse * 5, 18 + pulse * 2, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  ctx.save();
  const labelY = spot.labelY;
  const lineTop = spot.id === 'bell' ? 500 : spot.id === 'ivo' ? 474 : 432;
  const lineBottom = spot.id === 'bell' ? labelY - 14 : labelY - 14;
  ctx.strokeStyle = `${spot.color}0.26)`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(spot.x, lineTop);
  ctx.lineTo(spot.x, lineBottom);
  ctx.stroke();
  ctx.font = `700 16px ${UI_FONT}`;
  const width = Math.ceil(measureLabel(ctx, spot.label)) + 26;
  const bx = spot.x - width / 2;
  const by = labelY - 14;
  ctx.fillStyle = 'rgba(5, 14, 17, 0.86)';
  fillRoundRect(ctx, bx, by, width, 27, 4);
  ctx.strokeStyle = `${spot.color}0.55)`;
  ctx.lineWidth = 1;
  roundRect(ctx, bx, by, width, 27, 4);
  ctx.stroke();
  ctx.fillStyle = PALETTE.bone;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawSpacedText(ctx, spot.label, spot.x, by + 14, 1.7, 'center');
  ctx.fillStyle = `${spot.color}0.8)`;
  ctx.beginPath();
  ctx.moveTo(bx + 10, by + 13.5);
  ctx.lineTo(bx + 13, by + 10.5);
  ctx.lineTo(bx + 16, by + 13.5);
  ctx.lineTo(bx + 13, by + 16.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
 }
 const quiet = [
  ['ticket', 543, 598, state.flags.ticketFound],
  ['bench', 552, 622, false],
  ['note', 604, 650, false],
  ['crate', 198, 636, false],
  ['hook', 1006, 600, hasItem(state, 'hook') || state.flags.crateOpen],
  ['slate', 1070, 500, false],
  ['dial', 1184, 628, state.flags.boothOpen],
  ['window', 1150, 470, false],
 ];
 for (const [, x, y, hidden] of quiet) {
  if (hidden) continue;
  const pulse = 0.5 + Math.sin(t * 2.1 + x * 0.01) * 0.5;
  ctx.fillStyle = `rgba(229, 202, 151, ${0.14 + pulse * 0.18})`;
  ctx.beginPath();
  ctx.arc(x, y, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `rgba(229, 202, 151, ${0.06 + pulse * 0.07})`;
  ctx.beginPath();
  ctx.arc(x, y, 7 + pulse * 2, 0, Math.PI * 2);
  ctx.stroke();
 }
 if (state.hover?.spot) {
  const spot = state.hover.spot;
  const anchors = {
   lantern: [300, 372, 54, 80],
   ivo: [840, 558, 48, 34],
   bell: [944, 452, 48, 72],
   ticket: [543, 602, 34, 16],
   note: [604, 652, 25, 14],
   bench: [552, 622, 74, 28],
   crate: [198, 636, 60, 36],
   wick: [181, 628, 24, 18],
   oil: [234, 640, 22, 24],
   hook: [1008, 600, 16, 52],
   slate: [1070, 500, 38, 48],
   dial: [1184, 628, 32, 32],
   window: [1150, 530, 64, 68],
   clapperShelf: [1158, 548, 20, 32],
   stampShelf: [1211, 550, 22, 28],
  };
  const a = anchors[spot];
  if (a) {
   const kind = state.selected ? 'rgba(255, 210, 130, 0.7)' : 'rgba(255, 197, 111, 0.55)';
   ctx.save();
   ctx.strokeStyle = kind;
   ctx.lineWidth = 1.2;
   ctx.setLineDash([4, 4]);
   ctx.beginPath();
   ctx.ellipse(a[0], a[1], a[2], a[3], 0, 0, Math.PI * 2);
   ctx.stroke();
   ctx.setLineDash([]);
   ctx.restore();
  }
 }
 if (state.focus) {
  const spot = state.focus;
  const anchors = {
   lantern: [300, 372, 54, 80, 'LANTERN'],
   ivo: [840, 558, 48, 34, 'IVO'],
   bell: [944, 452, 48, 72, 'FOG BELL'],
   ticket: [543, 602, 34, 16, 'TICKET'],
   note: [604, 652, 25, 14, 'NOTE'],
   bench: [552, 622, 74, 28, 'BENCH'],
   crate: [198, 636, 60, 36, 'OIL CRATE'],
   wick: [181, 628, 24, 18, 'WICK'],
   oil: [234, 640, 22, 24, 'OIL'],
   hook: [1008, 600, 16, 52, 'BOAT HOOK'],
   slate: [1070, 500, 38, 48, 'TIDE SLATE'],
   dial: [1184, 628, 32, 32, 'DIAL'],
   window: [1150, 530, 64, 68, 'BOOTH'],
   clapperShelf: [1158, 548, 20, 32, 'CLAPPER'],
   stampShelf: [1211, 550, 22, 28, 'STAMP'],
  };
  const a = anchors[spot];
  if (a) {
   ctx.save();
   ctx.strokeStyle = 'rgba(255, 218, 150, 0.9)';
   ctx.lineWidth = 1.8;
   ctx.beginPath();
   ctx.ellipse(a[0], a[1], a[2] + 3, a[3] + 3, 0, 0, Math.PI * 2);
   ctx.stroke();
   const text = a[4];
   ctx.font = `700 13px ${UI_FONT}`;
   const width = ctx.measureText(text).width + 20;
   const bx = Math.min(1250 - width, Math.max(20, a[0] - width / 2));
   const by = Math.max(90, a[1] - a[3] - 36);
   ctx.fillStyle = 'rgba(5, 14, 17, 0.92)';
   fillRoundRect(ctx, bx, by, width, 24, 3);
   ctx.strokeStyle = 'rgba(255, 210, 130, 0.55)';
   ctx.lineWidth = 1;
   roundRect(ctx, bx, by, width, 24, 3);
   ctx.stroke();
   ctx.fillStyle = PALETTE.bone;
   ctx.textAlign = 'center';
   ctx.textBaseline = 'middle';
   drawSpacedText(ctx, text, bx + width / 2, by + 12.5, 1.1, 'center');
   ctx.restore();
  }
 }
}
function measureLabel(ctx, text) {
 return ctx.measureText(text).width + text.length * 1.7;
}
/** The title / how-to card. It names the game and every control, and dismisses on click or Enter. */
export function drawTitleScreen(ctx, state) {
 ctx.save();
 ctx.fillStyle = 'rgba(3, 9, 12, 0.68)';
 ctx.fillRect(0, 0, VIEW.w, VIEW.h);
 const vignette = ctx.createRadialGradient(640, 330, 200, 640, 380, 760);
 vignette.addColorStop(0, 'rgba(3, 9, 12, 0)');
 vignette.addColorStop(1, 'rgba(2, 6, 8, 0.7)');
 ctx.fillStyle = vignette;
 ctx.fillRect(0, 0, VIEW.w, VIEW.h);
 ctx.strokeStyle = 'rgba(181, 138, 77, 0.55)';
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(380, 118);
 ctx.lineTo(590, 118);
 ctx.moveTo(690, 118);
 ctx.lineTo(900, 118);
 ctx.stroke();
 ctx.fillStyle = 'rgba(228, 192, 126, 0.85)';
 ctx.beginPath();
 ctx.moveTo(640, 112);
 ctx.lineTo(646, 118);
 ctx.lineTo(640, 124);
 ctx.lineTo(634, 118);
 ctx.closePath();
 ctx.fill();
 ctx.textAlign = 'center';
 ctx.textBaseline = 'alphabetic';
 ctx.fillStyle = 'rgba(2, 6, 8, 0.85)';
 ctx.font = `700 74px ${SERIF}`;
 ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
 ctx.shadowBlur = 22;
 drawSpacedText(ctx, 'THE LAST BELL', 640, 208, 7, 'center');
 drawSpacedText(ctx, 'AT BRINEGLASS', 640, 286, 7, 'center');
 ctx.shadowColor = 'transparent';
 ctx.fillStyle = PALETTE.bone;
 drawSpacedText(ctx, 'THE LAST BELL', 640, 205, 7, 'center');
 drawSpacedText(ctx, 'AT BRINEGLASS', 640, 283, 7, 'center');
 ctx.fillStyle = 'rgba(207, 201, 178, 0.78)';
 ctx.font = `italic 20px ${SERIF}`;
 ctx.fillText('A fogbound point-and-click tale at the edge of the channel', 640, 322);
 const px = 252;
 const py = 350;
 const pw = 776;
 const ph = 214;
 ctx.fillStyle = 'rgba(5, 16, 20, 0.82)';
 fillRoundRect(ctx, px, py, pw, ph, 6);
 ctx.strokeStyle = 'rgba(181, 138, 77, 0.4)';
 ctx.lineWidth = 1;
 roundRect(ctx, px, py, pw, ph, 6);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(232, 220, 190, 0.08)';
 roundRect(ctx, px + 5, py + 5, pw - 10, ph - 10, 4);
 ctx.stroke();
 ctx.textAlign = 'left';
 ctx.fillStyle = 'rgba(255, 196, 112, 0.9)';
 ctx.font = `700 11px ${UI_FONT}`;
 drawSpacedText(ctx, 'MOUSE', px + 40, py + 38, 2, 'left');
 drawSpacedText(ctx, 'KEYBOARD', px + 408, py + 38, 2, 'left');
 ctx.fillStyle = PALETTE.bone;
 ctx.font = `14px ${UI_FONT}`;
 const mouseLines = [
  'Click the boards to walk. Wren starts at once.',
  'Click a person or thing to talk, take or use.',
  'Click an item, then its target, to use it.',
  'Right-click or Esc puts a held item away.',
 ];
 const keyLines = [
  'WASD or arrows walk',
  'Tab / Shift-Tab cycle what answers back',
  'Enter or Space acts, or continues a line',
  '1-5 select an item  ·  Esc cancels',
  'M turns the sound on or off',
 ];
 mouseLines.forEach((line, i) => ctx.fillText(line, px + 40, py + 66 + i * 27));
 keyLines.forEach((line, i) => ctx.fillText(line, px + 408, py + 66 + i * 27));
 ctx.fillStyle = 'rgba(206, 199, 175, 0.55)';
 ctx.font = `italic 12px ${SERIF}`;
 ctx.fillText('Everything here is drawn, written and scored in code. No downloads, no network.', px + 40, py + 194);
 const hovered = pointIn(state.pointer, BEGIN_BUTTON);
 ctx.shadowColor = hovered ? 'rgba(255, 181, 81, 0.3)' : 'transparent';
 ctx.shadowBlur = 24;
 const bg = ctx.createLinearGradient(0, BEGIN_BUTTON.y, 0, BEGIN_BUTTON.y + BEGIN_BUTTON.h);
 bg.addColorStop(0, hovered ? 'rgba(92, 63, 28, 0.95)' : 'rgba(22, 45, 47, 0.95)');
 bg.addColorStop(1, hovered ? 'rgba(58, 39, 18, 0.95)' : 'rgba(8, 22, 26, 0.95)');
 ctx.fillStyle = bg;
 fillRoundRect(ctx, BEGIN_BUTTON.x, BEGIN_BUTTON.y, BEGIN_BUTTON.w, BEGIN_BUTTON.h, 5);
 ctx.shadowColor = 'transparent';
 ctx.strokeStyle = 'rgba(255, 196, 112, 0.7)';
 ctx.lineWidth = 1.2;
 roundRect(ctx, BEGIN_BUTTON.x, BEGIN_BUTTON.y, BEGIN_BUTTON.w, BEGIN_BUTTON.h, 5);
 ctx.stroke();
 ctx.fillStyle = PALETTE.amberHot;
 ctx.font = `700 17px ${UI_FONT}`;
 ctx.textAlign = 'center';
 ctx.textBaseline = 'middle';
 drawSpacedText(ctx, 'BEGIN — ENTER', 640, BEGIN_BUTTON.y + 29, 2.4, 'center');
 ctx.fillStyle = 'rgba(204, 198, 174, 0.5)';
 ctx.font = `italic 13px ${SERIF}`;
 ctx.fillText('No hurry. The fog is not going anywhere.', 640, 700);
 ctx.restore();
 drawSoundButton(ctx, state);
}
/** The ending card: it keeps the cast-off visible above, and puts the last words below. */
export function drawEnding(ctx, state) {
 ctx.save();
 const y = 632;
 const grad = ctx.createLinearGradient(0, y, 0, VIEW.h);
 grad.addColorStop(0, 'rgba(4, 12, 15, 0.94)');
 grad.addColorStop(0.3, 'rgba(6, 18, 22, 0.985)');
 grad.addColorStop(1, 'rgba(3, 9, 12, 1)');
 ctx.fillStyle = grad;
 ctx.fillRect(0, y, VIEW.w, VIEW.h - y);
 ctx.strokeStyle = 'rgba(181, 138, 77, 0.65)';
 ctx.lineWidth = 1.4;
 ctx.beginPath();
 ctx.moveTo(0, y + 0.5);
 ctx.lineTo(VIEW.w, y + 0.5);
 ctx.stroke();
 ctx.strokeStyle = 'rgba(232, 220, 190, 0.06)';
 ctx.beginPath();
 ctx.moveTo(0, y + 5);
 ctx.lineTo(VIEW.w, y + 5);
 ctx.stroke();
 ctx.textAlign = 'center';
 ctx.fillStyle = PALETTE.bone;
 ctx.font = `700 29px ${SERIF}`;
 drawSpacedText(ctx, 'THE LAST BELL AT BRINEGLASS', 640, 668, 3.4, 'center');
 ctx.fillStyle = 'rgba(211, 204, 181, 0.78)';
 ctx.font = `italic 17px ${SERIF}`;
 ctx.fillText('The bell found her. Ivo took the ferry out into the white with his lamp lit behind him,', 640, 696);
 ctx.fillText('and Brineglass Landing kept its light for the next one in from the fog.', 640, 718);
 const hovered = pointIn(state.pointer, REPLAY_BUTTON);
 ctx.fillStyle = hovered ? 'rgba(74, 52, 25, 0.85)' : 'rgba(10, 27, 31, 0.85)';
 fillRoundRect(ctx, REPLAY_BUTTON.x, REPLAY_BUTTON.y, REPLAY_BUTTON.w, REPLAY_BUTTON.h, 4);
 ctx.strokeStyle = hovered ? 'rgba(255, 209, 139, 0.9)' : 'rgba(181, 138, 77, 0.55)';
 ctx.lineWidth = 1;
 roundRect(ctx, REPLAY_BUTTON.x, REPLAY_BUTTON.y, REPLAY_BUTTON.w, REPLAY_BUTTON.h, 4);
 ctx.stroke();
 ctx.fillStyle = PALETTE.amberHot;
 ctx.font = `700 12px ${UI_FONT}`;
 ctx.textBaseline = 'middle';
 drawSpacedText(ctx, 'PLAY AGAIN — ENTER', 640, REPLAY_BUTTON.y + 19, 1.8, 'center');
 ctx.restore();
 drawSoundButton(ctx, state);
}
