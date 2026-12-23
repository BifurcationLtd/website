import { langOf, texts, useLang } from "../i18n";
import type { Route } from "./+types/about";

export const meta: Route.MetaFunction = ({ location }) => {
  const t = texts[langOf(location.pathname)];
  return [{ title: `${t.about} | ${t.company}` }, { name: "description", content: t.aboutText[0] }];
};

export default function About() {
  const { t } = useLang();
  return (
    <div className="wrap page">
      <h1>{t.about}</h1>
      <div className="prose">
        {t.aboutText.map((text) => <p key={text}>{text}</p>)}
      </div>
      <p><a className="button" href="mailto:office@bifurcation.bg">{t.contact}</a></p>
    </div>
  );
}
