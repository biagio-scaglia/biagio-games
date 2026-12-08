import { useLang } from "../i18n.jsx";
import { asset } from "../site.js";

const LOVES = ["Persona", "Shin Megami Tensei", "NieR", "Atelier", "Pokémon", "Trails", "Nintendo"];

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section className="band" id="about">
      <div className="wrap about">
        <img className="about-logo" src={asset("logo.png")} alt="" width="216" height="216" loading="lazy" />
        <div>
          <h2>{a.title}</h2>
          <p className="lede">{a.lede}</p>
          <p>{a.p1}</p>
          <div className="chips" aria-label={a.loves}>
            {LOVES.map((l) => <span key={l}>{l}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
