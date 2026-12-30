# Tech context

| Layer | Choice |
|---|---|
| Framework | Astro (static output, `build.format: 'file'`) |
| UI | React 19 via `@astrojs/react` - tab components only, hydrated with `client:load` |
| Language | TypeScript for data/config/components; `.astro` for pages/layout |
| Styling | Plain CSS in `public/assets/css/` (Dimension template `main.css` + `custom.css` / `index.css`) |
| Legacy JS | jQuery-based template scripts + confetti + loader in `public/assets/js/` (loaded as-is, not bundled) |
| Icons | Font Awesome 4.7 (local), 48px PNG skill icons |
| Fonts | Roboto Mono (local, `font1`), Source Sans Pro (Google Fonts import in `main.css`) |
| Media | WebP backgrounds, AAC `.m4a` music (~96 kbps). Total site ~19 MB |
| Hosting | Netlify (`netlify.toml`) + GitHub Pages (`.github/workflows/deploy.yml`) |
| Node | 22 in CI; develops fine on 24 |

**Commands:** `npm install`, `npm run dev` (http://localhost:4321), `npm run build`, `npm run preview`.

**Build-time env vars:** `URL` (set by Netlify), `SITE_URL` (override), `NOINDEX=true` (GitHub Pages build).
Fallback site address is `https://varunbhattacharya.netlify.app` (in `astro.config.mjs`).

**Testing approach used so far:** build, then drive headless Edge (screenshots at 390 / 1440 / 2560 widths,
`--dump-dom` with an injected click script) against a local static server of `dist/`. No unit-test suite yet.
Note: headless Edge enforces a ~500px minimum window width, so phone widths are tested through a 390px iframe.

**Gotchas**
- Files in `public/` are not processed; CSS URLs inside them are relative to the CSS file.
- Skill icon filenames are case-sensitive on Linux (Netlify).
- Astro dev toolbar is disabled in `astro.config.mjs`.
- Very large `box-shadow` + `clip-path` animations (the fire) showed a clipped glow in headless software rendering when scaled
  up >1.4x; the fire is kept at its original size on all screens for that reason.
