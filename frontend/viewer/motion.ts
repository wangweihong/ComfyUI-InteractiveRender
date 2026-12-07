// The reference viewer eases by .115 per 60 Hz frame. Preserve its response
// while normalizing elapsed time across refresh rates and idle wakeups.
export const ANGLE_EPSILON = 0.015;
export function approachAngle(
  current: number,
  target: number,
  elapsedMs: number,
  reduced = false,
) {
  if (reduced) return target;
  const ease = 1 - Math.pow(1 - 0.115, Math.max(0, elapsedMs) / (1000 / 60));
  const next = current + (target - current) * ease;
  return Math.abs(target - next) < ANGLE_EPSILON ? target : next;
}
