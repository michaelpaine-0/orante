# Orante — orante.net

Static site. No build step.

- `index.html` — the nave (landing + free-guide sheet)
- `app/index.html` — the day-by-day Ordo 1962 app (PWA)
- `feeds/*.ics` — calendar layers; regenerate with `node build-feeds.js 2026 2027 2028 2029 --out feeds` (list every year; a single year overwrites the rest)
- `plates/` — images

Hosted on GitHub Pages; `CNAME` points the custom domain.
