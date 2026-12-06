// The writing and Ivo's memory: intro, branches, note, slate, ending and refusals.
import { DIAL_MARKS } from './scene.js';
import { itemName, markDone } from './state.js';
/** Opens a one-speaker dialogue. Returns the line count so callers can stage a particular line. */
export function say(state, who, texts, onClose = null) {
 const lines = texts.map((text) => ({ who, text }));
 state.dialogue = { lines, index: 0, onClose };
 return lines.length;
}
/** Opens a dialogue whose lines may change speaker, as the ending does. */
export function sayScript(state, lines, onClose = null) {
 state.dialogue = { lines: lines.map((line) => ({ ...line })), index: 0, onClose };
 return lines.length;
}
export function currentLine(state) {
 const d = state.dialogue;
 if (!d) return null;
 return d.lines[d.index] ?? null;
}
/** Moves to the next line; after the last, closes and runs the script's departure callback. */
export function advanceDialogue(state) {
 const d = state.dialogue;
 if (!d) return null;
 if (d.index < d.lines.length - 1) {
  d.index += 1;
  return currentLine(state);
 }
 const after = d.onClose;
 state.dialogue = null;
 if (after) after();
 return null;
}
/** Closing without reading to the end still honours the script's outcome. */
export function closeDialogue(state) {
 const d = state.dialogue;
 if (!d) return;
 const after = d.onClose;
 state.dialogue = null;
 if (after) after();
}
export function speakWren(state, texts, onClose = null) {
 return say(state, 'WREN', texts, onClose);
}
/** A single sharp refusal: one line, then control comes straight back. */
export function refuse(state, text) {
 return speakWren(state, [text]);
}
const IVO_INTRO = [
 "Last light's gone, clerk. The ferry doesn't swim on hope.",
 'Three things before I cast off: the end-post lit so I can see the channel, Mira\'s ticket stamped, and the fog bell rung so she can find the slip.',
 'She went back for a bag she forgot and left her ticket on the bench. I took nothing of hers — I never do.',
 "The bell's clapper was carried in out of the wet. Where it landed, I couldn't say. And if the inspector rows out, that ticket had better be stamped.",
];
const IVO_MILESTONES = {
 ticket: "That's Mira's hand. She'll come if the bell sounds.",
 note: "A note under the bench, was it? Then you know the clapper's dry and the lamp's thirsty. Better than me already.",
 crate: "The lid's off. Good. The landing keeps its oil like it keeps its grudges.",
 hook: "That hook's older than the booth. Mind the splinters.",
 wick: 'A new wick. You have the makings of a lamp about you.',
 oil: "Oil. Heavy, isn't it? Everything here is, except the fog.",
 lantern: "There she burns. The channel's got an edge to it now. Amber does more for a ferryman than a prayer.",
 slate: "Tonight's latch is the gull. The dial's brass and stubborn, but it'll answer.",
 booth: "There's the tongue, and the stamp. Take them both. They're no good to me in a drawer.",
 clapper: "The bell's tongue in your hand. Hang it before the fog gets ideas.",
 stamp: 'Station stamp. The ink is older than me and half as stubborn.',
 ticketStamped: 'Stamped. The inspector can read it and row home with his opinions.',
 clapperInBell: "Hear how it hangs? The fog's learning its manners.",
 bell: "There she is. Three things, clerk. I said three.",
};
const IVO_AMBIENT = [
 "The water's talking. It only ever says the same thing.",
 "Rain's getting into my pipe. That's the night's one tragedy.",
 "Fog's thick as chowder. The bell still carries.",
 'Mind the wet seam. The boards have no manners.',
 "You have the look of someone doing arithmetic. Don't. The landing doesn't count that way.",
 "Mira reads the water better than the tide slate does. Don't tell the slate.",
];
/** The next thing standing between Ivo and the channel, in his own voice. */
export function ivoNeedLine(state) {
 const f = state.flags;
 if (!f.ticketFound) return "Mira's ticket is on the bench. Scarlet. You can't miss it, unless you're a ferryman.";
 if (!f.noteRead) return 'There is paper under that bench. Read it before the rain does.';
 if (!f.crateOpen) return "The oil crate's lid is stuck. The boat hook by the booth would talk it open.";
 if (!f.lanternLit) {
  if (!f.wickInLamp) return f.wickTaken ? 'Set that wick in the end-post lamp. A dry burner will not catch.' : 'There is a new wick in the open crate.';
  if (!f.oilInLamp) return f.oilTaken ? 'Pour the oil in. A wick alone is just string.' : "The lamp wants oil. The can's in the crate.";
  return 'The lamp is ready. Put a light to it.';
 }
 if (!f.boothOpen) return "Read the tide slate and set the dial to tonight's mark. The latch is not a strongbox.";
 if (!f.clapperTaken || !f.stampTaken) return 'Take what is on the booth shelf. The clapper and the stamp are both dry in there.';
 if (!f.ticketStamped) return 'Stamp Mira\'s ticket. "Stamped," I said, not "folded."';
 if (!f.clapperInBell) return "Put the bell's tongue back where it belongs.";
 if (!f.bellRung) return 'Ring it, then. Loud as you like.';
 return null;
}
/** Ivo talks; what he opens with depends on what Wren has just done, and what he adds on what is left. */
export function talkToIvo(state) {
 const f = state.flags;
 state.talkCount += 1;
 if (!f.introDone) {
  f.introDone = true;
  f.talkedToIvo = true;
  f.ivoSeen = 'intro';
  say(state, 'IVO', IVO_INTRO);
  return;
 }
 f.talkedToIvo = true;
 const lines = [];
 if (state.lastDone && state.lastDone !== state.ivoSeen && IVO_MILESTONES[state.lastDone]) {
  lines.push(IVO_MILESTONES[state.lastDone]);
  state.ivoSeen = state.lastDone;
 } else {
  lines.push(IVO_AMBIENT[state.talkCount % IVO_AMBIENT.length]);
 }
 const need = ivoNeedLine(state);
 if (need) lines.push(need);
 say(state, 'IVO', lines);
}
/** The opening nudge, so the first click has somewhere to go. */
export function openingLine(state) {
 if (state.flags.introDone) {
  return speakWren(state, ["The landing's still here. So is Ivo. He won't cast off until the night adds up."]);
 }
 return speakWren(state, ["Last light's gone, and Ivo still won't cast off. Best hear what he wants."]);
}
export function noteLines(state) {
 state.flags.noteRead = true;
 markDone(state, 'note');
 return speakWren(state, [
  "A note, folded small and damp at the crease. 'Took the clapper to the booth to keep it dry. — M.'",
  "'The end-post wants a fresh wick. There's oil in the crate by the boards. Don't let Ivo tell you the bell's beyond saving.'",
 ]);
}
export function slateLines(state) {
 state.flags.slateRead = true;
 markDone(state, 'slate');
 return speakWren(state, [
  `The tide slate reads: 'Tonight's latch — the ${DIAL_MARKS[2]}.' Below it, a chalk gull with one crooked wing.`,
  "The brass dial under the window is turned to the moon. A latch, not a lock: it only wants the right mark.",
 ]);
}
/** The stamp biting into Mira's ticket. Used from the inventory and from the stamp's own icon. */
export function stampTicketLines(state) {
 const f = state.flags;
 if (f.ticketStamped) {
  refuse(state, 'It is already stamped. Twice would be a forgery.');
  return false;
 }
 if (!f.ticketFound) {
  refuse(state, "There is no ticket to stamp. Mira's is still on the bench.");
  return false;
 }
 if (!f.stampTaken) {
  refuse(state, 'The station stamp is still in the booth.');
  return false;
 }
 f.ticketStamped = true;
 markDone(state, 'ticketStamped');
 speakWren(state, [
  "You press the station stamp into Mira's ticket. The ink bites, and the scarlet stub is good.",
  'One crossing, paid and witnessed. The inspector can row out and argue with the mark.',
 ]);
 return true;
}
/** The last exchange, after the bell has spoken. The callback is the ferry leaving. */
export function ringBellScript(state, onCastOff) {
 return sayScript(
  state,
  [
   { who: 'IVO', text: 'There it goes. Sound carries over water better than anything but regret.' },
   { who: 'MIRA', text: 'I heard it. I could hear it the whole way in.' },
   { who: 'IVO', text: "Three things, clerk. Lit, stamped, rung. Cast off." },
  ],
  onCastOff,
 );
}
/** A short, characterful answer when an item has no business with a thing. */
export function itemRefusal(state, itemId, targetNoun) {
 const name = itemName(state, itemId);
 const lines = {
  ticket: {
   lantern: "Paper burns, clerk. That's not a wick.",
   bell: "A ticket is for the inspector, not for the fog.",
   ivo: "Ivo waves the ticket away. 'I don't punch them. The station does.'",
  },
  wick: {
   ivo: "Ivo looks at the wick, then at you. 'I'm not a lamp, clerk.'",
   bell: 'A wick in a bell would only smoke the tongue.',
  },
  oil: {
   ivo: "'Save it for the post,' Ivo says. 'I've enough grease on me.'",
   bell: 'Oil on a bell only gathers grit.',
  },
  clapper: {
   lantern: 'That would put the flame out and the bell out of work.',
   ivo: "'That's not a handshake,' Ivo says.",
  },
  stamp: {
   bell: "The bell doesn't take ink.",
   lantern: 'Stamping the glass would only make the fog official.',
  },
  hook: {
   bell: 'The hook is for stubborn lids, not for ringing.',
   ivo: "Ivo steps back. 'Mind that hook. I like my coat without holes.'",
  },
 };
 const text = lines[itemId]?.[targetNoun] ?? `The ${name} has no business with the ${targetNoun}.`;
 return refuse(state, text);
}
