import { langOf, texts, useLang } from "../i18n";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = ({ location }) => {
  const t = texts[langOf(location.pathname)];
  return [{ title: t.company }, { name: "description", content: `${t.lead} ${t.description}` }];
};

export default function Home() {
  const { t } = useLang();
  const contact = <a className="button" href="mailto:office@bifurcation.bg">{t.contact}</a>;
  return (
    <>
      <div className="wrap hero">
        <div className="hero-text">
          <h1>{t.headline}</h1>
          <p className="lead">{t.lead}</p>
          <p>{contact}</p>
        </div>
      </div>
      <section className="wrap section" aria-labelledby="services">
        <h2 id="services">{t.servicesTitle}</h2>
        <ul className="cards">
          {t.services.map(({ title, text }) => (
            <li key={title}><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </section>
      <section className="wrap section" aria-labelledby="approach">
        <h2 id="approach">{t.approachTitle}</h2>
        <ul className="cards cards-3">
          {t.approach.map(({ title, text }) => (
            <li key={title}><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </section>
      <section className="wrap section closing">
        <h2>{t.closing}</h2>
        <p>{contact}</p>
      </section>
    </>
  );
}
