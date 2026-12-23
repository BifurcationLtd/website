/**
 * Шарка на Тюринг: брюселаторът, най-простият модел с точно известна критична стойност.
 * u е активаторът, v е инхибиторът, който се разнася 8 пъти по-бързо.
 *   u' = A - (B + 1)u + u²v + Du∇²u
 *   v' = Bu - u²v + Dv∇²v
 * Еднородното състояние е u = A, v = B/A. Над B = CRITICAL то губи устойчивост.
 */
const A = 4.5;
const DU = 3.25;
const DV = 26;
const DT = 0.008;
const NOISE = 0.02;

/** Бифуркацията на Тюринг. */
export const CRITICAL = (1 + A * Math.sqrt(DU / DV)) ** 2;

export class Turing {
  readonly cols: number;
  readonly rows: number;
  readonly u: Float32Array;
  private v: Float32Array;
  private nextU: Float32Array;
  private nextV: Float32Array;
  private random: () => number;

  constructor(cols: number, rows: number, random = Math.random) {
    this.cols = cols;
    this.rows = rows;
    this.random = random;
    const n = cols * rows;
    this.u = new Float32Array(n).map(() => A + 0.4 * (random() - 0.5));
    this.v = new Float32Array(n).fill(CRITICAL / A);
    this.nextU = new Float32Array(n);
    this.nextV = new Float32Array(n);
  }

  /** excess е колко сме над критичната стойност: 0.1 значи 10% над нея, под 0 шарката изчезва. */
  step(excess: number) {
    const { u, v, nextU, nextV, cols, rows } = this;
    const b = CRITICAL * (1 + excess);
    for (let y = 0; y < rows; y++) {
      const row = y * cols;
      // През ръба не минава нищо: липсващият съсед е самата клетка.
      const up = y > 0 ? -cols : 0;
      const down = y < rows - 1 ? cols : 0;
      for (let x = 0; x < cols; x++) {
        const i = row + x;
        const left = x > 0 ? i - 1 : i;
        const right = x < cols - 1 ? i + 1 : i;
        const ui = u[i];
        const vi = v[i];
        const uuv = ui * ui * vi;
        const lapU = u[left] + u[right] + u[i + up] + u[i + down] - 4 * ui;
        const lapV = v[left] + v[right] + v[i + up] + v[i + down] - 4 * vi;
        nextU[i] = ui + DT * (A - (b + 1) * ui + uuv + DU * lapU);
        nextV[i] = vi + DT * (b * ui - uuv + DV * lapV);
      }
    }
    u.set(nextU);
    v.set(nextV);
    // Малките случайни смущения, от които тръгва всяка нова шарка.
    for (let k = u.length >> 6; k > 0; k--) {
      u[Math.floor(this.random() * u.length)] += NOISE * (this.random() - 0.5);
    }
  }

  /** Отклонението на активатора от еднородното състояние в клетка i. */
  deviation(i: number) {
    return this.u[i] - A;
  }

  /** Параметърът на реда: 0 е пълна еднородност, по-голямо е по-ясна шарка. */
  order() {
    let sum = 0;
    for (let i = 0; i < this.u.length; i++) sum += this.deviation(i) ** 2;
    return Math.sqrt(sum / this.u.length);
  }
}
