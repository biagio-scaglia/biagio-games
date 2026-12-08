import Gallery from "./Gallery.jsx";
import { useLang } from "../i18n.jsx";
import { asset } from "../site.js";

const FILES = ["titolo", "castello", "villaggio", "biblioteca", "bosco", "battaglia", "boss", "galleria"];
const CLIPS = ["erbalta-combattimento.gif", "erbalta-congedo.gif"];
const ITCH = "https://biagio-scaglia.itch.io/erbalta";

export default function Erbalta() {
  const { t } = useLang();
  const e = t.erbalta;
  const shots = FILES.map((f, i) => [`erbalta-${f}.webp`, ...e.shots[i]]);

  return (
    <section className="band" id="erbalta">
      <div className="wrap">
        <div className="banner win">
          <img src={asset("erbalta-header.webp")} alt={e.bannerAlt} width="1600" height="400" />
        </div>
        <div className="intro">
          <div>
            {e.tags.map((tag, i) => <span key={tag} className={i === 0 ? "tag live" : "tag"}>{tag}</span>)}
            <h2>{e.title}</h2>
          </div>
          <div>
            <p className="lede">{e.lede}</p>
            <div className="play-row">
              <a className="btn main big" href={ITCH}>{e.itch}</a>
            </div>
            <dl className="facts">
              {e.facts.map(([n, l]) => (
                <div key={l}><dt className="px">{n}</dt><dd>{l}</dd></div>
              ))}
            </dl>
          </div>
        </div>

        <Gallery shots={shots} label={e.galleryLabel} prev={e.prev} next={e.next} />

        <div className="features">
          {e.features.map(([title, text]) => (
            <div className="feature" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="clips">
          {CLIPS.map((file, i) => (
            <figure className="win" key={file}>
              <img src={asset(file)} alt={e.clips[i][0]} loading="lazy" />
              <figcaption>{e.clips[i][1]}</figcaption>
            </figure>
          ))}
        </div>

        <div className="cta win">
          <div>
            <h3>{e.codeTitle}</h3>
            <p>{e.codeText}</p>
            <p className="note">{e.note}</p>
          </div>
          <div className="cta-btns">
            <a className="btn main" href={ITCH}>{e.itch}</a>
            <a className="btn" href="https://github.com/biagio-scaglia/let-s-learn-godot-">{e.codeBtn}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
