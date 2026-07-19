export const motionState = {
  scroll: 0,
  progress: 0,
  velocity: 0,
  direction: 1,
  pointerX: 0,
  pointerY: 0,
  pointerClientX: 0,
  pointerClientY: 0,
  pointerActive: false,
  reducedMotion: false,
};

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}
