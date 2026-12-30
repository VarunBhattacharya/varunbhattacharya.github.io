# Progress

## Done
- [x] Audit of the original site (content in JS strings, duplicate IDs, 50 MB, no SEO, not responsive)
- [x] Content moved from 34 KB of HTML-in-JS into data (`content.ts`); parity verified word-for-word and link-for-link
- [x] Responsive: mobile overflow fixed, fluid type for big screens, landing page rebuilt without fixed pixel gaps
- [x] Accessibility: semantic links/buttons, keyboard tabs, alt text, zoom + right-click restored, reduced-motion
- [x] Assets: audio MP3 -> AAC (~49 MB -> 15 MB), backgrounds JPG -> WebP; site 50 MB -> ~19 MB
- [x] Astro + React migration, same URLs
- [x] Netlify + GitHub Pages deploy config
- [x] Google Scholar link; dev toolbar off; fire moved to bottom
- [x] SEO layer + docs + memory bank
- [x] Music player bar (shuffle / prev / play-pause / next / volume+mute), responsive, persisted settings

## Not done / open
- [ ] Not yet deployed from this project (owner to push)
- [ ] Search Console verification code not yet set (`SEO.googleVerification` is empty)
- [x] Netlify site name is `varunbhattacharya` (https://varunbhattacharya.netlify.app)
- [ ] Custom domain not chosen (optional)
- [ ] jQuery template scripts still in use
- [ ] No automated tests / CI check beyond the build

## Known issues
- Text typos listed in `activeContext.md` (kept deliberately).
- `npm audit` reports advisories in dev dependencies (not looked at yet).
- GitHub Actions workflow has never run (untested until first push).
- Not yet verified in Safari / Firefox / on a real phone, or with audio actually playing.
- Fire glow looked clipped in headless software rendering at scale >1.4x (unknown on real GPU).
