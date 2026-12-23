/** Размерът на екрана и полукръгът, който излиза от десния ръб; общ за двете теми. */
export type Shape = { w: number; h: number; radius: number; centerY: number };

export type Scene = {
  advance(seconds: number, shape: Shape): void;
  /** Готово състояние: начало на движението или неподвижна рисунка, ако системата иска така. */
  settle(shape: Shape): void;
  /** Цветът вече е зададен в контекста. */
  draw(c: CanvasRenderingContext2D, shape: Shape): void;
};

/** Центърът е на десния ръб; на тесен екран полукръгът е по-ниско, под текста. */
export const shapeOf = (w: number, h: number): Shape => ({
  w,
  h,
  radius: Math.min(h * 0.62, w * 0.7),
  centerY: h * (w < 720 ? 0.72 : 0.5),
});
