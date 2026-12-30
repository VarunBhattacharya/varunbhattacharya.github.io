# Project brief

**What:** Varun Bhattacharya's personal portfolio website - a software engineer (Java, Python,
cloud, microservices, ML) and pianist.

**Live copies:** Netlify - https://varunbhattacharya.netlify.app (primary, the one that must rank in search) and GitHub Pages -
https://varunbhattacharya.github.io (duplicate, marked `noindex`). Both deploy from `main`.

**Goals**
1. Present experience, education, certificates, projects, research and skills clearly.
2. Express personality: the "Symphonic Developer" idea - piano/violin background music,
   fire animation, confetti, custom cursors, dark forest look. **Keep this; it is the point.**
3. Be the top result when someone searches the name (see `docs/SEO.md`).
4. Easy to maintain: all content is data in one file.
5. Work on every screen from small phones to 4K monitors.

**Non-negotiables**
- Static output only (no server). Must host free on Netlify and GitHub Pages.
- Keep the public URLs `/`, `/loading`, `/portfolio` stable (old *.html names still work).
- **Do not publish any location** (no city/region/country in About, tagline, SEO tags, structured data or share image). The owner asked for this explicitly. (Per-job places in the Experience entries are still shown - ask before changing.)
- Do not lose or silently rewrite content (typos like "Wishlish" are known and left as-is until asked).
- Keep the visual identity (fonts, glow tabs, dark panels, fire, confetti, music).
- Accessibility basics stay: real links/buttons, alt text, keyboard support, no zoom lock, no right-click block.
- The repo is public: no secrets or private data.

**Owner preferences (from the conversation history)**
- Plain-language explanations; wants to understand what changed and why.
- This Astro project is the **only** codebase going forward (the older static folders are archives).
