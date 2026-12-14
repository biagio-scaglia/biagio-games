import { useEffect, useRef } from "react";
import { useLang } from "../i18n.jsx";
import { asset } from "../site.js";

// Vespera, la strega di un altro mio progetto in 3D: attraversa il fondo della pagina, ogni
// tanto si ferma a salutare (anche se la tocchi). Lo sprite è una griglia 8x5 di fotogrammi:
// 0-15 il passo di profilo verso destra, 16-19 il braccio che sale, 20-31 la mano che
// saluta, 32 ferma. Le misure seguono l'altezza del riquadro, decisa dal CSS.
// Chi chiede meno movimento la trova ferma in un angolo, che saluta solo con il fumetto.
const COLS = 8;
const ROWS = 5;
const WALK = 16;
const RAISE = 4;
const SWING = 12;
const IDLE = 32;
const STRIDE = 0.0595; // passo per fotogramma, in altezze: così i piedi non scivolano
const SPEED = 0.46; // altezze al secondo
const FPS = 16; // del saluto
const WAVE_TIME = 2.8;

// Il fotogramma del saluto dopo `time` secondi: ferma, alza il braccio, saluta, lo riabbassa.
const waveFrame = (time) => {
  const up = Math.floor((time - 0.2) * FPS);
  const down = Math.floor((WAVE_TIME - 0.2 - time) * FPS);
  if (up < 0 || down < 0) return IDLE;
  if (up < RAISE) return WALK + up;
  if (down < RAISE) return WALK + down;
  return WALK + RAISE + ((up - RAISE) % SWING);
};

export default function Witch() {
  const { t } = useLang();
  const root = useRef(null);
  const body = useRef(null);
  const bubble = useRef(null);
  const greet = useRef(() => {});

  useEffect(() => {
    const el = root.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = () => el.offsetWidth;
    const height = () => el.offsetHeight;
    const view = () => document.documentElement.clientWidth;
    const frame = (n) => {
      const col = ((n % COLS) * 100) / (COLS - 1);
      const row = (Math.floor(n / COLS) * 100) / (ROWS - 1);
      body.current.style.backgroundPosition = `${col}% ${row}%`;
    };
    const say = (on) => bubble.current.classList.toggle("on", on);
    const place = (x, dir) => {
      el.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      body.current.style.transform = dir < 0 ? "scaleX(-1)" : "none";
    };

    if (still) {
      let timer = 0;
      const stand = () => {
        place(view() - width() - 8, 1);
        frame(IDLE);
      };
      greet.current = () => {
        clearTimeout(timer);
        say(true);
        timer = setTimeout(() => say(false), WAVE_TIME * 1000);
      };
      el.style.visibility = "visible";
      stand();
      window.addEventListener("resize", stand);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("resize", stand);
      };
    }

    let state = "wait"; // wait -> walk -> wave -> walk ... -> wait
    let time = 1.5;
    let dir = 1;
    let x = 0;
    let dist = 0;
    let stop = null; // dove fermarsi a salutare in questa traversata
    let last = performance.now();
    let raf = 0;

    const enter = () => {
      const w = width();
      x = dir > 0 ? -w : view();
      stop = (view() - w) * (0.15 + Math.random() * 0.7);
      state = "walk";
      el.style.visibility = "visible";
    };
    const wave = () => {
      state = "wave";
      time = 0;
      stop = null;
    };
    greet.current = () => {
      if (state !== "wave") wave();
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      raf = requestAnimationFrame(loop);
      if (document.documentElement.classList.contains("intro-on")) return;
      if (state === "wait") {
        time -= dt;
        if (time <= 0) enter();
        return;
      }
      if (state === "walk") {
        dist += SPEED * dt;
        x += dir * SPEED * height() * dt;
        frame(Math.floor(dist / STRIDE) % WALK);
        if (stop !== null && (dir > 0 ? x >= stop : x <= stop)) wave();
        else if (x < -width() || x > view()) {
          state = "wait";
          time = 4 + Math.random() * 5;
          dir = -dir;
          el.style.visibility = "hidden";
        }
      } else {
        time += dt;
        const n = waveFrame(time);
        frame(n);
        say(n !== IDLE);
        if (time >= WAVE_TIME) state = "walk";
      }
      place(x, state === "wave" ? 1 : dir);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="witch" ref={root}>
      <div className="witch-body" ref={body} style={{ backgroundImage: `url(${asset("vespera-sprite.webp")})` }} />
      <span className="witch-hi px" ref={bubble} aria-hidden="true">
        {t.witch.hi}
      </span>
      <button type="button" className="witch-hit" aria-label={t.witch.label} onClick={() => greet.current()} />
    </div>
  );
}
