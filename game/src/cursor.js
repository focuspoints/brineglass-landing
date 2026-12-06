// The cursor and its short sentence about what will answer back.
import { GROUND, isOnBoards } from './scene.js';
import { hotspotAt, hoverText } from './hotspots.js';
import { itemAtSlot, slotAt } from './inventory.js';
import { itemName, itemShort } from './state.js';
import { SOUND_BUTTON, dialoguePanelRect } from './ui.js';
const COLORS = {
 walk: '#78c9c1',
 talk: '#ffb451',
 use: '#ffd78d',
 pick: '#e5b768',
 look: '#b9cec5',
 ui: '#e8ddc4',
 continue: '#ffd78d',
};
function over(x, y, r) {
 return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
function kindForSpot(spot, text) {
 if (!spot) return 'look';
 if (spot.id === 'ivo') return 'talk';
 if (spot.id === 'ticket' || spot.id === 'wick' || spot.id === 'oil' || spot.id === 'clapperShelf' || spot.id === 'stampShelf' || spot.id === 'hook') return 'pick';
 if (/ring|hang|set|pour|pry|turn/i.test(text ?? '')) return 'use';
 return 'use';
}
/**
 * The current meaning of a pointer position. Re-run whenever the world changes, because the same
 * click turns into "Ring the fog bell" the moment the clapper is in it.
 */
export function computeHover(state) {
 if (!state.pointer.inside) return null;
 const { x, y } = state.pointer;
 if (state.screen === 'title') {
  if (over(x, y, SOUND_BUTTON)) return { kind: 'mute', text: state.muted ? 'Sound on (M)' : 'Sound off (M)' };
  return { kind: 'begin', text: 'Begin - click or press Enter' };
 }
 if (state.screen === 'ending') {
  if (over(x, y, SOUND_BUTTON)) return { kind: 'mute', text: state.muted ? 'Sound on (M)' : 'Sound off (M)' };
  return { kind: 'replay', text: 'Play again - click or press Enter' };
 }
 if (over(x, y, SOUND_BUTTON)) {
  return { kind: 'mute', text: state.muted ? 'Sound on (M)' : 'Sound off (M)' };
 }
 if (state.dialogue) {
  const panel = dialoguePanelRect(state);
  if (over(x, y, panel)) return { kind: 'continue', text: 'Continue - click or press Space' };
 }
 const slot = slotAt(x, y);
 if (slot !== -1) {
  const id = itemAtSlot(state, slot);
  if (!id) return null;
  if (state.selected && state.selected !== id) {
   return { kind: 'use', text: `Use ${itemShort(state, state.selected)} with ${itemShort(state, id)}` };
  }
  if (state.selected === id) {
   return { kind: 'ui', text: `Put the ${itemName(state, id)} away` };
  }
  return { kind: 'ui', text: `Take the ${itemName(state, id)}` };
 }
 const spot = hotspotAt(state, x, y);
 if (spot) {
  const text = hoverText(state, spot);
  const kind = state.selected ? 'use' : kindForSpot(spot, text);
  return { kind, text, spot: spot.id };
 }
 if (state.dialogue) {
  return { kind: 'continue', text: 'Continue - click or press Space' };
 }
 if (isOnBoards(x, y) || (y > GROUND.minY - 30 && y < 694 && x > GROUND.minX && x < GROUND.maxX)) {
  return { kind: 'walk', text: 'Walk' };
 }
 return null;
}
/** Recomputes and stores the hover after any pointer move or world change. */
export function refreshHover(state) {
 state.hover = computeHover(state);
 return state.hover;
}
function cursorColor(hover) {
 if (!hover) return COLORS.walk;
 return COLORS[hover.kind] ?? COLORS.ui;
}
function drawTooltip(ctx, state, hover) {
 if (!hover || !hover.text) return;
 const padX = 10;
 const padY = 7;
 ctx.save();
 ctx.font = '600 16px "Segoe UI", system-ui, -apple-system, sans-serif';
 const text = hover.text;
 const width = Math.ceil(ctx.measureText(text).width) + padX * 2;
 const height = 30;
 let x = state.pointer.x + 20;
 let y = state.pointer.y - 38;
 if (x + width > 1268) x = state.pointer.x - width - 18;
 if (x < 12) x = 12;
 if (y < 12) y = state.pointer.y + 24;
 if (y + height > 786) y = 786 - height;
 ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
 ctx.shadowBlur = 12;
 ctx.shadowOffsetY = 3;
 ctx.fillStyle = 'rgba(5, 13, 16, 0.94)';
 ctx.beginPath();
 ctx.roundRect(x, y, width, height, 5);
 ctx.fill();
 ctx.shadowColor = 'transparent';
 ctx.strokeStyle = hover.kind === 'walk' ? 'rgba(120, 201, 193, 0.5)' : 'rgba(255, 197, 111, 0.55)';
 ctx.lineWidth = 1;
 ctx.stroke();
 ctx.fillStyle = '#f0e6d0';
 ctx.textAlign = 'left';
 ctx.textBaseline = 'middle';
 ctx.fillText(text, x + padX, y + height / 2 + 0.5);
 ctx.restore();
}
/** The custom pointer, with a different little mark for each kind of answer. */
export function drawCursor(ctx, state) {
 if (!state.pointer.inside) return;
 if (state.screen === 'title' || state.screen === 'ending') {
 }
 const hover = state.hover;
 const color = cursorColor(hover);
 const { x, y } = state.pointer;
 ctx.save();
 ctx.translate(x, y);
 ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
 ctx.shadowBlur = 6;
 ctx.strokeStyle = color;
 ctx.lineWidth = 1.8;
 ctx.beginPath();
 ctx.arc(0, 0, 9, 0, Math.PI * 2);
 ctx.stroke();
 ctx.shadowBlur = 0;
 ctx.globalAlpha = 0.32;
 ctx.fillStyle = color;
 ctx.beginPath();
 ctx.arc(0, 0, 8, 0, Math.PI * 2);
 ctx.fill();
 ctx.globalAlpha = 1;
 ctx.fillStyle = color;
 switch (hover?.kind) {
  case 'walk':
   ctx.beginPath();
   ctx.arc(0, 0, 2.4, 0, Math.PI * 2);
   ctx.fill();
   break;
  case 'talk':
   ctx.beginPath();
   ctx.arc(0, -1, 3, 0, Math.PI * 2);
   ctx.fill();
   ctx.beginPath();
   ctx.moveTo(-1, 3);
   ctx.lineTo(4, 8);
   ctx.lineTo(3, 3);
   ctx.closePath();
   ctx.fill();
   break;
  case 'pick':
   ctx.strokeStyle = color;
   ctx.lineWidth = 2;
   ctx.beginPath();
   ctx.moveTo(-4, 3);
   ctx.lineTo(-4, -3);
   ctx.lineTo(4, -3);
   ctx.lineTo(4, 3);
   ctx.stroke();
   break;
  case 'use':
   ctx.strokeStyle = color;
   ctx.lineWidth = 2;
   ctx.beginPath();
   ctx.moveTo(-4, 0);
   ctx.lineTo(4, 0);
   ctx.moveTo(0, -4);
   ctx.lineTo(0, 4);
   ctx.stroke();
   break;
  case 'continue':
   ctx.strokeStyle = color;
   ctx.lineWidth = 2;
   ctx.beginPath();
   ctx.moveTo(-2, -4);
   ctx.lineTo(3, 0);
   ctx.lineTo(-2, 4);
   ctx.stroke();
   break;
  default:
   ctx.beginPath();
   ctx.arc(0, 0, 2, 0, Math.PI * 2);
   ctx.fill();
 }
 if (state.selected) {
  ctx.strokeStyle = 'rgba(255, 215, 141, 0.6)';
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.arc(0, 0, 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
 }
 ctx.restore();
 drawTooltip(ctx, state, hover);
}
