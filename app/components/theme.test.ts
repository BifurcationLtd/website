import { beforeEach, expect, test, vi } from "vitest";
import { themeScript, toggleTheme } from "./theme";

const root = document.documentElement;
const systemDark = (matches: boolean) => vi.stubGlobal("matchMedia", () => ({ matches }));
const reload = () => {
  delete root.dataset.theme;
  new Function(themeScript)();
};

beforeEach(() => {
  localStorage.clear();
  reload();
});

test("без избор темата се оставя на системата", () => {
  expect(root.dataset.theme).toBeUndefined();
});

test.each([
  [true, "light"],
  [false, "dark"],
])("първото натискане обръща системната тема (тъмна: %s) и се помни", (dark, expected) => {
  systemDark(dark);
  toggleTheme();
  expect(root.dataset.theme).toBe(expected);
  reload();
  expect(root.dataset.theme).toBe(expected);
});

test("невалидна запазена стойност се пренебрегва", () => {
  localStorage.setItem("theme", "nope");
  reload();
  expect(root.dataset.theme).toBeUndefined();
});
