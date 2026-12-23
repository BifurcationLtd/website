/**
 * Гънките на полукръга във фона. Ъгълът е в радиани: 0 е точно наляво, -π/2 е горният край, π/2 е долният.
 * Засега гънките са случайни; за реални данни е достатъчно да се замени randomFold.
 */
export type Peak = {
  at: number;
  width: number;
  /** Навън е положително, навътре е отрицателно; 1 е най-силното отклонение. */
  height: number;
  /** Закъснение спрямо началото на гънката, в секунди. */
  delay: number;
};
export type Fold = { start: number; life: number; peaks: Peak[] };

export function randomFold(start: number, reach: number, random = Math.random): Fold {
  const between = (a: number, b: number) => a + (b - a) * random();
  const center = between(-reach, reach);
  const strength = between(0.35, 1);
  const outward = random() < 0.7 ? 1 : -0.6;
  const spread = between(0.08, 0.2);
  const peaks = Array.from({ length: Math.round(between(9, 17)) }, () => {
    const offset = between(-1, 1);
    return {
      at: center + offset * spread,
      width: between(0.005, 0.016),
      height: outward * strength * between(0.3, 1) * (1 - 0.7 * Math.abs(offset)),
      delay: between(0, 1.5),
    };
  });
  return { start, life: between(6, 11), peaks };
}

export const foldEnd = (fold: Fold) =>
  fold.start + fold.life + Math.max(...fold.peaks.map((p) => p.delay));

const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/** Отклонението от гладкия кръг на даден ъгъл, между -1 и 1. */
export function heightAt(angle: number, time: number, folds: Fold[]): number {
  let sum = 0;
  for (const fold of folds) {
    for (const peak of fold.peaks) {
      const d = (angle - peak.at) / peak.width;
      if (Math.abs(d) > 4) continue;
      const age = (time - fold.start - peak.delay) / fold.life;
      // Израства бързо, прибира се бавно.
      sum += peak.height * Math.exp((-d * d) / 2) * smooth(age / 0.25) * (1 - smooth((age - 0.35) / 0.65));
    }
  }
  return Math.tanh(sum);
}
