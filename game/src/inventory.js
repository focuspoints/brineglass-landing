// The item strip's geometry, selection, and item-on-item use.
import { addItem, hasItem, itemName, removeItem } from './state.js';
import { refuse, speakWren, stampTicketLines } from './dialogue.js';
export const INV_LAYOUT = {
 startX: 166,
 top: 706,
 slotW: 142,
 slotH: 82,
 gap: 10,
 count: 5,
 labelX: 36,
 hintRight: 1242,
};
export function slotRect(index) {
 return {
  x: INV_LAYOUT.startX + index * (INV_LAYOUT.slotW + INV_LAYOUT.gap),
  y: INV_LAYOUT.top,
  w: INV_LAYOUT.slotW,
  h: INV_LAYOUT.slotH,
 };
}
export function slotAt(x, y) {
 for (let i = 0; i < INV_LAYOUT.count; i += 1) {
  const r = slotRect(i);
  if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
 }
 return -1;
}
export function itemAtSlot(state, index) {
 return state.inventory[index] ?? null;
}
export function selectItem(state, id) {
 state.selected = id;
}
export function clearSelection(state) {
 state.selected = null;
}
export function toggleItemSelection(state, id) {
 state.selected = state.selected === id ? null : id;
}
/** Clicking one carried item while another is held: only the stamp and the ticket make sense. */
export function combineItems(state, heldId, targetId) {
 if (heldId === targetId) {
  state.selected = null;
  return false;
 }
 const pair = new Set([heldId, targetId]);
 if (pair.has('stamp') && pair.has('ticket')) {
  state.selected = null;
  return stampTicketLines(state);
 }
 if (pair.has('wick') && pair.has('oil')) {
  state.selected = null;
  refuse(state, 'A dry wick and a can of oil. They want a lamp between them.');
  return false;
 }
 if (pair.has('ticket') && pair.has('hook')) {
  state.selected = null;
  refuse(state, 'The hook would only tear the ticket, and Mira still needs the crossing.');
  return false;
 }
 if (pair.has('stamp') && pair.has('clapper')) {
  state.selected = null;
  refuse(state, 'Ink on the clapper would only make the bell sound official.');
  return false;
 }
 state.selected = null;
 refuse(state, `The ${itemName(state, heldId)} and the ${itemName(state, targetId)} have nothing to say to each other.`);
 return false;
}
/** Picking up a thing Wren has earned, with the one line that tells her what it is for. */
export function collect(state, id, lines) {
 addItem(state, id);
 if (lines && lines.length > 0) speakWren(state, lines);
}
export function giveBack(state, id) {
 removeItem(state, id);
}
export function carrying(state, id) {
 return hasItem(state, id);
}
