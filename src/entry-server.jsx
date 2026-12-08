import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { LangProvider } from "./i18n.jsx";
import { content } from "./content.js";

// Usato solo da scripts/prerender.mjs al momento del build: scrive l'HTML di una lingua.
export function render(lang) {
  return renderToString(
    <LangProvider lang={lang}>
      <App />
    </LangProvider>
  );
}

export { content };
export { SITE_URL, LINKS } from "./site.js";
