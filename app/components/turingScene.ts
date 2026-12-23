import type { Scene, Shape } from "./scene";
import { Turing } from "./turing";

/** Страната на една клетка в пиксели; петната са на около 9 клетки едно от друго. */
const CELL = 5;
const STEPS_PER_SECOND = 180;
/** Един цикъл от шарка през еднородност и обратно, в секунди (преди забавянето в Backdrop). */
const PERIOD = 80;
/** Нива на активатора, по които се чертаят контурите, и плътността им. */
const LEVELS = [
  [0.35, 0.3],
  [1, 0.5],
  [1.7, 0.85],
];

/** Колко сме над критичната стойност. Засега е бавна вълна; тук ще се вържат реални данни. */
export const excessAt = (time: number) => 0.08 + 0.12 * Math.cos((2 * Math.PI * time) / PERIOD);

/** Контурът на ниво level (marching squares), в координати на мрежата. */
function contour(c: CanvasRenderingContext2D, model: Turing, level: number) {
  const { cols, rows } = model;
  const cut = (a: number, b: number) => (level - a) / (b - a);
  c.beginPath();
  for (let y = 0; y < rows - 1; y++) {
    for (let x = 0; x < cols - 1; x++) {
      const i = y * cols + x;
      const a = model.deviation(i);
      const b = model.deviation(i + 1);
      const d = model.deviation(i + cols);
      const e = model.deviation(i + cols + 1);
      const points: number[] = [];
      if (a > level !== b > level) points.push(x + cut(a, b), y);
      if (b > level !== e > level) points.push(x + 1, y + cut(b, e));
      if (d > level !== e > level) points.push(x + cut(d, e), y + 1);
      if (a > level !== d > level) points.push(x, y + cut(a, d));
      for (let k = 0; k + 3 < points.length; k += 4) {
        c.moveTo(points[k], points[k + 1]);
        c.lineTo(points[k + 2], points[k + 3]);
      }
    }
  }
}

/** Тъмната тема: шарка на Тюринг, която се появява и пак се разтваря в еднородност. */
export function turingScene(): Scene {
  let model: Turing | undefined;
  let time = 0;
  let owed = 0;

  const modelFor = ({ h, radius }: Shape) => {
    const cols = Math.ceil(radius / CELL) + 1;
    const rows = Math.ceil(Math.min(h, 2 * radius) / CELL) + 1;
    if (model?.cols !== cols || model.rows !== rows) {
      // Новият модел е еднороден; без тези стъпки първата шарка би се чакала дълго.
      model = new Turing(cols, rows);
      for (let i = 0; i < 900; i++) model.step(excessAt(time));
    }
    return model;
  };

  return {
    advance(seconds, shape) {
      const m = modelFor(shape);
      time += seconds;
      owed += seconds * STEPS_PER_SECOND;
      for (; owed >= 1; owed--) m.step(excessAt(time));
    },
    settle(shape) {
      modelFor(shape);
    },
    draw(c, shape) {
      const m = modelFor(shape);
      const { w, h, radius, centerY } = shape;
      c.save();
      c.translate(w - radius, Math.max(0, centerY - radius));
      c.scale(CELL, CELL);
      c.lineWidth = 1.2 / CELL;
      for (const [level, alpha] of LEVELS) {
        contour(c, m, level);
        c.globalAlpha = alpha;
        c.stroke();
      }
      c.restore();

      // Шарката избледнява към ръба на полукръга.
      const fade = c.createRadialGradient(w, centerY, 0, w, centerY, radius);
      fade.addColorStop(0.7, "#000");
      fade.addColorStop(1, "transparent");
      c.save();
      c.globalCompositeOperation = "destination-in";
      c.globalAlpha = 1;
      c.fillStyle = fade;
      c.fillRect(0, 0, w, h);
      c.restore();

      // Тънката граница остава и когато всичко вътре е еднородно.
      c.globalAlpha = 0.35;
      c.lineWidth = 1;
      c.beginPath();
      c.arc(w, centerY, radius, Math.PI / 2, (3 * Math.PI) / 2);
      c.stroke();
    },
  };
}
