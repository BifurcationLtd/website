import { expect, test } from "vitest";
import { foldEnd, heightAt, randomFold } from "./folds";

const fold = randomFold(10, 1);
const angles = Array.from({ length: 801 }, (_, i) => -2 + i * 0.005);
const strongest = (time: number) =>
  Math.max(...angles.map((a) => Math.abs(heightAt(a, time, [fold]))));

test("кръгът е гладък без гънки, преди гънката и след края ѝ", () => {
  expect(heightAt(0, 5, [])).toBe(0);
  expect(strongest(10)).toBe(0);
  expect(strongest(foldEnd(fold))).toBe(0);
});

test("гънката личи, докато трае, и не надхвърля границата", () => {
  const middle = strongest(10 + fold.life * 0.4);
  expect(middle).toBeGreaterThan(0.05);
  expect(middle).toBeLessThanOrEqual(1);
});

test("гънките застават във видимата част на дъгата", () => {
  for (let i = 0; i < 200; i++) {
    for (const peak of randomFold(0, 0.3).peaks) expect(Math.abs(peak.at)).toBeLessThan(0.3 + 0.2);
  }
});
