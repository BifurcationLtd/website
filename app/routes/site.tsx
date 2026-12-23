import { Link, NavLink, Outlet } from "react-router";
import { Mark } from "../components/Mark";
import { Backdrop } from "../components/Backdrop";
import { toggleTheme } from "../components/theme";
import { localPath, otherLangPath, useLang } from "../i18n";

/** Общата рамка на страниците: заглавна лента и футър. */
export default function Site() {
  const { lang, t, pathname } = useLang();
  const other = lang === "bg" ? "en" : "bg";
  // Хостингът може да добави наклонена черта (/en/), а NavLink с end не я приема.
  const isHome = pathname === "/" || /^\/en\/?$/.test(pathname);
  return (
    <>
      <Backdrop />
      <header className="site-header">
        <a className="skip-link" href="#main">{t.skip}</a>
        <div className="wrap">
          <Link className="wordmark" to={localPath(lang, "/")}>
            <Mark />
            {t.company}
          </Link>
          <nav aria-label={t.mainNav}>
            <Link to={localPath(lang, "/")} aria-current={isHome ? "page" : undefined}>{t.home}</Link>
            <NavLink to={localPath(lang, "/about")}>{t.about}</NavLink>
          </nav>
          <div className="site-tools">
            <Link
              to={otherLangPath(pathname)}
              lang={other}
              hrefLang={other}
              aria-label={other === "en" ? "EN, English" : "BG, български"}
            >
              {other.toUpperCase()}
            </Link>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={t.theme}
              title={t.theme}
            >
              {/* Font Awesome Free 6: circle-half-stroke (CC BY 4.0) */}
              <svg viewBox="0 0 512 512" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M448 256c0-106-86-192-192-192V448c106 0 192-86 192-192zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="site-footer">
        <div className="wrap">
          <a href="https://creativecommons.org/licenses/by/2.0/">© 2026 {t.company}</a>
          <a href="mailto:office@bifurcation.bg">office@bifurcation.bg</a>
        </div>
      </footer>
    </>
  );
}
