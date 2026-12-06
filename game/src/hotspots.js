// Every hotspot's hit shape, tooltip, story action and refusal.
import { ANCHORS, DIAL_MARKS, STANDS } from './scene.js';
import { addItem, hasItem, itemShort, markDone, removeItem } from './state.js';
import { itemRefusal, noteLines, refuse, ringBellScript, slateLines, speakWren, talkToIvo } from './dialogue.js';
import { requestWalk, sendMiraIn } from './walk.js';
import { sound } from './audio.js';
const USE_WITH = {
 lantern: 'the lantern',
 ivo: 'Ivo',
 bell: 'the fog bell',
 ticket: "Mira's ticket",
 note: 'the note',
 bench: 'the bench',
 crate: 'the oil crate',
 wick: 'the new wick',
 oil: 'the oil can',
 hook: 'the boat hook',
 slate: 'the tide slate',
 dial: 'the brass dial',
 window: 'the booth window',
 clapperShelf: 'the clapper',
 stampShelf: 'the station stamp',
};
/** One sharp line for the wrong item, then control comes straight back. */
function wrongItem(state, itemId, id) {
 return itemRefusal(state, itemId, id === 'ivo' ? 'ivo' : USE_WITH[id] ?? id);
}
function lookAtLantern(state) {
 const f = state.flags;
 if (f.lanternLit) {
  return speakWren(state, ['The flame stands straight. The fog leans away from it.']);
 }
 return speakWren(state, ['The end-post lantern is cold and dark. The wick is burnt to a thread, and the reservoir is dry.']);
}
function setWickInLantern(state) {
 const f = state.flags;
 if (f.lanternLit) {
  refuse(state, 'It is already burning. Let it work.');
  return false;
 }
 if (f.wickInLamp) {
  refuse(state, 'The burner already has its wick.');
  return false;
 }
 if (!hasItem(state, 'wick')) {
  refuse(state, 'The burner is empty. A new wick is in the oil crate.');
  return false;
 }
 removeItem(state, 'wick');
 f.wickInLamp = true;
 markDone(state, 'wick');
 sound.wick();
 speakWren(state, [
  'You thread the new wick through the burner. It wants oil before it wants a match.',
  'The oil can is in the open crate, if the rain has not claimed it.',
 ]);
 return true;
}
function pourOilInLantern(state) {
 const f = state.flags;
 if (f.lanternLit) {
  refuse(state, 'It is already burning. Let it work.');
  return false;
 }
 if (!f.wickInLamp) {
  refuse(state, 'Oil on a dry burner only makes a mess. It wants a wick first.');
  return false;
 }
 if (f.oilInLamp) {
  refuse(state, 'The reservoir is already full.');
  return false;
 }
 if (!hasItem(state, 'oil')) {
  refuse(state, 'The reservoir is dry. The oil can is in the crate.');
  return false;
 }
 removeItem(state, 'oil');
 f.oilInLamp = true;
 f.lanternLit = true;
 markDone(state, 'lantern');
 sound.lamp();
 speakWren(state, [
  'You tip the oil in and strike the flint. The flame catches.',
  'Amber light spills down the post and out across the wet boards. The channel has an edge again.',
 ]);
 return true;
}
function pryOilCrate(state) {
 const f = state.flags;
 if (f.crateOpen) {
  refuse(state, 'The lid is already off, and the hook is back on its nail.');
  return false;
 }
 if (!hasItem(state, 'hook')) {
  refuse(state, "The lid is stuck fast. It wants something with a hook.");
  return false;
 }
 removeItem(state, 'hook');
 f.crateOpen = true;
 markDone(state, 'crate');
 sound.creak();
 speakWren(state, [
  'The boat hook talks the lid open with a wet crack. You hang the hook back on its nail.',
  'New wicks, and a squat can of oil. The end-post has been waiting for both.',
 ]);
 return true;
}
function installClapper(state) {
 const f = state.flags;
 if (f.clapperInBell) {
  refuse(state, 'The bell already has its tongue.');
  return false;
 }
 if (!hasItem(state, 'clapper')) {
  refuse(state, "The bell has no tongue. There is one in the booth, if the latch yields.");
  return false;
 }
 removeItem(state, 'clapper');
 f.clapperInBell = true;
 markDone(state, 'clapperInBell');
 sound.clank();
 speakWren(state, [
  "The clapper settles into the bell's throat, and the whole frame takes its weight.",
  'One pull of the rope would wake every gull in the county. Ring it when you are ready.',
 ]);
 return true;
}
/** The last action of the night. The cast-off follows the closing line. */
function beginCastOff(state) {
 state.flags.castOff = true;
 state.screen = 'ending';
 state.endingT = 0;
 state.selected = null;
 sound.ending();
}
function ringFogBell(state) {
 const f = state.flags;
 if (f.bellRung) {
  speakWren(state, ['The bell is still working the fog. Give it a moment.']);
  return false;
 }
 if (!f.clapperInBell) {
  if (hasItem(state, 'clapper')) return installClapper(state);
  refuse(state, 'A bell with no tongue is only a bowl of cold iron.');
  return false;
 }
 f.bellRung = true;
 markDone(state, 'bell');
 sound.bell();
 sendMiraIn(state);
 ringBellScript(state, () => beginCastOff(state));
 return true;
}
function turnDial(state) {
 const f = state.flags;
 if (f.boothOpen) {
  refuse(state, 'The latch has already answered. The dial has done its night\'s work.');
  return false;
 }
 f.dialMark = ((f.dialMark ?? 0) + 1) % DIAL_MARKS.length;
 sound.tick();
 if (f.dialMark === 2) {
  f.boothOpen = true;
  markDone(state, 'booth');
  sound.latch();
  speakWren(state, [
   'The brass pointer finds the gull. Something drops inside the wall.',
   'The booth window swings open on its hinge. Dry air, old ink, and the bell\'s missing tongue.',
  ]);
  return true;
 }
 return false;
}
const HOTSPOTS = [
 {
  id: 'ticket',
  label: 'TICKET',
  tipName: "Mira's ticket",
  anchor: ANCHORS.ticket,
  stand: STANDS.ticket,
  hits: [[506, 584, 70, 38]],
  active: (s) => !s.flags.ticketFound,
  hover: () => 'Pick up Mira\'s ticket',
  activate: (s) => {
   s.flags.ticketFound = true;
   addItem(s, 'ticket');
   markDone(s, 'ticket');
   sound.pick();
   speakWren(s, [
    s.flags.talkedToIvo
     ? "Mira's ticket. Her mark is on the stub, and the ink is still dry."
     : 'A scarlet ticket, unstamped. Someone left in a hurry.',
   ]);
  },
  use: (s, item) => wrongItem(s, item, 'ticket'),
 },
 {
  id: 'note',
  label: 'NOTE',
  tipName: 'the note',
  anchor: ANCHORS.note,
  stand: STANDS.note,
  hits: [[584, 638, 46, 30]],
  active: () => true,
  hover: (s) => (s.flags.noteRead ? 'Read the note again' : 'Read the note under the bench'),
  activate: (s) => {
   sound.paper();
   noteLines(s);
  },
  use: (s, item) => wrongItem(s, item, 'note'),
 },
 {
  id: 'wick',
  label: 'WICK',
  tipName: 'the new wick',
  anchor: ANCHORS.wick,
  stand: STANDS.wick,
  hits: [[158, 604, 50, 46]],
  active: (s) => s.flags.crateOpen && !s.flags.wickTaken,
  hover: () => 'Take a new wick',
  activate: (s) => {
   s.flags.wickTaken = true;
   addItem(s, 'wick');
   markDone(s, 'wick');
   sound.pick();
   speakWren(s, ['A new wick, dry as a sermon. The end-post burner is empty.']);
  },
  use: (s, item) => wrongItem(s, item, 'wick'),
 },
 {
  id: 'oil',
  label: 'OIL',
  tipName: 'the oil can',
  anchor: ANCHORS.oil,
  stand: STANDS.oil,
  hits: [[212, 612, 50, 56]],
  active: (s) => s.flags.crateOpen && !s.flags.oilTaken,
  hover: () => 'Take the oil can',
  activate: (s) => {
   s.flags.oilTaken = true;
   addItem(s, 'oil');
   markDone(s, 'oil');
   sound.pick();
   speakWren(s, ['A squat can of lamp oil. It sloshes like it has been waiting.']);
  },
  use: (s, item) => wrongItem(s, item, 'oil'),
 },
 {
  id: 'clapperShelf',
  label: 'CLAPPER',
  tipName: 'the clapper',
  anchor: ANCHORS.clapperShelf,
  stand: STANDS.clapperShelf,
  hits: [[1138, 512, 44, 70]],
  active: (s) => s.flags.boothOpen && !s.flags.clapperTaken,
  hover: () => 'Take the clapper',
  activate: (s) => {
   s.flags.clapperTaken = true;
   addItem(s, 'clapper');
   markDone(s, 'clapper');
   sound.pick();
   speakWren(s, ["The clapper, dry as a bone. It's heavier than it looks."]);
  },
  use: (s, item) => wrongItem(s, item, 'clapperShelf'),
 },
 {
  id: 'stampShelf',
  label: 'STAMP',
  tipName: 'the station stamp',
  anchor: ANCHORS.stampShelf,
  stand: STANDS.stampShelf,
  hits: [[1192, 518, 46, 64]],
  active: (s) => s.flags.boothOpen && !s.flags.stampTaken,
  hover: () => 'Take the station stamp',
  activate: (s) => {
   s.flags.stampTaken = true;
   addItem(s, 'stamp');
   markDone(s, 'stamp');
   sound.pick();
   speakWren(s, ['The station stamp. The ink pad is older than the booth and still damp at the heart.']);
  },
  use: (s, item) => wrongItem(s, item, 'stampShelf'),
 },
 {
  id: 'slate',
  label: 'TIDE SLATE',
  tipName: 'the tide slate',
  anchor: ANCHORS.slate,
  stand: STANDS.slate,
  hits: [[1034, 452, 82, 100]],
  active: () => true,
  hover: () => 'Read the tide slate',
  activate: (s) => {
   sound.paper();
   slateLines(s);
  },
  use: (s, item) => wrongItem(s, item, 'slate'),
 },
 {
  id: 'dial',
  label: 'DIAL',
  tipName: 'the brass dial',
  anchor: ANCHORS.dial,
  stand: STANDS.dial,
  hits: [[1148, 590, 74, 74]],
  active: (s) => !s.flags.boothOpen,
  hover: (s) => `Turn the brass dial (now: ${DIAL_MARKS[s.flags.dialMark ?? 0]})`,
  activate: (s) => {
   turnDial(s);
  },
  use: (s, item) => wrongItem(s, item, 'dial'),
 },
 {
  id: 'window',
  label: 'BOOTH',
  tipName: 'the booth window',
  anchor: ANCHORS.booth,
  stand: STANDS.booth,
  hits: [[1120, 452, 140, 164]],
  active: () => true,
  hover: (s) => (s.flags.boothOpen ? 'Look inside the booth' : 'The booth window is latched'),
  activate: (s) => {
   if (!s.flags.boothOpen) {
    speakWren(s, [
     'The window is latched fast. A tide slate hangs beside it, and a brass dial sits under the sill.',
     "The slate keeps tonight's mark. The dial is the only thing that will answer it.",
    ]);
   } else if (s.flags.clapperTaken && s.flags.stampTaken) {
    speakWren(s, ['The booth smells of dry rope and old ink. Nothing else in there wants carrying.']);
   } else {
    speakWren(s, ['The window stands open. The shelf is within reach.']);
   }
  },
  use: (s, item) => wrongItem(s, item, 'window'),
 },
 {
  id: 'hook',
  label: 'BOAT HOOK',
  tipName: 'the boat hook',
  anchor: ANCHORS.hook,
  stand: STANDS.hook,
  hits: [[996, 544, 34, 112]],
  active: (s) => !hasItem(s, 'hook') && !s.flags.crateOpen,
  hover: () => 'Take the boat hook',
  activate: (s) => {
   addItem(s, 'hook');
   markDone(s, 'hook');
   sound.pick();
   speakWren(s, ['A boat hook, worn smooth. It would prize a stubborn lid.']);
  },
  use: (s, item) => wrongItem(s, item, 'hook'),
 },
 {
  id: 'crate',
  label: 'OIL CRATE',
  tipName: 'the oil crate',
  anchor: ANCHORS.crate,
  stand: STANDS.crate,
  hits: [[136, 586, 142, 100]],
  active: () => true,
  hover: (s) => {
   if (s.flags.crateOpen) {
    if (!s.flags.wickTaken) return 'Take a new wick';
    if (!s.flags.oilTaken) return 'Take the oil can';
    return 'The oil crate is empty';
   }
   return hasItem(s, 'hook') ? 'Pry open the oil crate' : 'The oil crate lid is stuck';
  },
  activate: (s) => {
   if (s.flags.crateOpen) {
    if (!s.flags.wickTaken || !s.flags.oilTaken) {
     speakWren(s, ['The crate is open. What is left in it will not lift itself.']);
    } else {
     speakWren(s, ['The oil crate is empty now, and smells of a winter of lamps.']);
    }
    return;
   }
   if (hasItem(s, 'hook')) pryOilCrate(s);
   else speakWren(s, ["The lid is stuck fast. It wants something with a hook."]);
  },
  use: (s, item) => {
   if (item === 'hook') return pryOilCrate(s);
   return wrongItem(s, item, 'crate');
  },
 },
 {
  id: 'bench',
  label: 'BENCH',
  tipName: 'the bench',
  anchor: ANCHORS.bench,
  stand: STANDS.bench,
  hits: [[462, 586, 176, 82]],
  active: () => true,
  hover: (s) => (s.flags.ticketFound ? 'Look at Mira\'s bench' : 'A scarlet ticket on the bench'),
  activate: (s) => {
   if (!s.flags.ticketFound) speakWren(s, ["Mira's bench, and a scarlet ticket on it. The landing is not about to keep it safe."]);
   else speakWren(s, ["Mira's bench. The wood is worn smooth where she waits, and the rain has made a seat of it."]);
  },
  use: (s, item) => wrongItem(s, item, 'bench'),
 },
 {
  id: 'lantern',
  label: 'LANTERN',
  tipName: 'the lantern',
  anchor: ANCHORS.lantern,
  stand: STANDS.lantern,
  hits: [[246, 316, 108, 106], [276, 416, 50, 254]],
  active: () => true,
  hover: (s) => {
   const f = s.flags;
   if (f.lanternLit) return 'The lantern burns steady';
   if (!f.wickInLamp && hasItem(s, 'wick')) return 'Set the wick in the lantern';
   if (f.wickInLamp && !f.oilInLamp && hasItem(s, 'oil')) return 'Pour oil into the lantern';
   if (f.wickInLamp) return 'The lantern wants oil';
   return 'The lantern is cold and dark';
  },
  activate: (s) => {
   const f = s.flags;
   if (f.lanternLit) return lookAtLantern(s);
   if (!f.wickInLamp && hasItem(s, 'wick')) return setWickInLantern(s);
   if (f.wickInLamp && hasItem(s, 'oil')) return pourOilInLantern(s);
   if (!f.wickInLamp) {
    return speakWren(s, ['The burner is empty. A fresh wick is in the oil crate by the boards.']);
   }
   return speakWren(s, ['The wick is set and waiting. The reservoir is dry; the oil is in the crate.']);
  },
  use: (s, item) => {
   if (item === 'wick') return setWickInLantern(s);
   if (item === 'oil') return pourOilInLantern(s);
   return wrongItem(s, item, 'lantern');
  },
 },
 {
  id: 'ivo',
  label: 'IVO',
  tipName: 'Ivo',
  anchor: ANCHORS.ivo,
  stand: STANDS.ivo,
  hits: [[756, 464, 146, 212]],
  active: () => true,
  hover: () => 'Talk to Ivo',
  activate: (s) => {
   sound.talk();
   talkToIvo(s);
  },
  use: (s, item) => wrongItem(s, item, 'ivo'),
 },
 {
  id: 'bell',
  label: 'FOG BELL',
  tipName: 'the fog bell',
  anchor: ANCHORS.bell,
  stand: STANDS.bell,
  hits: [[888, 346, 116, 218]],
  active: () => true,
  hover: (s) => {
   const f = s.flags;
   if (f.clapperInBell) return f.bellRung ? 'The bell is still ringing' : 'Ring the fog bell';
   if (hasItem(s, 'clapper')) return 'Hang the clapper in the fog bell';
   return 'The fog bell has no tongue';
  },
  activate: (s) => ringFogBell(s),
  use: (s, item) => {
   if (item === 'clapper') return installClapper(s);
   return wrongItem(s, item, 'bell');
  },
 },
];
export function allHotspots() {
 return HOTSPOTS;
}
export function getSpot(id) {
 return HOTSPOTS.find((spot) => spot.id === id) ?? null;
}
export function activeHotspots(state) {
 return HOTSPOTS.filter((spot) => spot.active(state));
}
function hitRect(spot, x, y) {
 for (const [rx, ry, rw, rh] of spot.hits) {
  if (x >= rx && x <= rx + rw && y >= ry && y <= ry + rh) return true;
 }
 return false;
}
/** The topmost active hotspot under a logical point, or null for the boards. */
export function hotspotAt(state, x, y) {
 for (const spot of HOTSPOTS) {
  if (!spot.active(state)) continue;
  if (hitRect(spot, x, y)) return spot;
 }
 return null;
}
/** What the cursor says about a hotspot, including a held item's verb. */
export function hoverText(state, spot) {
 if (!spot) return null;
 if (state.selected) return `Use ${itemShort(state, state.selected)} with ${spot.tipName}`;
 return spot.hover(state);
}
/** Sends Wren over if she is not already close, then runs the action on arrival. */
export function activateSpot(state, spot) {
 if (!spot) return;
 const dx = spot.stand.x - state.wren.x;
 const dy = spot.stand.y - state.wren.y;
 if (Math.hypot(dx, dy) <= 70) {
  if (Math.abs(dx) > 12) state.wren.facing = dx > 0 ? 1 : -1;
  spot.activate(state);
  return;
 }
 requestWalk(state, spot.stand.x, spot.stand.y, () => {
  spot.activate(state);
 });
}
/** Held item clicked on a hotspot: walk there, then use it, with the held state cleared. */
export function useItemOnSpot(state, itemId, spot) {
 if (!spot) return;
 const run = () => {
  state.selected = null;
  spot.use(state, itemId);
 };
 const dx = spot.stand.x - state.wren.x;
 const dy = spot.stand.y - state.wren.y;
 if (Math.hypot(dx, dy) <= 70) {
  run();
  return;
 }
 requestWalk(state, spot.stand.x, spot.stand.y, run);
}
/** Tab cycles the active hotspots, left to right as they sit on the landing. */
export function cycleFocus(state, direction = 1) {
 const list = activeHotspots(state);
 if (list.length === 0) return null;
 const current = list.findIndex((spot) => spot.id === state.focus);
 let next;
 if (current === -1) next = direction > 0 ? 0 : list.length - 1;
 else next = (current + direction + list.length) % list.length;
 state.focus = list[next].id;
 return list[next];
}
export function clearFocus(state) {
 state.focus = null;
}
