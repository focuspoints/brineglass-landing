// Landing geometry: frame, walkable boards, anchors, stands and dial marks.
export const VIEW = { w: 1280, h: 800 };
export const DIALOGUE = { x: 36, right: 650, bottom: 692 };
export const INVENTORY = { y: 700, h: 100 };
export const INVENTORY_SLOTS = 5;
/** Wren's boots stay on the wet boards between these bounds. */
export const GROUND = { minX: 108, maxX: 1202, minY: 606, maxY: 690 };
export const CAST = {
 wren: { x: 705, y: 668 },
 ivo: { x: 840, y: 664 },
 mira: { x: 930, y: 668 },
};
/** The three marked places on the cover, plus the quiet anchors the labels point at. */
export const ANCHORS = {
 lantern: { x: 300, y: 372 },
 ivo: { x: 840, y: 568 },
 bell: { x: 944, y: 452 },
 bench: { x: 552, y: 624 },
 ticket: { x: 543, y: 605 },
 note: { x: 604, y: 654 },
 crate: { x: 198, y: 636 },
 wick: { x: 178, y: 624 },
 oil: { x: 232, y: 638 },
 hook: { x: 1006, y: 594 },
 slate: { x: 1072, y: 500 },
 booth: { x: 1150, y: 500 },
 dial: { x: 1184, y: 628 },
 clapperShelf: { x: 1158, y: 548 },
 stampShelf: { x: 1211, y: 554 },
 mira: { x: 930, y: 560 },
};
/** Where Wren stands to work on each thing. */
export const STANDS = {
 lantern: { x: 392, y: 664 },
 ivo: { x: 758, y: 664 },
 bell: { x: 878, y: 658 },
 bench: { x: 596, y: 644 },
 ticket: { x: 596, y: 644 },
 note: { x: 596, y: 648 },
 crate: { x: 318, y: 652 },
 wick: { x: 300, y: 650 },
 oil: { x: 306, y: 652 },
 hook: { x: 986, y: 652 },
 slate: { x: 1004, y: 650 },
 booth: { x: 1008, y: 650 },
 dial: { x: 1010, y: 650 },
 clapperShelf: { x: 1018, y: 652 },
 stampShelf: { x: 1018, y: 652 },
};
export const DIAL_MARKS = ['MOON', 'ANCHOR', 'GULL', 'STAR'];
export function isOnBoards(x, y) {
 return x >= GROUND.minX && x <= GROUND.maxX && y >= GROUND.minY && y <= GROUND.maxY;
}
/** The walkable point nearest a click, so a click on the sky still gets Wren moving sensibly. */
export function nearestBoardPoint(x, y) {
 const nx = Math.min(GROUND.maxX, Math.max(GROUND.minX, x));
 const ny = Math.min(GROUND.maxY, Math.max(GROUND.minY, y));
 return { x: nx, y: ny };
}
/** Booth's brass dial to draw under the window. */
export const DIAL = { x: 1184, y: 626, r: 26 };
