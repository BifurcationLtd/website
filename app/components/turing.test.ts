import { expect, test } from "vitest";
import { CRITICAL, Turing } from "./turing";
import { excessAt } from "./turingScene";

/** Повторими „случайни“ числа. */
const seeded = () => {
  let s = 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};
const run = (model: Turing, steps: number, excess: number) => {
  for (let i = 0; i < steps; i++) model.step(excess);
  return model.order();
};

test("над критичната стойност шарката се появява, под нея се разтваря", () => {
  expect(CRITICAL).toBeCloseTo(6.713, 3);
  const model = new Turing(40, 40, seeded());
  expect(run(model, 4000, 0.1)).toBeGreaterThan(1);
  expect(run(model, 8000, -0.05)).toBeLessThan(0.05);
});

test("без шарка в началото, под критичната стойност остава еднородно", () => {
  expect(run(new Turing(40, 40, seeded()), 4000, -0.05)).toBeLessThan(0.05);
});

test("параметърът започва над критичната стойност и минава под нея", () => {
  expect(excessAt(0)).toBeGreaterThan(0.1);
  expect(excessAt(40)).toBeLessThan(0);
});
