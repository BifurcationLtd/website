import { useLocation } from "react-router";

export type Lang = "bg" | "en";

const bg = {
  company: "Бифуркация ЕООД",
  skip: "Към съдържанието",
  mainNav: "Основна навигация",
  theme: "Смени темата",
  home: "Начало",
  about: "За нас",
  lead: "Консултантска дейност в статистическото програмиране, биоинформатиката и науката за данните.",
  contactBefore: "За повече информация ",
  contactLink: "се свържете с нас",
  aboutText: "За този сайт",
  notFound: "Страницата не е намерена",
  error: "Нещо се обърка",
  backHome: "Към началната страница",
};

const en: typeof bg = {
  company: "Bifurcation Ltd.",
  skip: "Skip to content",
  mainNav: "Main navigation",
  theme: "Switch theme",
  home: "Home",
  about: "About",
  lead: "Statistical programming, bioinformatics and data science consultancy.",
  contactBefore: "For more information ",
  contactLink: "contact us",
  aboutText: "About this site",
  notFound: "Page not found",
  error: "Something went wrong",
  backHome: "Back to the home page",
};

export const texts = { bg, en };

/** Езикът идва само от адреса: /en и всичко под него е английски. */
export function langOf(pathname: string): Lang {
  return /^\/en(\/|$)/.test(pathname) ? "en" : "bg";
}

/** Адресът на страница на даден език; path е българският адрес, напр. "/about". */
export function localPath(lang: Lang, path: string) {
  return lang === "bg" ? path : `/en${path === "/" ? "" : path}`;
}

/** Същата страница на другия език. */
export function otherLangPath(pathname: string) {
  return langOf(pathname) === "en"
    ? pathname.replace(/^\/en\/?/, "/")
    : localPath("en", pathname);
}

export function useLang() {
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  return { lang, t: texts[lang], pathname };
}
