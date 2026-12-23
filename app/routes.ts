import { index, layout, prefix, route, type RouteConfig } from "@react-router/dev/routes";

// Едни и същи страници за двата езика; id трябва да е различно за всеки.
const pages = (lang: "bg" | "en") => [
  layout("routes/site.tsx", { id: `${lang}/site` }, [
    index("routes/home.tsx", { id: `${lang}/home` }),
    route("about", "routes/about.tsx", { id: `${lang}/about` }),
    route("*", "routes/not-found.tsx", { id: `${lang}/not-found` }),
  ]),
];

export default [...pages("bg"), ...prefix("en", pages("en"))] satisfies RouteConfig;
