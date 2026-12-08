# biagio-games

The website for my pixel-art games made in Godot: **Erbalta** (out now) and **Aletheia** (coming soon).

**Live:** https://biagio-scaglia.github.io/biagio-games/ · Italian version at [/it/](https://biagio-scaglia.github.io/biagio-games/it/)

**Play Erbalta:** https://biagio-scaglia.itch.io/erbalta

## What's inside

- An intro where a moon rises, opens its eye and stares at you. It plays once per session and is skipped for reduced motion and for crawlers.
- A moon in the hero that follows your cursor and blinks.
- A screenshot gallery for Erbalta that crossfades and supports swipe and the arrow keys, plus clips and the devlog.
- English first, with an Italian version.
- Prerendered HTML for both languages, with canonical and hreflang links, Open Graph tags, JSON-LD, a sitemap and robots.txt.

## Develop

```sh
npm install
npm run dev      # local dev server
npm run build    # client build + SSR prerender into dist/
npm run preview  # serve dist/ at /biagio-games/
```

`BASE_PATH` changes the base path (default `/biagio-games/`).

## Deploy

Every push to `main` builds and publishes to GitHub Pages through `.github/workflows/deploy.yml`. In the repo settings, under Pages, the source must be set to **GitHub Actions**.

## Stack

React 19, Vite 6, plain CSS, and `react-dom/server` for prerendering.
