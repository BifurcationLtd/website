import { expect, test } from "vitest";
import { langOf, otherLangPath } from "./i18n";

test.each([
  ["/", "bg"],
  ["/about", "bg"],
  ["/energy", "bg"],
  ["/en", "en"],
  ["/en/", "en"],
  ["/en/about", "en"],
])("езикът на %s е %s", (path, lang) => {
  expect(langOf(path)).toBe(lang);
});

test.each([
  ["/", "/en"],
  ["/about", "/en/about"],
  ["/en", "/"],
  ["/en/", "/"],
  ["/en/about", "/about"],
])("другият език на %s е %s", (path, other) => {
  expect(otherLangPath(path)).toBe(other);
});
