import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import { LangProvider } from "./i18n.jsx";
import "./styles.css";

// La pagina arriva già scritta (scripts/prerender.mjs): React la "idrata", cioè ci attacca
// gli eventi senza ridisegnarla. In sviluppo (npm run dev) la pagina è vuota e la disegna.
const lang = document.documentElement.lang === "it" ? "it" : "en";
const root = document.getElementById("root");
const app = (
  <StrictMode>
    <LangProvider lang={lang}>
      <App />
    </LangProvider>
  </StrictMode>
);

if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
