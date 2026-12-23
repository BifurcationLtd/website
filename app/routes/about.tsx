import { langOf, texts, useLang } from "../i18n";
import type { Route } from "./+types/about";

export const meta: Route.MetaFunction = ({ location }) => {
  const t = texts[langOf(location.pathname)];
  return [{ title: `${t.about} | ${t.company}` }];
};

export default function About() {
  const { t } = useLang();
  return (
    <div className="wrap page">
      <h1>{t.about}</h1>
      <p>{t.aboutText}</p>
    </div>
  );
}
