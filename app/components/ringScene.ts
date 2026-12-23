import { type Fold, foldEnd, heightAt, randomFold } from "./folds";
import type { Scene, Shape } from "./scene";

const STEP = 0.004;
/** Колко секунди назад са бледите предишни контури. */
const TRAIL = [2.4, 1.6, 0.8];

function draw(c: CanvasRenderingContext2D, shape: Shape, time: number, folds: Fold[]) {
  const { w, radius, centerY } = shape;
  const swell = radius * 0.2;
  const x = (a: number, r: number) => w - r * Math.cos(a);
  const y = (a: number, r: number) => centerY + r * Math.sin(a);
  const circle = (r: number, alpha: number, width: number) => {
    c.globalAlpha = alpha;
    c.lineWidth = width;
    c.beginPath();
    c.arc(w, centerY, r, Math.PI / 2, (3 * Math.PI) / 2);
    c.stroke();
  };
  const contour = (at: number) => {
    c.beginPath();
    for (let a = -Math.PI / 2; a <= Math.PI / 2; a += STEP) {
      const r = radius + swell * heightAt(a, at, folds);
      c.lineTo(x(a, r), y(a, r));
    }
  };

  circle(radius * 0.94, 0.14, 1);
  circle(radius * 0.8, 0.09, 1);

  // Запълва само изкривяването: колкото по-силно, толкова по-плътно.
  for (let a = -Math.PI / 2; a <= Math.PI / 2; a += STEP) {
    const z0 = heightAt(a, time, folds);
    const z1 = heightAt(a + STEP, time, folds);
    const strength = Math.max(Math.abs(z0), Math.abs(z1));
    if (strength < 0.01) continue;
    const b = a + STEP;
    c.globalAlpha = 0.1 + 0.45 * strength;
    c.beginPath();
    c.moveTo(x(a, radius), y(a, radius));
    c.lineTo(x(a, radius + swell * z0), y(a, radius + swell * z0));
    c.lineTo(x(b, radius + swell * z1), y(b, radius + swell * z1));
    c.lineTo(x(b, radius), y(b, radius));
    c.fill();
  }

  TRAIL.forEach((ago, i) => {
    c.globalAlpha = 0.12 + 0.07 * i;
    c.lineWidth = 1;
    contour(time - ago);
    c.stroke();
  });
  c.globalAlpha = 0.65;
  c.lineWidth = 1.5;
  contour(time);
  c.stroke();
}

/** Половината от дъгата, която се вижда; краищата може да излизат извън екрана. */
function visibleReach({ h, radius, centerY }: Shape) {
  return Math.asin(Math.min(1, Math.min(centerY, h - centerY) / radius)) * 0.9;
}

/** Светлата тема: гладък полукръг, който се нагъва при събитие. */
export function ringScene(): Scene {
  let folds: Fold[] = [];
  let time = 0;
  let next = 0;
  return {
    advance(seconds, shape) {
      time += seconds;
      if (time < next) return;
      folds = folds.filter((f) => foldEnd(f) + TRAIL[0] > time);
      folds.push(randomFold(time, visibleReach(shape)));
      next = time + 1 + Math.random() * 3;
    },
    settle(shape) {
      folds = [0, 1, 2].map(() => randomFold(0, visibleReach(shape)));
      time = 3;
      next = 4;
    },
    draw: (c, shape) => draw(c, shape, time, folds),
  };
}
