import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import { Backdrop } from "./components/Backdrop";
import { themeScript } from "./components/theme";
import { localPath, useLang } from "./i18n";
import "./styles/global.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
];

// __spa-fallback.html е един за всички адреси, затова езикът му се поправя тук.
const langScript = `if(/^\\/en(\\/|$)/.test(location.pathname))document.documentElement.lang="en"`;

export function Layout({ children }: { children: ReactNode }) {
  const { lang } = useLang();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: `${themeScript};${langScript}` }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  // Фонът е тук, а не в site.tsx: всеки език има своя рамка и смяната му би го създала наново.
  return (
    <>
      <Backdrop />
      <Outlet />
    </>
  );
}

export function HydrateFallback() {
  return null;
}

export function ErrorBoundary() {
  const { lang, t } = useLang();
  return (
    <main className="wrap page">
      <title>{`${t.error} | ${t.company}`}</title>
      <h1>{t.error}</h1>
      <p><a href={localPath(lang, "/")}>{t.backHome}</a></p>
    </main>
  );
}
