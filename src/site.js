// Dove vive il sito. SITE_URL serve a canonical, hreflang, sitemap e anteprime social:
// se il sito cambia indirizzo, si cambia qui (e BASE_PATH in vite.config.js).
export const SITE_URL = "https://biagio-scaglia.github.io/biagio-games/";

export const LINKS = {
  itch: "https://biagio-scaglia.itch.io/erbalta",
  itchProfile: "https://biagio-scaglia.itch.io/",
  erbaltaRepo: "https://github.com/biagio-scaglia/let-s-learn-godot-",
  github: "https://github.com/biagio-scaglia",
  linkedin: "https://www.linkedin.com/in/biagio-scaglia",
  fiverr: "https://www.fiverr.com/biagio_scaglia",
  paypal: "https://paypal.me/BiagioScaglia",
  blog: "https://biagiocyberspace.it",
  portfolio: "https://biagio-scaglia.github.io/",
};

// Il percorso di un file in public/assets, giusto sia in / che in /it/.
export const asset = (file) => `${import.meta.env.BASE_URL}assets/${file}`;

// La pagina di una lingua: l'inglese sta nella radice, l'italiano in /it/.
export const langPath = (lang) => `${import.meta.env.BASE_URL}${lang === "it" ? "it/" : ""}`;
