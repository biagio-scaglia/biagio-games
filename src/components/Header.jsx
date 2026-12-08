import { useEffect, useState } from "react";
import { useLang } from "../i18n.jsx";
import { asset, langPath } from "../site.js";

const IDS = ["erbalta", "aletheia", "devlog", "contact"];

// La barra in alto: il logo, le voci del menu e la lingua. Il cuore sta davanti alla
// sezione che si sta guardando, come il cursore di un menu di pausa. EN e IT sono link
// veri alle due pagine (con hreflang), e portano con sé la sezione in cui ti trovi.
export default function Header() {
  const { t, lang } = useLang();
  const [active, setActive] = useState("");

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, []);

  const keepHash = (e) => {
    if (location.hash) e.currentTarget.href = e.currentTarget.getAttribute("href") + location.hash;
  };

  return (
    <header className="top">
      <a className="brand" href="#top">
        <img src={asset("logo.png")} alt="" width="40" height="40" />
        <span>Biagio Scaglia</span>
      </a>
      <nav aria-label={t.navLabel}>
        <ul className="menu">
          {IDS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? "on" : ""}>{t.nav[id]}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="lang" aria-label={t.langLabel}>
        {[["en", "English"], ["it", "Italiano"]].map(([l, name]) => (
          <a key={l} href={langPath(l)} hrefLang={l} lang={l} aria-current={lang === l ? "page" : undefined} title={name} onClick={keepHash}>
            {l.toUpperCase()}
          </a>
        ))}
      </div>
    </header>
  );
}
