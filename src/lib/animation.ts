export const duration = 3;
export const referenceRate = 60;

export function positions(seconds: number, fps: number) {
  const elapsed = Math.max(0, Math.min(duration, seconds));
  const sample = (rate: number) =>
    Math.floor(elapsed * rate + 1e-8) / (duration * rate);
  return { selected: sample(fps), reference: sample(referenceRate) };
}

// Three equal ballistic arcs, each with constant horizontal velocity.
export function point(progress: number) {
  const phase = (progress * 3) % 1;
  return { x: 12 + progress * 336, y: 66 - 4 * 50 * phase * (1 - phase) };
}
