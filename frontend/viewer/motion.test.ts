import { it, expect } from "vitest";
import { approachAngle } from "./motion";

it("reference easing has the same wall-clock response at 30/60/120 Hz", () => {
  const values = [30, 60, 120].map((fps) => {
    let value = 0;
    for (let i = 0; i < fps / 2; i++)
      value = approachAngle(value, 180, 1000 / fps);
    return value;
  });
  expect(values[0]).toBeCloseTo(values[1], 10);
  expect(values[2]).toBeCloseTo(values[1], 10);
  expect(approachAngle(0, 180, 1000 / 60)).toBeCloseTo(20.7, 10);
});
it("flips pass continuously through intermediate angles and settle exactly", () => {
  let value = 0,
    previous = 0;
  const angles = [];
  for (let i = 0; i < 120; i++) {
    value = approachAngle(value, 180, 1000 / 60);
    expect(value).toBeGreaterThanOrEqual(previous);
    expect(value - previous).toBeLessThan(22);
    angles.push(value);
    previous = value;
  }
  expect(angles.some((v) => v > 80 && v < 100)).toBe(true);
  expect(value).toBe(180);
});
it("reduced motion resolves directly to the target without an idle tail", () => {
  expect(approachAngle(-20, 180, 0, true)).toBe(180);
  expect(approachAngle(180, 180, 1000)).toBe(180);
});
