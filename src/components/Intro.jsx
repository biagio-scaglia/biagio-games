import { useCallback, useEffect, useRef, useState } from "react";
import NightSky from "./NightSky.jsx";
import { useLang } from "../i18n.jsx";
import { asset } from "../site.js";

// L'ingresso nel sito, come l'intro dello studio nei giochi: il cielo si accende, la luna
// sale con l'occhio chiuso, lo apre, si guarda intorno e ti fissa; poi il nome e "premi un
// tasto". Un tasto o un tocco (anche prima) ti fa entrare: la luna ti viene addosso.
// Parte solo se lo script nel <head> ha messo html.intro-on (una volta per sessione, mai
// per chi chiede meno movimento, mai per i crawler): l'HTML per Google resta il sito.
const GRID = 72;
const EYE_TOP = 31;
const OPEN = [13, 10, 6, 3, 0];
const LOOK = [[-3, 0], [-3, 0], [0, 0], [3, 0], [3, 0], [0, 0]];
const MASK = { WebkitMaskImage: `url(${asset("moon-eye-mask.png")})`, maskImage: `url(${asset("moon-eye-mask.png")})` };
const lidClip = (rows) =>
  rows ? `inset(${(EYE_TOP * 100) / GRID}% 0 ${100 - ((EYE_TOP + rows) * 100) / GRID}% 0)` : "inset(0 0 100% 0)";

export default function Intro() {
  const { t } = useLang();
  const [phase, setPhase] = useState("off");
  const [lid, setLid] = useState(13);
  const [look, setLook] = useState([0, 0]);
  const timers = useRef([]);
  const leaving = useRef(false);

  const later = (ms, fn) => timers.current.push(setTimeout(fn, ms));

  const enter = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setLid(0);
    setPhase("exit");
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {
      /* va bene lo stesso */
    }
    later(900, () => {
      document.documentElement.classList.remove("intro-on");
      setPhase("done");
    });
  }, []);

  useEffect(() => {
    if (!document.documentElement.classList.contains("intro-on")) return;
    setPhase("dark");
    later(250, () => setPhase("rise"));
    OPEN.forEach((rows, i) => later(1700 + i * 70, () => setLid(rows)));
    LOOK.forEach((xy, i) => later(2200 + i * 260, () => setLook(xy)));
    later(2200 + LOOK.length * 260, () => setPhase("title"));
    later(2200 + LOOK.length * 260 + 900, () => setPhase("prompt"));
    later(11000, enter);
    const onKey = (e) => {
      if (e.key === "Tab") return;
      e.preventDefault();
      enter();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      timers.current.forEach(clearTimeout);
    };
  }, [enter]);

  if (phase === "off" || phase === "done") return null;

  const touch = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
  const shown = (p) => ["title", "prompt", "exit"].includes(phase) && (p !== "prompt" || phase !== "title");

  return (
    <div className={`gate is-${phase}`} role="dialog" aria-modal="true" aria-label={t.intro.label} onPointerDown={enter}>
      <NightSky />
      <div className="gate-stage">
        <div className="gate-moon">
          <img src={asset("moon-base.png")} alt="" width="72" height="72" />
          <div className="eye" style={MASK}>
            <img src={asset("moon-iris.png")} alt="" width="72" height="72" style={{ transform: `translate(${(look[0] * 100) / GRID}%, ${(look[1] * 100) / GRID}%)` }} />
          </div>
          <div className="lid" style={{ ...MASK, clipPath: lidClip(lid) }} />
        </div>
        <p className={`gate-name px${shown("name") ? " on" : ""}`}>BIAGIO SCAGLIA</p>
        <p className={`gate-handle px${shown("name") ? " on" : ""}`}>&gt; biagigio.exe_</p>
        <button type="button" className={`gate-enter px${shown("prompt") ? " on" : ""}`} onClick={enter} autoFocus>
          {touch ? t.intro.tap : t.intro.press}
        </button>
      </div>
    </div>
  );
}
