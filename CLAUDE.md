# Instructions for Claude Code

This is Varun Bhattacharya's portfolio site (Astro + React, static). **Before doing anything, read the
memory bank in order:** `memory-bank/README.md` -> `projectbrief.md` -> `productContext.md` -> `techContext.md` ->
`systemPatterns.md` -> `activeContext.md` -> `progress.md`. For where things live see `docs/REPO_GUIDE.md`; for search ranking see `docs/SEO.md`.

Rules for this repo
- This Astro project is the only codebase to change. Do not edit the older static folders.
- All editable content goes in `src/data/content.ts`; site/SEO facts in `src/config/site.ts`.
- Keep the visual identity (fire, confetti, music, glow tabs, dark forest) and the URLs `/`, `/loadPage.html`, `/mainPage.html`.
- The repo is public: never commit secrets, tokens or private contact details.
- Verify with `npm run build` and look at the result (headless browser screenshots) before saying something works.
- After meaningful changes, update `memory-bank/activeContext.md` and `memory-bank/progress.md`.
