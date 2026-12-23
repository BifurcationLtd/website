// Генерира app/styles/tokens.css от ../design/tokens.json.
import { readFileSync, writeFileSync } from "node:fs";

const source = new URL("../../design/tokens.json", import.meta.url);
const target = new URL("../app/styles/tokens.css", import.meta.url);
const t = JSON.parse(readFileSync(source, "utf8"));

const colors = (theme) =>
  t.color.tokens.map((c) => `  --${c.name}: ${c.value[theme]};`).join("\n");
const plain = (tokens) => tokens.map((x) => `  --${x.name}: ${x.value};`).join("\n");
const families = Object.entries(t.type.families)
  .map(([name, value]) => `  --font-${name}: ${value};`)
  .join("\n");
const text = t.type.groups
  .flatMap((g) => g.styles.map((s) => ({ ...s, family: g.family })))
  .map((s) => `  --text-${s.name}: ${s.fontWeight} ${s.fontSize}/${s.lineHeight} var(--font-${s.family});`)
  .join("\n");

writeFileSync(
  target,
  `/* Генериран файл: не редактирай. Източник: ../design/tokens.json, команда: npm run design */
:root {
  color-scheme: light;
${colors("light")}
${families}
${text}
${plain(t.spacing.tokens)}
${plain(t.radius.tokens)}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
${colors("dark")}
  }
}

:root[data-theme="dark"] {
  color-scheme: dark;
${colors("dark")}
}
`,
);
