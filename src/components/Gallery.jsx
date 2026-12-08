import { useRef, useState } from "react";
import { asset } from "../site.js";

// La galleria degli screenshot. Le immagini stanno tutte una sopra l'altra nello stesso
// riquadro e cambia solo quale è visibile (dissolvenza breve): niente scorrimento, quindi
// niente scatti. Si cambia con i pulsanti, le miniature, le frecce o trascinando col dito.
export default function Gallery({ shots, label, prev, next }) {
  const [index, setIndex] = useState(0);
  const start = useRef(null);

  const go = (i) => setIndex((i + shots.length) % shots.length);

  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
  };
  const onDown = (e) => { start.current = e.clientX; };
  const onUp = (e) => {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    start.current = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <div className="gallery">
      <div className="frame win">
        <div
          className="stage"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={label}
          onKeyDown={onKey}
          onPointerDown={onDown}
          onPointerUp={onUp}
          onPointerCancel={() => { start.current = null; }}
        >
          {shots.map(([file, title, text], i) => (
            <img
              key={file}
              className={i === index ? "on" : ""}
              src={asset(file)}
              alt={`${title}: ${text}`}
              aria-hidden={i !== index}
              width="960"
              height="540"
              draggable="false"
              decoding="async"
            />
          ))}
        </div>
      </div>
      <div className="caption">
        <div className="caption-text" aria-live="polite">
          <h3>{shots[index][1]}</h3>
          <p>{shots[index][2]}</p>
        </div>
        <div className="pager">
          <button type="button" className="btn" onClick={() => go(index - 1)} aria-label={prev}>◀</button>
          <span className="px">{index + 1} / {shots.length}</span>
          <button type="button" className="btn" onClick={() => go(index + 1)} aria-label={next}>▶</button>
        </div>
      </div>
      <div className="thumbs">
        {shots.map(([file, title], i) => (
          <button type="button" key={file} className={i === index ? "on" : ""} onClick={() => go(i)} aria-label={title} aria-pressed={i === index}>
            <img src={asset(file)} alt="" width="160" height="90" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
