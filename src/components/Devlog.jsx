import { useLang } from "../i18n.jsx";

// Il diario: le tappe vere dei due giochi, dalla prima mappa di Erbalta ad Aletheia.
export default function Devlog() {
  const { t } = useLang();
  const d = t.devlog;
  return (
    <section className="band alt" id="devlog">
      <div className="wrap">
        <div className="head-row">
          <h2>{d.title}</h2>
          <p className="lede">{d.lede}</p>
        </div>
        <ol className="timeline">
          {d.entries.map(([date, game, text]) => (
            <li key={date + text} className={game === "Aletheia" ? "al" : ""}>
              <span className="date px">{date}</span>
              <span className="dot" aria-hidden="true" />
              <div>
                <span className="game px">{game}</span>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
