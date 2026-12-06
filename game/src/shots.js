// Deterministic ?shot=cover|talk|lantern|ending staging for the screenshots.
import { CAST } from './scene.js';
const DIALOGUE = (who, texts) => ({
 lines: texts.map((text) => ({ who, text })),
 index: 0,
 onClose: null,
});
const ALL_DONE = {
 introDone: true,
 talkedToIvo: true,
 ticketFound: true,
 noteRead: true,
 crateOpen: true,
 wickTaken: true,
 oilTaken: true,
 wickInLamp: true,
 oilInLamp: true,
 lanternLit: true,
 slateRead: true,
 boothOpen: true,
 clapperTaken: true,
 stampTaken: true,
 ticketStamped: true,
 clapperInBell: true,
 bellRung: false,
 miraPresent: false,
 castOff: false,
};
function resetForShot(state) {
 state.screen = 'play';
 state.frozen = true;
 state.selected = null;
 state.focus = null;
 state.talkCount = 3;
 state.lastDone = null;
 state.ivoSeen = null;
 state.mira = null;
 state.endingT = 0;
 state.wren = {
  x: CAST.wren.x,
  y: CAST.wren.y,
  facing: -1,
  walking: false,
  phase: 1.2,
  target: null,
  onArrive: null,
 };
 state.inventory = [];
}
/** Applies ?shot=cover|talk|lantern|ending. Returns the shot name, or null for ordinary play. */
export function readShot() {
 const params = new URLSearchParams(window.location.search);
 const name = params.get('shot');
 return name === 'cover' || name === 'talk' || name === 'lantern' || name === 'ending' ? name : null;
}
export function applyShot(state, name) {
 resetForShot(state);
 state.shot = name;
 state.pointer = { x: 640, y: 430, inside: true };
 if (name === 'cover') {
  state.flags = {
   ...state.flags,
   ...ALL_DONE,
   introDone: true,
   talkedToIvo: true,
   ticketFound: true,
   noteRead: true,
   crateOpen: true,
   wickTaken: true,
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
  state.inventory = ['ticket', 'wick'];
  state.wren.x = 705;
  state.wren.y = 668;
  state.wren.facing = -1;
  state.time = 7.4;
  state.dialogue = DIALOGUE('IVO', [
   "That's Mira's hand. She'll come if the bell sounds.",
   "Now the ticket wants the stamp. The booth keeps it, but the booth keeps its latch, too.",
  ]);
  state.pointer = { x: 285, y: 455, inside: true };
  state.lastDone = 'ticket';
  state.ivoSeen = 'ticket';
 } else if (name === 'talk') {
  state.flags = { ...state.flags, ...ALL_DONE };
  state.inventory = ['ticket', 'stamp'];
  state.wren.x = 770;
  state.wren.y = 668;
  state.wren.facing = 1;
  state.time = 8.2;
  state.dialogue = DIALOGUE('IVO', [
   'Stamped. The inspector can read it and row home with his opinions.',
   "Lit, stamped, and the tongue's back in the bell. One thing left, and it's the loud one.",
  ]);
  state.pointer = { x: 800, y: 520, inside: true };
  state.lastDone = 'ticketStamped';
  state.ivoSeen = 'ticketStamped';
 } else if (name === 'lantern') {
  state.flags = { ...state.flags, ...ALL_DONE };
  state.inventory = ['ticket', 'stamp'];
  state.wren.x = 392;
  state.wren.y = 664;
  state.wren.facing = -1;
  state.time = 6.6;
  state.dialogue = DIALOGUE('WREN', [
   'The wick takes. You tip in the oil, and the flame climbs the glass.',
   'Amber light spills down the post and out across the wet boards.',
  ]);
  state.pointer = { x: 316, y: 400, inside: true };
  state.lastDone = 'lantern';
  state.ivoSeen = 'lantern';
 } else if (name === 'ending') {
  state.flags = {
   ...state.flags,
   ...ALL_DONE,
   bellRung: true,
   miraPresent: true,
   castOff: true,
  };
  state.inventory = ['ticket', 'stamp'];
  state.dialogue = null;
  state.screen = 'ending';
  state.wren.x = 858;
  state.wren.y = 668;
  state.mira = { x: 952, y: 668, targetX: 952, walking: false, facing: -1, phase: 1.6 };
  state.endingT = 4.6;
  state.time = 9.1;
  state.pointer = { x: 640, y: 758, inside: false };
 }
 return name;
}
