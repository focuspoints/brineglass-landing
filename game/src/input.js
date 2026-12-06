// Mouse and keyboard, mapped into the game's fixed 1280x800 frame.
const GAME_KEYS = new Set([
 'Tab', 'Space', 'Enter', 'Escape', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyM',
]);
export function toLogical(canvas, clientX, clientY) {
 const rect = canvas.getBoundingClientRect();
 return {
  x: ((clientX - rect.left) / rect.width) * 1280,
  y: ((clientY - rect.top) / rect.height) * 800,
 };
}
export function bindInput(canvas, handlers) {
 function inside(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
 }
 function onPointerMove(event) {
  const p = toLogical(canvas, event.clientX, event.clientY);
  handlers.onMove(p.x, p.y, inside(event.clientX, event.clientY));
 }
 function onPointerDown(event) {
  event.preventDefault();
  const p = toLogical(canvas, event.clientX, event.clientY);
  if (event.button === 2) handlers.onRight(p.x, p.y);
  else if (event.button === 0) handlers.onLeft(p.x, p.y);
 }
 function onPointerLeave() {
  handlers.onLeave();
 }
 function onKeyDown(event) {
  if (GAME_KEYS.has(event.code)) event.preventDefault();
  handlers.onKeyDown(event.key, event);
 }
 function onKeyUp(event) {
  if (GAME_KEYS.has(event.code)) event.preventDefault();
  handlers.onKeyUp(event.key, event);
 }
 function onBlur() {
  handlers.onBlur?.();
 }
 function onContext(event) {
  event.preventDefault();
 }
 canvas.addEventListener('pointermove', onPointerMove);
 canvas.addEventListener('pointerdown', onPointerDown);
 canvas.addEventListener('pointerleave', onPointerLeave);
 canvas.addEventListener('contextmenu', onContext);
 window.addEventListener('keydown', onKeyDown);
 window.addEventListener('keyup', onKeyUp);
 window.addEventListener('blur', onBlur);
 return function detach() {
  canvas.removeEventListener('pointermove', onPointerMove);
  canvas.removeEventListener('pointerdown', onPointerDown);
  canvas.removeEventListener('pointerleave', onPointerLeave);
  canvas.removeEventListener('contextmenu', onContext);
  window.removeEventListener('keydown', onKeyDown);
  window.removeEventListener('keyup', onKeyUp);
  window.removeEventListener('blur', onBlur);
 };
}
