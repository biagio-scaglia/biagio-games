import { createContext, useContext } from "react";
import { content } from "./content.js";

// La lingua della pagina. Ogni lingua ha il suo indirizzo (inglese in /, italiano in /it/),
// così Google indicizza tutte e due; la lingua arriva dalla pagina generata, non dal browser.
const LangContext = createContext(null);

export function LangProvider({ lang, children }) {
  return <LangContext.Provider value={{ lang, t: content[lang] }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
