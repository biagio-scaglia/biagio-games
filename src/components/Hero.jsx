import NightSky from "./NightSky.jsx";
import MoonEye from "./MoonEye.jsx";
import { useLang } from "../i18n.jsx";

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;
  return (
    <section className="hero" id="top">
      <NightSky />
      <div className="hero-in">
        <div className="hero-text">
          <p className="handle px">{h.handle}</p>
          <h1>Biagio Scaglia</h1>
          <p className="cls px">{h.title}</p>
          <p className="hero-p">{h.text}</p>
          <div className="cmds">
            <a className="btn main" href="https://biagio-scaglia.itch.io/erbalta">{h.play}</a>
            <a className="btn" href="#aletheia">{h.soon}</a>
          </div>
        </div>
        <MoonEye alt={h.moonAlt} />
      </div>
      <dl className="stats">
        {h.stats.map(([n, label]) => (
          <div key={label}>
            <dt className="px">{n}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
