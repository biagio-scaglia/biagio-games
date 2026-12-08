import { useEffect, useRef } from "react";

// Il cielo dietro al logo: lo stesso nero viola del logo (così la sua cornice sparisce),
// stelle a pixel che brillano piano e tre file di colline in fondo, con la casetta dalla
// finestra accesa. Senza animazione se il sistema chiede meno movimento.
const SKY = "#110d16";

export default function NightSky() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const cx = cv.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [], W = 0, H = 0, S = 4, raf = 0, seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const snap = (v) => Math.round(v / S) * S;
    const ridge = (y0, amp, f, ph) => (x) =>
      y0 + Math.sin(x * f + ph) * amp + Math.sin(x * f * 2.7 + ph * 2) * amp * 0.35;

    const draw = (t) => {
      cx.fillStyle = SKY;
      cx.fillRect(0, 0, W, H);
      for (const s of stars) {
        const a = still ? s.a : s.a * (0.5 + 0.5 * Math.sin((t / 1100) * s.v + s.p));
        cx.fillStyle = s.c ? `rgba(196,186,232,${a})` : `rgba(245,230,196,${a})`;
        cx.fillRect(s.x, s.y, s.z, s.z);
        if (s.z > S) {
          // le stelle grandi hanno la croce, come nel logo
          cx.fillRect(s.x - S, s.y + S / 2, s.z + S * 2, S);
          cx.fillRect(s.x + S / 2, s.y - S, S, s.z + S * 2);
        }
      }
      const layers = [
        [H * 0.86, H * 0.03, 0.004, 1, "#2e1e46"],
        [H * 0.91, H * 0.025, 0.007, 3, "#1f1530"],
        [H * 0.96, H * 0.02, 0.011, 5, "#160f20"],
      ];
      layers.forEach(([y0, amp, f, ph, col], i) => {
        const r = ridge(y0, amp, f, ph);
        cx.fillStyle = col;
        for (let x = 0; x < W; x += S) {
          const y = snap(r(x));
          cx.fillRect(x, y, S, H - y);
        }
        if (i === 1) {
          const hx = snap(W * 0.12), hy = snap(r(hx));
          const hw = S * 9, hh = S * 6;
          cx.fillRect(hx, hy - hh, hw, hh);
          for (let k = 0; k < 5; k++) cx.fillRect(hx - S + k * S, hy - hh - S * (k + 1), hw + S * 2 - k * S * 2, S);
          cx.fillStyle = "rgba(255,204,89,.16)";
          cx.fillRect(hx - S * 2, hy - hh - S, hw + S * 4, hh + S);
          cx.fillStyle = "#ffcc59";
          cx.fillRect(hx + S * 3, hy - hh + S * 2, S * 3, S * 3);
        }
      });
    };

    const loop = (t) => {
      draw(t);
      if (!still) raf = requestAnimationFrame(loop);
    };
    const size = () => {
      const r = cv.getBoundingClientRect();
      W = cv.width = Math.round(r.width);
      H = cv.height = Math.round(r.height);
      S = W < 700 ? 3 : 4;
      seed = 7;
      stars = Array.from({ length: Math.round((W * H) / 3800) }, () => ({
        x: snap(rnd() * W), y: snap(rnd() * H * 0.82), z: rnd() < 0.06 ? S * 2 : S,
        a: 0.3 + rnd() * 0.6, v: 0.5 + rnd() * 1.5, p: rnd() * 6, c: rnd() < 0.4,
      }));
      cancelAnimationFrame(raf);
      loop(performance.now());
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
