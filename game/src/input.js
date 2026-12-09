// BLUENOTE input. Keyboard and mouse/touch: Z / left flipper, Slash / right
// flipper, Space charges the plunger, N nudges, Enter starts. Pointer
// position over the canvas steers the aim guide; a tap on the left or right
// half flips.
export function makeInput() {
  return {
    leftDown: false, rightDown: false, spaceDown: false,
    pointerX: 480, pointerY: 900, pointerDown: false,
  };
}

export function bindInput(input, canvas) {
  const down = (e) => {
    if (e.code === 'KeyZ' || e.code === 'ArrowLeft') input.leftDown = true;
    if (e.code === 'Slash' || e.code === 'ArrowRight') input.rightDown = true;
    if (e.code === 'Space') { input.spaceDown = true; e.preventDefault(); }
  };
  const up = (e) => {
    if (e.code === 'KeyZ' || e.code === 'ArrowLeft') input.leftDown = false;
    if (e.code === 'Slash' || e.code === 'ArrowRight') input.rightDown = false;
    if (e.code === 'Space') input.spaceDown = false;
  };
  window.addEventListener('keydown', down);
  window.addEventListener('keyup', up);
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    input.pointerX = ((e.clientX - r.left) / r.width) * 960;
    input.pointerY = ((e.clientY - r.top) / r.height) * 1280;
  });
  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 960;
    if (x < 480) input.leftDown = true;
    else input.rightDown = true;
    input.pointerDown = true;
  });
  const release = () => { input.leftDown = false; input.rightDown = false; input.pointerDown = false; };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
}
