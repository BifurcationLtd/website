import { useEffect, useRef } from "react";
import { ringScene } from "./ringScene";
import { type Scene, shapeOf } from "./scene";
import { turingScene } from "./turingScene";

/** Скоростта на времето във фона: умишлено бавна, за да не отвлича от текста. */
const SPEED = 1.25 / 6;

/** Живият фон вдясно: полукръг с гънки в светлата тема, шарка на Тюринг в тъмната. */
export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    const scenes = { light: ringScene(), dark: turingScene() };
    const settled = new Set<Scene>();
    let last = 0;
    let frame = 0;

    const render = (seconds: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = window.devicePixelRatio || 1;
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      const style = getComputedStyle(canvas);
      const scene = style.colorScheme === "dark" ? scenes.dark : scenes.light;
      const shape = shapeOf(w, h);
      // Започва с готова рисунка, защото при тази скорост първата би се чакала дълго.
      if (!settled.has(scene) || still.matches) {
        scene.settle(shape);
        settled.add(scene);
      } else {
        scene.advance(seconds * SPEED, shape);
      }
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);
      c.strokeStyle = style.color;
      c.fillStyle = style.color;
      c.lineJoin = "round";
      scene.draw(c, shape);
    };
    const tick = (now: number) => {
      // Скритият раздел спира кадрите; ограничението пази от скок при връщане.
      render(Math.min(0.1, Math.max(0, now - last) / 1000));
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (still.matches) {
        render(0);
      } else {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    // Когато има движение, следващият кадър сам взима новия размер и тема.
    const refresh = () => {
      if (still.matches) render(0);
    };

    start();
    still.addEventListener("change", start);
    dark.addEventListener("change", refresh);
    window.addEventListener("resize", refresh);
    const theme = new MutationObserver(refresh);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(frame);
      still.removeEventListener("change", start);
      dark.removeEventListener("change", refresh);
      window.removeEventListener("resize", refresh);
      theme.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="backdrop" aria-hidden="true" />;
}
