import { useLocation } from "react-router";

export type Lang = "bg" | "en";

const bg = {
  company: "Бифуркация ЕООД",
  skip: "Към съдържанието",
  mainNav: "Основна навигация",
  theme: "Смени темата",
  home: "Начало",
  about: "За нас",
  headline: "Научен софтуер и анализи, които издържат на проверка",
  lead: "Работим с клиенти в Европа и извън нея, включително по проекти с регулаторни изисквания.",
  description: "Статистическо програмиране, биоинформатика, интеграция на научни системи и киберустойчивост.",
  contact: "Пишете ни",
  servicesTitle: "Какво правим",
  services: [
    { title: "Статистическо програмиране", text: "Програмираме анализи, таблици и графики така, че всеки резултат да може да се проследи до данните." },
    { title: "Биоинформатика", text: "Превръщаме биологични данни в анализи, които могат да се повторят и проверят." },
    { title: "Системна интеграция", text: "Свързваме научни системи, за да минават данните между тях без ръчно преписване." },
    { title: "Киберустойчивост", text: "Помагаме на системите ви да издържат на атаки и сривове и да се възстановяват след тях." },
  ],
  approachTitle: "Как работим",
  approach: [
    { title: "Предлагаме, не само изпълняваме", text: "Ако видим по-добър път, казваме го и обясняваме защо." },
    { title: "Нагаждаме се към вас", text: "Сменяме начина си на работа, когато проектът го изисква." },
    { title: "Използваме най-новите технологии", text: "Следим какво ново се появява и го прилагаме там, където помага на проекта." },
  ],
  closing: "Имате проект? Разкажете ни за него.",
  aboutText: [
    "Бифуркация е консултантска фирма за статистическо програмиране, биоинформатика, интеграция на научни системи и киберустойчивост.",
    "Работим с клиенти в Европа и извън нея. Имаме опит и с проекти, които трябва да отговарят на регулаторни изисквания.",
    "Клиентите ни ценят конструктивните предложения и това, че умеем да сменим начина си на работа според техния.",
    "Името ни идва от точката, в която малка промяна насочва цяла система по нов път.",
  ],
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
  headline: "Scientific software and analysis that stand up to scrutiny",
  lead: "We work with clients in Europe and beyond, including on projects with regulatory requirements.",
  description: "Statistical programming, bioinformatics, scientific systems integration and cyber resilience.",
  contact: "Write to us",
  servicesTitle: "What we do",
  services: [
    { title: "Statistical programming", text: "We program analyses, tables and figures so that every result can be traced back to the data." },
    { title: "Bioinformatics", text: "We turn biological data into analyses that can be repeated and checked." },
    { title: "Systems integration", text: "We connect scientific systems so that data moves between them without manual copying." },
    { title: "Cyber resilience", text: "We help your systems withstand attacks and failures, and recover from them." },
  ],
  approachTitle: "How we work",
  approach: [
    { title: "We suggest, not just deliver", text: "If we see a better way, we say so and explain why." },
    { title: "We adapt to you", text: "We change how we work when the project calls for it." },
    { title: "We use the latest technologies", text: "We follow what is new and apply it where it helps the project." },
  ],
  closing: "Have a project? Tell us about it.",
  aboutText: [
    "Bifurcation is a consultancy in statistical programming, bioinformatics, scientific systems integration and cyber resilience.",
    "We work with clients in Europe and beyond. We also have experience with projects that must meet regulatory requirements.",
    "Our clients value our constructive suggestions and our ability to change how we work to suit theirs.",
    "Our name comes from the point at which a small change sends a whole system down a new path.",
  ],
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
