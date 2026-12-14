import { useEffect, useRef } from "react";
import { useLang } from "../i18n.jsx";
import { asset } from "../site.js";

// Vespera, la strega di un altro mio progetto in 3D: attraversa il fondo della pagina, ogni
// tanto si ferma a salutare (anche se la tocchi). Lo sprite è una striscia di 15 fotogrammi
// 72x96: 0-7 il passo di profilo verso destra, 8-13 il saluto di fronte, 14 ferma.
// Chi chiede meno movimento la trova ferma in un angolo, che saluta solo con il fumetto.
const W = 72;
const STRIDE = 11.4; // pixel dello sprite per fotogramma: così i piedi non scivolano
const SPEED = 45; // pixel dello sprite al secondo
const WAVE_TIME = 2.4;

export default function Witch() {
  const { t } = useLang();
  const root = useRef(null);
  const body = useRef(null);
  const bubble = useRef(null);
  const greet = useRef(() => {});

  useEffect(() => {
    const el = root.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scale = () => Number(getComputedStyle(el).getPropertyValue("--s")) || 1;
    const view = () => document.documentElement.clientWidth;
    const frame = (n) => {
      body.current.style.backgroundPosition = `${-n * W * scale()}px 0`;
    };
    const say = (on) => bubble.current.classList.toggle("on", on);
    const place = (x, dir) => {
      el.style.transform = `translateX(${Math.round(x)}px)`;
      body.current.style.transform = dir < 0 ? "scaleX(-1)" : "none";
    };

    if (still) {
      let timer = 0;
      const stand = () => {
        place(view() - W * scale() - 8, 1);
        frame(14);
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
      const w = W * scale();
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
      const s = scale();
      if (state === "wait") {
        time -= dt;
        if (time <= 0) enter();
        return;
      }
      if (state === "walk") {
        dist += SPEED * dt;
        x += dir * SPEED * s * dt;
        frame(Math.floor(dist / STRIDE) % 8);
        if (stop !== null && (dir > 0 ? x >= stop : x <= stop)) wave();
        else if (x < -W * s || x > view()) {
          state = "wait";
          time = 4 + Math.random() * 5;
          dir = -dir;
          el.style.visibility = "hidden";
        }
      } else {
        time += dt;
        // un attimo ferma, poi la mano va su e giù, poi di nuovo ferma e riparte
        const waving = time > 0.25 && time < WAVE_TIME - 0.35;
        frame(waving ? 8 + (Math.floor((time - 0.25) * 10) % 6) : 14);
        say(waving);
        if (time >= WAVE_TIME) state = "walk";
      }
      place(x, state === "wave" ? 1 : dir);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="witch" ref={root}>
      <div className="witch-body" ref={body} style={{ backgroundImage: `url(${asset("vespera-sprite.png")})` }} />
      <span className="witch-hi px" ref={bubble} aria-hidden="true">
        {t.witch.hi}
      </span>
      <button type="button" className="witch-hit" aria-label={t.witch.label} onClick={() => greet.current()} />
    </div>
  );
}
