import { useLang } from "../i18n.jsx";
import { asset } from "../site.js";

export default function ComingSoon() {
  const { t } = useLang();
  const a = t.aletheia;
  return (
    <section className="band alt" id="aletheia">
      <div className="wrap">
        <div className="soon">
          <div className="soon-shot win">
            <img src={asset("aletheia.webp")} alt={a.shotAlt} width="960" height="540" loading="lazy" />
            <span className="stamp px">{a.stamp}</span>
          </div>
          <div>
            <span className="tag live">{a.tag}</span>
            <h2>{a.title}</h2>
            <p className="sub px">{a.sub}</p>
            <p>{a.p1}</p>
            <p>{a.p2}</p>
          </div>
        </div>

        <h3 className="already">{a.already}</h3>
        <div className="soon-list">
          {a.list.map(([title, text]) => (
            <div key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="soon-cards">
          {a.cards.map(([file, title, text]) => (
            <figure className="win" key={file}>
              <img src={asset(file)} alt={`${title}: ${text}`} loading="lazy" />
              <figcaption><strong className="px">{title}</strong><span>{text}</span></figcaption>
            </figure>
          ))}
        </div>

        <p className="care">{a.care}</p>
      </div>
    </section>
  );
}
