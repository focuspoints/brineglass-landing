// Boot, screen flow (title / play / ending), the loop, and what a click or key means.
import { createState } from './state.js';
import { applyShot, readShot } from './shots.js';
import { paintScene } from './art.js';
import {
 SOUND_BUTTON, drawDialogue, drawEnding, drawHeader,
 drawHotspotUI, drawInventory, drawTitleScreen,
} from './ui.js';
import { drawCursor, refreshHover } from './cursor.js';
import { bindInput } from './input.js';
import { isOnBoards } from './scene.js';
import { activateSpot, clearFocus, cycleFocus, getSpot, hotspotAt, useItemOnSpot } from './hotspots.js';
import { clearSelection, combineItems, itemAtSlot, slotAt, toggleItemSelection } from './inventory.js';
import { advanceDialogue, closeDialogue, currentLine, openingLine } from './dialogue.js';
import { requestWalk, stopWalk, updateKeyboardWalk, updateMira, updateWren } from './walk.js';
import { sound } from './audio.js';
const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const state = createState();
const shotName = readShot();
if (shotName) applyShot(state, shotName);
window.__game = state;
let lastStatus = '';
let frames = 0;
let shotReady = false;
const heldKeys = new Set();
function layout() {
 const viewportW = Math.max(320, window.innerWidth);
 const viewportH = Math.max(320, window.innerHeight);
 const scale = Math.min(viewportW / 1280, viewportH / 800);
 const cssW = Math.floor(1280 * scale);
 const cssH = Math.floor(800 * scale);
 canvas.style.width = `${cssW}px`;
 canvas.style.height = `${cssH}px`;
 const dpr = Math.min(window.devicePixelRatio || 1, 2);
 canvas.width = Math.max(1, Math.round(cssW * dpr));
 canvas.height = Math.max(1, Math.round(cssH * dpr));
 ctx.setTransform(canvas.width / 1280, 0, 0, canvas.height / 800, 0, 0);
 ctx.imageSmoothingEnabled = true;
}
function pointIn(x, y, r) {
 return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}
function wakeSound() {
 if (!state.shot) sound.start();
}
function syncStatus() {
 let text;
 if (state.screen === 'title') {
  text = 'The Last Bell at Brineglass. Click or press Enter to begin.';
 } else if (state.screen === 'ending') {
  text = 'The ferry casts off. The last bell at Brineglass has rung. Press Enter to play again.';
 } else {
  const line = currentLine(state);
  text = line ? `${line.who}: ${line.text}` : 'Wren stands on the wet boards at Brineglass Landing.';
 }
 if (text !== lastStatus) {
  status.textContent = text;
  lastStatus = text;
 }
}
function beginGame() {
 state.screen = 'play';
 state.dialogue = null;
 state.time = 0;
 state.frozen = false;
 state.selected = null;
 state.focus = null;
 wakeSound();
 openingLine(state);
 refreshHover(state);
 syncStatus();
}
function restartGame() {
 const pointer = state.pointer;
 const muted = state.muted;
 Object.assign(state, createState());
 state.pointer = pointer;
 state.muted = muted;
 state.screen = 'play';
 state.time = 0;
 state.endingT = 0;
 heldKeys.clear();
 wakeSound();
 sound.landingTheme();
 openingLine(state);
 refreshHover(state);
 syncStatus();
}
function toggleMute() {
 state.muted = sound.toggleMute();
 refreshHover(state);
}
function clickAt(x, y) {
 wakeSound();
 if (pointIn(x, y, SOUND_BUTTON)) {
  toggleMute();
  return;
 }
 if (state.screen === 'title') {
  beginGame();
  return;
 }
 if (state.screen === 'ending') {
  restartGame();
  return;
 }
 if (state.dialogue) {
  advanceDialogue(state);
  refreshHover(state);
  syncStatus();
  return;
 }
 const slot = slotAt(x, y);
 if (slot !== -1) {
  const id = itemAtSlot(state, slot);
  if (!id) return;
  if (state.selected && state.selected !== id) {
   combineItems(state, state.selected, id);
  } else {
   toggleItemSelection(state, id);
  }
  refreshHover(state);
  return;
 }
 const spot = hotspotAt(state, x, y);
 if (state.selected) {
  if (spot) {
   useItemOnSpot(state, state.selected, spot);
  } else {
   clearSelection(state);
   if (isOnBoards(x, y) || (y >= 560 && y <= 694)) requestWalk(state, x, y);
  }
  refreshHover(state);
  return;
 }
 if (spot) {
  clearFocus(state);
  activateSpot(state, spot);
  refreshHover(state);
  return;
 }
 if (isOnBoards(x, y) || (y >= 560 && y <= 694)) {
  requestWalk(state, x, y);
  refreshHover(state);
 }
}
function rightClick() {
 if (state.selected) {
  clearSelection(state);
 } else if (state.dialogue) {
  closeDialogue(state);
  syncStatus();
 } else {
  clearFocus(state);
 }
 refreshHover(state);
}
function keyboardDirection() {
 let x = 0;
 let y = 0;
 if (heldKeys.has('arrowleft') || heldKeys.has('a')) x -= 1;
 if (heldKeys.has('arrowright') || heldKeys.has('d')) x += 1;
 if (heldKeys.has('arrowup') || heldKeys.has('w')) y -= 1;
 if (heldKeys.has('arrowdown') || heldKeys.has('s')) y += 1;
 return { x, y };
}
function keyDown(key, event) {
 const k = key.toLowerCase();
 if (k === 'm') {
  toggleMute();
  return;
 }
 wakeSound();
 if (state.screen === 'title') {
  if (k === 'enter' || k === ' ' || k === 'spacebar' || k === 'escape') beginGame();
  return;
 }
 if (state.screen === 'ending') {
  if (k === 'enter' || k === ' ' || k === 'spacebar') restartGame();
  return;
 }
 if (state.dialogue) {
  if (k === 'enter' || k === ' ' || k === 'spacebar' || k === 'arrowright') {
   advanceDialogue(state);
   refreshHover(state);
   syncStatus();
  } else if (k === 'escape') {
   closeDialogue(state);
   refreshHover(state);
   syncStatus();
  }
  return;
 }
 if (k === 'tab') {
  cycleFocus(state, event.shiftKey ? -1 : 1);
  refreshHover(state);
  return;
 }
 if (k === 'escape') {
  if (state.selected) clearSelection(state);
  else clearFocus(state);
  refreshHover(state);
  return;
 }
 if (/^[1-5]$/.test(k)) {
  const id = itemAtSlot(state, Number(k) - 1);
  if (id) toggleItemSelection(state, id);
  refreshHover(state);
  return;
 }
 if (k === 'enter' || k === ' ' || k === 'spacebar') {
  if (state.focus) {
   const spot = getSpot(state.focus);
   if (spot) {
    if (state.selected) useItemOnSpot(state, state.selected, spot);
    else activateSpot(state, spot);
   }
   refreshHover(state);
  }
  return;
 }
 if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'w', 'a', 's', 'd'].includes(k)) {
  heldKeys.add(k);
  stopWalk(state);
 }
}
function keyUp(key) {
 const k = key.toLowerCase();
 heldKeys.delete(k);
}
function render() {
 paintScene(ctx, state);
 if (state.screen === 'title') {
  drawTitleScreen(ctx, state);
 } else if (state.screen === 'ending') {
  drawEnding(ctx, state);
 } else {
  drawHotspotUI(ctx, state);
  drawHeader(ctx, state);
  if (state.dialogue) drawDialogue(ctx, state);
  drawInventory(ctx, state);
 }
 drawCursor(ctx, state);
}
let last = performance.now();
function frame(now) {
 requestAnimationFrame(frame);
 const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
 last = now;
 if (!state.frozen) {
  state.time += dt;
  if (state.screen === 'ending') state.endingT += dt;
  if (state.screen === 'play' && !state.dialogue) {
   const dir = keyboardDirection();
   if (dir.x !== 0 || dir.y !== 0) updateKeyboardWalk(state, dir, dt);
   else updateWren(state, dt);
  }
  updateMira(state, dt);
 }
 refreshHover(state);
 render();
 syncStatus();
 frames += 1;
 if (state.shot && frames >= 4 && !shotReady) {
  shotReady = true;
  window.__shotReady = true;
 }
}
bindInput(canvas, {
 onMove(x, y, inside) {
  state.pointer = { x, y, inside };
  refreshHover(state);
 },
 onLeave() {
  state.pointer.inside = false;
  state.hover = null;
 },
 onLeft(x, y) {
  clickAt(x, y);
 },
 onRight() {
  rightClick();
 },
 onKeyDown(key, event) {
  keyDown(key, event);
 },
 onKeyUp(key) {
  keyUp(key);
 },
 onBlur() {
  heldKeys.clear();
 },
});
layout();
window.addEventListener('resize', layout);
if (!state.shot) syncStatus();
requestAnimationFrame(frame);
