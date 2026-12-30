# System patterns

**Content is data.** Everything editable (jobs, education, certs, projects, research, skills, music)
lives in `src/data/content.ts` with TypeScript interfaces. Components render it; they never hard-code content.
About + Contact text and the `socials` list live in `src/pages/mainPage.astro`.

**Components.** `Tabs.tsx` is the one generic accessible tab widget (WAI-ARIA tabs, arrow keys, roving tabindex).
`parts.tsx` = presentational pieces (JobList, CertGroups, ProjectList, SkillGroups, IconLink, ExtLink).
`Sections.tsx` composes them per section and chooses the initially-open tab
(Experience -> "Corporate Insights", Education -> "Academic", Proficiencies -> "Expertise").
Education nests a second `Tabs` (Tech / Non-Tech) inside "Certifications".

**Layout + SEO in one place.** Every page uses `src/layouts/Base.astro`, which emits title, description,
canonical, robots, Open Graph/X tags, verification tags and JSON-LD. Pages pass `title`, `description`, `path`,
optional `noindex` and `jsonLd`. Site facts + SEO settings: `src/config/site.ts`. JSON-LD builders:
`src/config/structured-data.ts`.

**One indexable copy.** `NOINDEX=true` (GitHub workflow) flips `robots` to `noindex, nofollow` on all pages; Netlify build is indexable.

**Styling conventions.** Classes, not IDs, for anything repeated (the old site had duplicate IDs - don't reintroduce).
Sizes in `rem`; root font-size is fluid: `clamp(16px, calc(0.9vw + 3px), 40px)` (main.css and index.css), with smaller fixed sizes
on phones. Custom cursors via `cursor: url(...)` with a real fallback. `prefers-reduced-motion` is respected.

**Links.** External links always `target="_blank" rel="noopener noreferrer"` and have an accessible name (`aria-label` "... (opens in a new tab)").
Use real `<a>` for navigation and `<button>` for actions - never clickable `<div>`s.

**Don't use `innerHTML` for content.** React/Astro render it.

**Legacy bridge.** `public/assets/js/main.js` (jQuery) opens/closes `<article>` cards based on `location.hash`.
React islands live *inside* those articles and are independent of that script.

**Music.** (Now on all 3 pages: landing + main show the orb, loadPage mounts it `headless` because loadPage.css styles every `<div>`. Song + position are saved to sessionStorage `player.session` on pagehide/timeupdate; next page resumes it, or on the first tap if autoplay is refused. Player CSS lives in `public/assets/css/player.css`.) `src/components/MusicPlayer.tsx` (React island, `client:load`, mounted in `mainPage.astro`) plays `SITE.music` (objects: title, composer, src).
Controls: shuffle (default on), previous (restarts song if >3s in, else history), play/pause, next, mute + volume slider. The first click/touch/keydown
*outside* the player starts music (autoplay policy); afterwards pause is respected. Volume + shuffle persist in localStorage (`player.volume`, `player.shuffle`).
Media Session API gives lock-screen / keyboard media keys. Gotcha: `play()` rejects with `AbortError` when you pause while a song is loading - that must NOT reset the
"started" flag (it did once; fixed). UI: a faint frosted-glass orb fixed bottom-right (opacity .5). Hover / keyboard focus / tap (`is-open`) or a timed "peek" (`peek` state: arrival hint, now-playing on track change) unfolds it via a `0fr->1fr` grid transition and raises it to full opacity. <=900px it sits slightly inset and `#wrapper` gets extra bottom padding; <=600px the slider is hidden. To tune: `right`/`bottom`/`opacity` on `.music-player` in player.css.

**Adding a page.** New file in `src/pages/`, pass `path` to `Base`, add to `sitemap.xml.ts` (unless `noindex`).
