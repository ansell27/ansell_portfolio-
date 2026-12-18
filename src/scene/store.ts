/**
 * Mutable state shared between DOM listeners and the render loop.
 * Kept outside React so that scrolling and mouse movement never cause re-renders.
 * It must not import three.js, so the main bundle stays free of the 3D chunk.
 */
export const store = {
  /** Fractional section index: 0 = hero ... 6 = contact. */
  section: 0,
  /** Pointer position, normalised to -1..1. */
  px: 0,
  py: 0,
  /** Last click/tap ripple in normalised device coordinates, plus its start time (seconds). */
  rippleX: 0,
  rippleY: 0,
  rippleAt: -1000,
  /** Written by the camera rig, read by particles and the Bloch sphere. */
  morph: 0,
  focus: { x: 0, y: 0, z: 0 },
};
