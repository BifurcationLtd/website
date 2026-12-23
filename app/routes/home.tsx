import { Mark } from "../components/Mark";
import { langOf, texts, useLang } from "../i18n";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = ({ location }) => {
  const t = texts[langOf(location.pathname)];
  return [{ title: t.company }, { name: "description", content: t.lead }];
};

export default function Home() {
  const { t } = useLang();
  return (
    <div className="wrap hero">
      <div className="hero-text">
        <h1>{t.company}</h1>
        <p className="lead">{t.lead}</p>
        <p>{t.contactBefore}<a href="mailto:office@bifurcation.bg">{t.contactLink}</a>.</p>
      </div>
      <Mark />
    </div>
  );
}
