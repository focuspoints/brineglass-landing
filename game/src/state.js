// Story flags, items carried, and the milestone Ivo has not yet noticed.
/** Every story fact, all false at first light. */
export function freshFlags() {
 return {
  introDone: false,
  talkedToIvo: false,
  ticketFound: false,
  noteRead: false,
  crateOpen: false,
  wickTaken: false,
  oilTaken: false,
  wickInLamp: false,
  oilInLamp: false,
  lanternLit: false,
  slateRead: false,
  boothOpen: false,
  clapperTaken: false,
  stampTaken: false,
  ticketStamped: false,
  clapperInBell: false,
  bellRung: false,
  miraPresent: false,
  castOff: false,
 };
}
export function createState() {
 return {
  screen: 'title',
  flags: freshFlags(),
  inventory: [],
  selected: null,
  dialogue: null,
  wren: { x: 705, y: 668, facing: -1, walking: false, phase: 0, target: null, onArrive: null },
  mira: null,
  focus: null,
  hover: null,
  pointer: { x: 640, y: 430, inside: false },
  time: 0,
  endingT: 0,
  talkCount: 0,
  lastDone: null,
  ivoSeen: null,
  muted: false,
  shot: null,
  frozen: false,
 };
}
/** The items Wren can carry, in the order they are first met. */
export const ITEMS = {
 ticket: { short: 'TICKET', name: "Mira's ticket", noun: 'ticket' },
 wick: { short: 'WICK', name: 'new lamp wick', noun: 'wick' },
 oil: { short: 'OIL', name: 'oil can', noun: 'oil can' },
 hook: { short: 'HOOK', name: 'boat hook', noun: 'boat hook' },
 clapper: { short: 'CLAPPER', name: "the bell's clapper", noun: 'clapper' },
 stamp: { short: 'STAMP', name: 'station stamp', noun: 'stamp' },
};
export function hasItem(state, id) {
 return state.inventory.includes(id);
}
export function addItem(state, id) {
 if (!ITEMS[id]) throw new Error(`unknown item: ${id}`);
 if (!state.inventory.includes(id)) state.inventory.push(id);
}
export function removeItem(state, id) {
 const at = state.inventory.indexOf(id);
 if (at !== -1) state.inventory.splice(at, 1);
 if (state.selected === id) state.selected = null;
}
/** The label under an item's icon, which changes when Mira's ticket is stamped. */
export function itemShort(state, id) {
 if (id === 'ticket') return state.flags.ticketStamped ? 'TICKET' : 'TICKET';
 return ITEMS[id]?.short ?? id.toUpperCase();
}
export function itemName(state, id) {
 if (id === 'ticket' && state.flags.ticketStamped) return "Mira's stamped ticket";
 return ITEMS[id]?.name ?? id;
}
/** Records the most recent useful thing Wren did; Ivo notices it the next time they talk. */
export function markDone(state, milestone) {
 state.lastDone = milestone;
}
