// Wren's immediate click-to-walk and held-key movement; Mira's arrival.
import { CAST, GROUND, nearestBoardPoint } from './scene.js';
const WREN_SPEED = 300;
const MIRA_SPEED = 250;
/** Sends Wren to a point on the boards; `onArrive` runs the instant she gets there. */
export function requestWalk(state, x, y, onArrive = null) {
 const point = nearestBoardPoint(x, y);
 const wren = state.wren;
 wren.target = point;
 wren.onArrive = onArrive;
 wren.walking = true;
 if (Math.abs(point.x - wren.x) > 2) wren.facing = point.x > wren.x ? 1 : -1;
}
export function stopWalk(state) {
 state.wren.target = null;
 state.wren.onArrive = null;
 state.wren.walking = false;
}
/** Advances any walk; returns true on the frame an arrival callback fired. */
export function updateWren(state, dt) {
 const wren = state.wren;
 if (!wren.target) {
  if (!wren.walking) wren.phase += dt * 1.4;
  return false;
 }
 const dx = wren.target.x - wren.x;
 const dy = wren.target.y - wren.y;
 const distance = Math.hypot(dx, dy);
 const step = WREN_SPEED * dt;
 if (distance <= step || distance < 1.2) {
  wren.x = wren.target.x;
  wren.y = wren.target.y;
  wren.target = null;
  wren.walking = false;
  const after = wren.onArrive;
  wren.onArrive = null;
  if (after) after();
  return true;
 }
 wren.x += (dx / distance) * step;
 wren.y += (dy / distance) * step;
 wren.x = Math.min(GROUND.maxX, Math.max(GROUND.minX, wren.x));
 wren.y = Math.min(GROUND.maxY, Math.max(GROUND.minY, wren.y));
 wren.facing = dx >= 0 ? 1 : -1;
 wren.walking = true;
 wren.phase += dt * 10.5;
 return false;
}
/** Held WASD or arrow keys: walk at once, without waiting for a click. */
export function updateKeyboardWalk(state, direction, dt) {
 if (!direction.x && !direction.y) {
  if (state.wren.target === null) state.wren.walking = false;
  return;
 }
 stopWalk(state);
 const length = Math.hypot(direction.x, direction.y) || 1;
 const nx = direction.x / length;
 const ny = direction.y / length;
 state.wren.x = Math.min(GROUND.maxX, Math.max(GROUND.minX, state.wren.x + nx * WREN_SPEED * dt));
 state.wren.y = Math.min(GROUND.maxY, Math.max(GROUND.minY, state.wren.y + ny * WREN_SPEED * dt));
 if (Math.abs(nx) > 0.1) state.wren.facing = nx > 0 ? 1 : -1;
 state.wren.walking = true;
 state.wren.phase += dt * 10.5;
}
/** Mira has heard the bell; she comes in from the fog at stage right. */
export function sendMiraIn(state) {
 const f = state.flags;
 f.miraPresent = true;
 state.mira = {
  x: 1352,
  y: CAST.mira.y,
  targetX: CAST.mira.x,
  walking: true,
  phase: 0,
  facing: -1,
 };
}
export function updateMira(state, dt) {
 const mira = state.mira;
 if (!mira || !mira.walking) {
  if (mira) mira.phase += dt * 1.2;
  return;
 }
 const dx = mira.targetX - mira.x;
 const step = MIRA_SPEED * dt;
 if (Math.abs(dx) <= step) {
  mira.x = mira.targetX;
  mira.walking = false;
  mira.facing = -1;
  return;
 }
 mira.x += Math.sign(dx) * step;
 mira.facing = dx > 0 ? 1 : -1;
 mira.phase += dt * 9;
}
