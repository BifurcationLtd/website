import { Link } from "react-router";
import { localPath, useLang } from "../i18n";

export default function NotFound() {
  const { lang, t } = useLang();
  return (
    <div className="wrap page">
      <title>{`${t.notFound} | ${t.company}`}</title>
      <h1>{t.notFound}</h1>
      <p><Link to={localPath(lang, "/")}>{t.backHome}</Link></p>
    </div>
  );
}
