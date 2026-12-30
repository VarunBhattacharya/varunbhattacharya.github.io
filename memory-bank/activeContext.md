# Active context

_Last updated: 2026-12-29_

## Just finished
- Migrated the static HTML/jQuery site to Astro + React (identical URLs and look). Verified: build passes; click-through of every tab;
  all 62 external links and all text matched against the old content.
- Added Google Scholar to the contact icons (`fa-graduation-cap`, since FA 4.7 has no Scholar logo).
- Disabled the Astro dev toolbar.
- Moved the landing-page fire to the bottom of the screen (`.btwnMargin` in `index.css`); static fallback on very short screens.
- Full SEO layer: canonical URLs, JSON-LD (Person/WebSite/ProfilePage) with `sameAs`, sitemap + robots endpoints, OG/X share card
  (`public/og-image.png`), noindex on loading/404 pages, GitHub Pages copy set to `noindex`, Netlify cache/security headers.
- Wrote `docs/REPO_GUIDE.md`, `docs/SEO.md` and this memory bank.

- About text (2026-12-29): final version keeps the owner's own orchestral paragraph ("grand orchestral debut... flawless performance") verbatim - they consider it the best writing on the page. Opening line is "I speak two languages: code and music." (the "Java, Python and Piano among them" version was rejected as clunky; the original "Java and Piano" felt limiting); one SEO-keyword line added (cloud-native microservices, machine learning research) + invitation. Long (~330 word) and very short (~60 word) versions were both rejected: keep it poetic AND compact (~120 words). No location.

- Music now carries across landing -> loading -> main page (sessionStorage resume; see systemPatterns). Cursor fix: cursor rules inlined in `Base.astro` head.
- Added Dockerfile (node build -> nginx), docker/nginx.conf, docker-compose.yml, .dockerignore and .github/workflows/ci.yml. NOT yet run: the Docker daemon was off on the owner's machine, so the image build was never executed locally. Dock sizes: icons 1.8, menu 1.3.
- Dock effect now also on the skill icons (Proficiencies; found on the fly since React renders them when a tab opens) and tabs got a tiny 4.5% hover grow. Gold link underline no longer shows under skill icons.
- Corporate Insights now uses `JobAccordion` (parts.tsx): one tidy card per role, tap to unfold (one open at a time, newest open by default, all text stays in the DOM). Styles: end of custom.css. All Experience tabs now match: Navigating Careers, Corporate Insights, Beyond Campus use `JobAccordion`; Success Highlights uses `AchievementCards` (same card look, nothing to unfold). `JobList` / `AchievementList` are still exported but unused by Experience.
- ALL card lists now share one design (parts.tsx): `AccordionList` (tap-to-open: jobs, certificate groups, projects/research) and `StaticCard` (degrees, awards, skill groups). Add content in content.ts only; the look follows automatically. CSS = `.acc-*` blocks at the end of custom.css.
- Mac-dock hover magnification: `public/assets/js/dock.js` (footer icons, contact icons, header menu; config list `GROUPS` at top), `.dock-item` in custom.css; index button is CSS-only (`.btnNextPage:hover` in index.css). Mouse-only, off for reduce-motion. Tested with synthetic pointer events (headless can't hover).
- Clean URLs (2026-12-30): browser shows `/`, `/loading`, `/portfolio`; files stay `loadPage.astro` / `mainPage.astro`. Mapping lives in `CLEAN_URLS` (astro.config.mjs: dev middleware + build copies `portfolio.html`/`loading.html`) and `netlify.toml` rewrites. Canonical + sitemap use `/portfolio`. Old `/mainPage.html` / `/loadPage.html` still work (duplicates; canonical points to the clean one).
- Card close fade is 1.1s (`closeDelay` in main.js + `.is-closing` duration in custom.css; keep equal).
- Smooth card close: `_hide` in `public/assets/js/main.js` now cross-fades (article pinned `position:fixed` + body `is-closing` while header/footer fade back in); easing + rotating X in the last block of `custom.css`. Keep CSS durations <= `delay` (325ms) in main.js. Verified only by logic checks in headless Edge (virtual time can't judge animation feel).
- Added the floating music player (`MusicPlayer.tsx`): a faded frosted-glass ♪ orb at the bottom-right (~50% opacity at rest; unfolds into the controls and darkens on hover/focus/tap; brief "peek" on arrival and on each new song). Same orb on phones. Redesigned after the owner said the first pill "spoiled" the Apple-like feel. Tested in headless Edge: tap-anywhere start, pause stays paused, next, shuffle toggle, volume + mute, persistence.

## Decisions (and why)
- **Astro + React** over plain React/Vue: static HTML output (SEO, hosting on both providers), React only where interactive. Vue skipped (no benefit).
- **Netlify is the primary/indexed site**; GitHub Pages is a `noindex` duplicate - the owner asked for the Netlify one to rank.
- **Site address from env** (`URL`) rather than hard-coded, because the exact Netlify address wasn't known at build time.
- **Fire stays 1.4x on all screens**; bigger sizes clipped the glow in headless rendering.
- **Typos left untouched** ("Family Wishlish Console", "adaptibility", "trafficing") until the owner asks.
- This Astro folder is now the **only** codebase to edit.

## Waiting on the owner (cannot be done from code)
1. (As of 2026-12-29 both live sites still serve the OLD static version.) Push this folder as the repo contents; set GitHub Pages source to "GitHub Actions".
2. Add https://varunbhattacharya.netlify.app to Google Search Console (Netlify name is already right); paste the verification code into `SEO.googleVerification`.
3. Add the site URL to LinkedIn / GitHub / ORCID / Scholar profiles (see `docs/SEO.md`).

## Next ideas (not started)
- Replace the jQuery article switching (`main.js`) with React/Astro so there is one UI system.
- Show a progress bar / seek in the player; remember the last track.
- Real URL per section (`/experience`, `/projects`...) for stronger SEO.
- Blog/write-up page(s) for more rankable content.
- Custom domain.
