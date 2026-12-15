// Dopo il build: scrive le pagine finali, già piene di testo, una per lingua
// (dist/index.html in inglese, dist/it/index.html in italiano), con tutto quello che serve
// ai motori di ricerca e ai social: title, description, canonical, hreflang, Open Graph,
// Twitter, dati strutturati JSON-LD. Poi scrive sitemap.xml, robots.txt e la pagina 404.
//
//   npm run build   (lancia vite build, il build SSR e questo script)
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const ssrEntry = resolve(root, "dist-ssr", "entry-server.js");
const { render, content, SITE_URL, LINKS } = await import(pathToFileURL(ssrEntry).href);

const today = new Date();
const lastmod = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const url = { en: SITE_URL, it: `${SITE_URL}it/` };
const template = readFileSync(resolve(dist, "index.html"), "utf8");
const OG_IMAGE = `${SITE_URL}og-image.png`;
const AUTHOR = `${SITE_URL}#biagio-scaglia`;
const BASE = new URL(SITE_URL).pathname; // /biagio-games/: per i file dello stesso sito

const jsonLd = (lang) => {
  const m = content[lang].meta;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": AUTHOR,
        name: "Biagio Scaglia",
        alternateName: ["biagigio", "biagigio.exe"],
        url: SITE_URL,
        image: `${SITE_URL}icon-512.png`,
        jobTitle: lang === "it" ? "Sviluppatore di videogiochi e software" : "Game and software developer",
        homeLocation: { "@type": "Place", name: "Bari, Italy" },
        knowsAbout: ["Godot Engine", "GDScript", "Pixel art", "Game development", "RPG", "React", "UX/UI design"],
        sameAs: [LINKS.github, LINKS.linkedin, LINKS.blog, LINKS.itchProfile, LINKS.portfolio, LINKS.fiverr],
        potentialAction: { "@type": "DonateAction", name: "Donate to Biagio Scaglia via PayPal", target: LINKS.paypal },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        name: "Biagio Scaglia: games",
        url: SITE_URL,
        inLanguage: ["en", "it"],
        author: { "@id": AUTHOR },
        publisher: { "@id": AUTHOR },
      },
      {
        "@type": "WebPage",
        "@id": `${url[lang]}#page`,
        url: url[lang],
        name: m.title,
        description: m.description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}#website` },
        about: [{ "@id": `${SITE_URL}#erbalta` }, { "@id": `${SITE_URL}#aletheia` }],
        primaryImageOfPage: OG_IMAGE,
        dateModified: lastmod,
      },
      {
        "@type": "VideoGame",
        "@id": `${SITE_URL}#erbalta`,
        name: "Erbalta",
        alternateName: ["Erbalta: One More Dawn", "Erbalta, un'alba ancora"],
        description: m.erbalta,
        url: LINKS.itch,
        sameAs: [LINKS.itch, LINKS.erbaltaRepo],
        image: `${SITE_URL}assets/erbalta-header.webp`,
        screenshot: ["titolo", "castello", "villaggio", "battaglia", "boss"].map((f) => `${SITE_URL}assets/erbalta-${f}.webp`),
        author: { "@id": AUTHOR },
        creator: { "@id": AUTHOR },
        genre: ["Role-playing game", "Turn-based RPG", "Pixel art"],
        gamePlatform: ["Windows", "Linux", "Web browser"],
        playMode: "SinglePlayer",
        inLanguage: ["en", "it"],
        applicationCategory: "Game",
        keywords: "pixel art RPG, Godot, turn-based battles, Return by Death, indie game",
      },
      {
        "@type": "VideoGame",
        "@id": `${SITE_URL}#aletheia`,
        name: "Aletheia",
        alternateName: "Aletheia: Death is a Lie",
        description: m.aletheia,
        url: `${url[lang]}#aletheia`,
        image: `${SITE_URL}assets/aletheia.webp`,
        author: { "@id": AUTHOR },
        creator: { "@id": AUTHOR },
        genre: ["Action RPG", "Pixel art"],
        playMode: "SinglePlayer",
        applicationCategory: "Game",
        creativeWorkStatus: "In development",
      },
    ],
  };
};

const head = (lang) => {
  const m = content[lang].meta;
  const other = lang === "en" ? "it" : "en";
  return [
    `<meta name="description" content="${esc(m.description)}">`,
    `<meta name="author" content="Biagio Scaglia">`,
    `<meta name="robots" content="index, follow, max-image-preview:large">`,
    `<meta name="theme-color" content="#110d16">`,
    `<link rel="canonical" href="${url[lang]}">`,
    `<link rel="alternate" hreflang="en" href="${url.en}">`,
    `<link rel="alternate" hreflang="it" href="${url.it}">`,
    `<link rel="alternate" hreflang="x-default" href="${url.en}">`,
    `<link rel="author" href="${LINKS.blog}">`,
    `<link rel="icon" type="image/png" sizes="64x64" href="${BASE}assets/favicon.png">`,
    `<link rel="apple-touch-icon" href="${BASE}apple-touch-icon.png">`,
    `<link rel="manifest" href="${BASE}site.webmanifest">`,
    `<link rel="preload" as="image" href="${BASE}assets/moon-base.png" fetchpriority="high">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Biagio Scaglia">`,
    `<meta property="og:title" content="${esc(m.ogTitle)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${url[lang]}">`,
    `<meta property="og:locale" content="${m.locale}">`,
    `<meta property="og:locale:alternate" content="${content[other].meta.locale}">`,
    `<meta property="og:image" content="${OG_IMAGE}">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(m.ogAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(m.ogTitle)}">`,
    `<meta name="twitter:description" content="${esc(m.description)}">`,
    `<meta name="twitter:image" content="${OG_IMAGE}">`,
    `<meta name="twitter:image:alt" content="${esc(m.ogAlt)}">`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(lang)).replace(/</g, "\\u003c")}</script>`,
  ].join("\n");
};

const page = (lang, body, title, extraHead = head(lang)) =>
  template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace("<!--seo-head-->", extraHead)
    .replace("<!--app-html-->", body);

for (const lang of ["en", "it"]) {
  const file = lang === "en" ? resolve(dist, "index.html") : resolve(dist, "it", "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(lang, render(lang), content[lang].meta.title));
  console.log("prerendered", lang, "→", file.replace(root, "."));
}

// 404: GitHub Pages la mostra per ogni indirizzo che non esiste
const m = content.en.meta, mi = content.it.meta;
const notFound = `<main class="band" style="min-height:70vh;display:grid;place-content:center;text-align:center;gap:16px">
<img src="${BASE}assets/logo.png" alt="" width="160" height="160" style="margin:0 auto;border-radius:50%">
<h1>404</h1><p class="lede">${esc(m.notFoundText)}</p><p class="lede" lang="it">${esc(mi.notFoundText)}</p>
<p><a class="btn main" href="${BASE}">Home</a></p></main>`;
writeFileSync(
  resolve(dist, "404.html"),
  template
    .replace(/<title>.*?<\/title>/, `<title>404 · ${esc(m.notFound)} · Biagio Scaglia</title>`)
    .replace("<!--seo-head-->", `<meta name="robots" content="noindex">\n<link rel="icon" type="image/png" href="${BASE}assets/favicon.png">`)
    .replace(/<div id="root"><!--app-html--><\/div>/, notFound)
    .replace(/<script type="module"[^>]*><\/script>/, "")
    .replace(/<script>\s*\/\* l'intro[\s\S]*?<\/script>\s*/, "")
);

// sitemap con le due lingue collegate tra loro
const alt = Object.entries(url).map(([l, u]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>`).join("\n") +
  `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url.en}"/>`;
writeFileSync(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${Object.values(url).map((u) => `  <url>
    <loc>${u}</loc>
    <lastmod>${lastmod}</lastmod>
${alt}
    <image:image><image:loc>${OG_IMAGE}</image:loc></image:image>
    <image:image><image:loc>${SITE_URL}assets/erbalta-header.webp</image:loc></image:image>
    <image:image><image:loc>${SITE_URL}assets/aletheia.webp</image:loc></image:image>
  </url>`).join("\n")}
</urlset>
`
);
writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);

rmSync(resolve(root, "dist-ssr"), { recursive: true, force: true });
console.log("sitemap.xml, robots.txt, 404.html written");
