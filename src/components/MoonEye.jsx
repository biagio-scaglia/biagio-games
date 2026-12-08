import { useEffect, useRef } from "react";
import { asset } from "../site.js";

// Il logo che guarda: la luna (moon-base.png, l'occhio vuoto), l'iride (moon-iris.png) che
// si sposta verso il cursore a scatti di un pixel, e la palpebra che ogni tanto sbatte.
// Tutti i livelli sono 72x72 sulla stessa griglia del logo; l'occhio sta nelle righe 31-43.
const GRID = 72;
const EYE = { cx: 35, cy: 37, top: 31, rows: 13 };
const MAX_X = 3;
const MAX_Y = 1;
const BLINK = [4, 8, 13, 13, 8, 4, 0];
const MASK = { WebkitMaskImage: `url(${asset("moon-eye-mask.png")})`, maskImage: `url(${asset("moon-eye-mask.png")})` };

export default function MoonEye({ alt }) {
  const box = useRef(null);
  const iris = useRef(null);
  const lid = useRef(null);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = "";

    const look = (px, py) => {
      const r = box.current.getBoundingClientRect();
      const ex = r.left + (r.width * EYE.cx) / GRID;
      const ey = r.top + (r.height * EYE.cy) / GRID;
      const dx = px - ex, dy = py - ey;
      const d = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, d / (r.width * 0.9));
      const x = Math.round((dx / d) * MAX_X * reach);
      const y = Math.round((dy / d) * MAX_Y * Math.min(1, reach * 2));
      const tr = `translate(${(x * 100) / GRID}%, ${(y * 100) / GRID}%)`;
      if (tr !== last) {
        iris.current.style.transform = tr;
        last = tr;
      }
    };
    const onMove = (e) => look(e.clientX, e.clientY);
    window.addEventListener("pointermove", onMove, { passive: true });

    const setLid = (rows) => {
      const top = (EYE.top * 100) / GRID;
      const bottom = 100 - ((EYE.top + rows) * 100) / GRID;
      lid.current.style.clipPath = rows ? `inset(${top}% 0 ${bottom}% 0)` : "inset(0 0 100% 0)";
    };
    setLid(0);

    let timer = 0;
    const blink = () => {
      let i = 0;
      const step = () => {
        setLid(BLINK[i]);
        i += 1;
        if (i < BLINK.length) timer = setTimeout(step, 45);
        else timer = setTimeout(blink, 2600 + Math.random() * 4200);
      };
      step();
    };
    if (!still) timer = setTimeout(blink, 1800);

    return () => {
      window.removeEventListener("pointermove", onMove);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="moon" ref={box} role="img" aria-label={alt}>
      <img src={asset("moon-base.png")} alt="" width="72" height="72" />
      <div className="eye" style={MASK}>
        <img ref={iris} src={asset("moon-iris.png")} alt="" width="72" height="72" />
      </div>
      <div className="lid" ref={lid} style={MASK} />
    </div>
  );
}
