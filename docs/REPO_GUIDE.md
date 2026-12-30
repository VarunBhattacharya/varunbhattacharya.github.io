# Repo guide - how to understand this project

Read this first. It explains what the site is, how a visitor moves through it,
what every file is for, and which file to open for common changes.

Related docs: [SEO.md](./SEO.md) (search ranking) - and the [memory-bank/](../memory-bank/)
folder (project context for AI assistants and future-you).

---

## 1. What this is

Varun Bhattacharya's personal portfolio website. It is a **static site**: the build
turns the source into plain HTML/CSS/JS files in `dist/`, which any host can serve.

| | |
|---|---|
| Framework | [Astro](https://astro.build) (pages, layout, build) |
| UI library | React - used only for the interactive tab sections |
| Styling | Plain CSS (the "Dimension" template by HTML5 UP + our own `custom.css`) |
| Hosting | **Netlify** - https://varunbhattacharya.netlify.app (the one that should rank in search) and **GitHub Pages** - https://varunbhattacharya.github.io (duplicate, set to `noindex`) |
| Build | `npm run build` -> `dist/` |

## 2. How a visitor moves through the site

```
/  (index.html)           landing page: name, quote, "Explore More", fire, confetti
   |  click "Explore More"
   v
/loading                 (file loadPage.html) 3-second loading animation, then redirects automatically
   v
/portfolio               (file mainPage.html) the real portfolio: header + 5 sections that open as "cards"
                          (About, Experience, Education, Proficiencies, Contact)
                          + background music that starts on the first tap/click/key
```

The URLs are kept identical to the old plain-HTML site on purpose
(`build.format: 'file'` in `astro.config.mjs`), so old links still work.

How the cards open: the Dimension template's old jQuery script (`public/assets/js/main.js`)
watches the URL hash (`#work`, `#education`...) and shows the matching `<article>`.
The *contents* of the Experience / Education / Proficiencies cards are React.

## 3. Folder map

```
.
├── astro.config.mjs        Astro settings. Reads the public site address from env (see section 6)
├── netlify.toml            Netlify build command + caching/security headers
├── package.json            Dependencies and the npm scripts (dev / build / preview)
├── .github/workflows/
│   └── deploy.yml          Builds + publishes the GitHub Pages copy (marked noindex)
│
├── docs/                   <- you are here
│   ├── REPO_GUIDE.md       This file
│   └── SEO.md              Everything about search ranking + what YOU must still do
├── memory-bank/            Project context for AI assistants (see its README)
├── CLAUDE.md               Tells Claude Code to read the memory bank first
│
├── src/                    Everything that gets *compiled* by Astro
│   ├── pages/              One file = one URL
│   │   ├── index.astro         "/"  landing page
│   │   ├── loadPage.astro      "/loading"  loading screen (noindex)
│   │   ├── mainPage.astro      "/portfolio"  main portfolio; About + Contact text lives HERE
│   │   ├── 404.astro           "/404.html"  not-found page (noindex)
│   │   ├── robots.txt.ts       generates /robots.txt at build time
│   │   └── sitemap.xml.ts      generates /sitemap.xml at build time
│   ├── layouts/
│   │   └── Base.astro          The <head> of every page: title, description, canonical URL,
│   │                           robots tag, social-preview tags, JSON-LD. One place for all SEO tags.
│   ├── components/         React components (the interactive bits)
│   │   ├── MusicPlayer.tsx     Faded music orb (bottom-right, unfolds on hover/tap): shuffle, previous, play/pause, next, volume/mute. Starts on first tap
│   │   ├── Tabs.tsx            Accessible tab bar + panel (click, arrow keys)
│   │   ├── parts.tsx           Building blocks: JobList, CertGroups, ProjectList, SkillGroups, IconLink...
│   │   └── Sections.tsx        ExperienceSection / EducationSection / ProjectsSection (which tabs, which data)
│   ├── data/
│   │   └── content.ts          *** ALL CONTENT: jobs, education, certificates, projects, research,
│   │                           skills (+icons, links) and the music playlist ***
│   └── config/
│       ├── site.ts             Name, job title, employer, social profiles (sameAs), SEO settings,
│       │                       Search Console verification codes, the NOINDEX switch
│       └── structured-data.ts  Builds the JSON-LD (Person / WebSite / ProfilePage) from site.ts
│
└── public/                 Copied to the site untouched (served from the site root)
    ├── og-image.png            1200x630 card shown when the link is shared (LinkedIn, WhatsApp...)
    ├── assets/
    │   ├── css/
    │   │   ├── main.css            Dimension template styles (layout, header, cards, icons). Mostly leave alone.
    │   │   ├── custom.css          OUR styles for the main page: tabs, entries, skill icons, contact, footer
    │   │   ├── index.css           Landing page + 404: title, quote, button, fire animation, fluid sizing
    │   │   ├── loadPage.css        Loading-screen animation
    │   │   ├── noscript.css        Fallback when JavaScript is off
    │   │   └── font-awesome.min.css  Icon font (Font Awesome 4.7, loaded by main.css)
    │   ├── js/                 Plain scripts, loaded as-is (NOT bundled)
    │   │   ├── jquery.min.js, browser.min.js, breakpoints.min.js, util.js   template helpers
    │   │   ├── main.js             Template logic: opens/closes the article "cards" from the URL hash
    │   │   ├── confetti.js         Confetti engine
    │   │   ├── confettiEffect.js   Starts confetti on the main page, stops it when you click a link
    │   │   ├── dock.js             Mac-dock hover magnification for icon rows / menu (edit GROUPS at the top)
│   │   └── loadPage.js         Loading animation + redirect to mainPage.html after 3s
    │   ├── fonts/              Roboto Mono + Font Awesome font files
    │   └── bgMusic/            The four piano/violin tracks (AAC .m4a ~96 kbps)
    └── images/
        ├── background/         backgroundImg.webp (main page), firstPageImg.webp (landing page)
        ├── profileImg/         Profile photo (also used in structured data)
        ├── skillIcons/         One 48px PNG per skill - the filename is referenced from content.ts
        ├── cursor/             Custom mouse cursors
        └── favicon/            favi.png
```

## 4. "I want to..." -> which file

| I want to... | Open this |
|---|---|
| Add / edit a job, internship, club or achievement | `src/data/content.ts` -> `experience` |
| Add / edit a degree or certificate | `src/data/content.ts` -> `education` |
| Add a project or research paper | `src/data/content.ts` -> `projects` / `research` |
| Add a skill icon | Put `xyzIcon.png` (48x48) in `public/images/skillIcons/`, then add `{ name, icon: "xyzIcon", url }` to `skills` in `content.ts` |
| Add / remove / rename a song | Drop the `.m4a` in `public/assets/bgMusic/`, then edit `music` in `content.ts` (`title`, `composer`, `src`). The player shows title + composer |
| Move or restyle the music bar | Styles: `public/assets/css/player.css` (position = `right`/`bottom`, resting fade = `opacity: .5`); behaviour: `src/components/MusicPlayer.tsx` |
| Change the About text | `src/pages/mainPage.astro` -> `<article id="about">` |
| Add / change a social or contact link (card + footer) | `src/pages/mainPage.astro` -> the `socials` array at the top. Also add it to `sameAs` in `src/config/site.ts` for SEO |
| Change the resume / CV links | `src/pages/mainPage.astro` -> `resumeUrl`, `cvUrl` |
| Change the landing-page quote / tagline | `src/pages/index.astro` |
| Move the fire / change its size | `public/assets/css/index.css` -> `.btwnMargin` / `.fireDiv` |
| Change tab names or which tabs exist | `src/components/Sections.tsx` |
| Change how a job / project entry looks (markup) | `src/components/parts.tsx` |
| Change how it looks (colours, spacing, sizes) | `public/assets/css/custom.css` (main page) / `index.css` (landing) |
| Change page title, description, share image | The page's `.astro` file (title/description) + `src/config/site.ts` (image) |
| Change my job title / employer shown to Google | `src/config/site.ts` -> `PERSON` |
| Add a new page | New file in `src/pages/`, and a line in `sitemap.xml.ts` |
| Change the loading time | `public/assets/js/loadPage.js` (bottom, `setTimeout`) |
| Change page-wide font scaling | `public/assets/css/main.css` (`html { font-size: clamp(...) }`) and the same line in `index.css` |

## 5. Everyday commands

```bash
npm install        # once, after cloning
npm run dev        # live-reloading dev server -> http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve dist/ locally to check the real output
```

Deploys happen on `git push` to `main` (Netlify builds it; the GitHub Action builds the Pages copy).

## 6. Environment variables (build time)

| Variable | Who sets it | Effect |
|---|---|---|
| `URL` | Netlify, automatically | Public address of the site -> canonical links, sitemap, share tags |
| `SITE_URL` | You / the GitHub workflow | Overrides `URL` (e.g. for a custom domain) |
| `NOINDEX=true` | The GitHub Pages workflow | Adds `noindex` so only Netlify ranks |

Locally, with nothing set, the address falls back to `https://varunbhattacharya.netlify.app` (set in `astro.config.mjs`).

## 7. Things that will surprise you

- **`public/` files are not processed.** CSS, the template JS and images there are served exactly as written, so
  paths inside CSS (`../../images/...`) are relative to the CSS file, and pages refer to them with absolute paths (`/assets/css/main.css`).
- **Two worlds of JS.** The article cards are opened by old jQuery in `public/assets/js/main.js`;
  the tab contents are React. They don't talk to each other - the jQuery code only shows/hides the `<article>` wrappers.
  Replacing the jQuery with React is the obvious next refactor.
- **The React sections are rendered to HTML at build time** (so search engines see the content) and then "hydrated"
  in the browser (`client:load`).
- **Skill icon filenames must match** the `icon` field in `content.ts` exactly (case-sensitive on Netlify/Linux).
- **`.astro` frontmatter (`---` block) runs at build time**, not in the browser. Browser code goes in `<script>` tags or React components.
- **Tab content is in React, so each tab shows one panel at a time.** Only the open tab's HTML is in the DOM.
- Music can only start after the visitor interacts (browser rule) - that's why `MusicPlayer` waits for the first tap/click/key. After that the visitor is in control (pause stays paused). Volume and shuffle are remembered in the browser (localStorage).

## 8. Where things came from (history in one paragraph)

The site started as hand-written HTML/CSS/jQuery using the Dimension template, with all the content as HTML strings
inside one 34 KB JavaScript file. It was cleaned up (content moved to data, accessibility, responsive sizing,
audio/images compressed 50 MB -> 18 MB), then migrated to Astro + React with identical URLs and looks.
The pre-migration static version lives in the sibling folder `varunbhattacharya.github.io-main` (and an untouched
original in `...-main-BACKUP`) until the new site is confirmed live.

## Docker and CI (extra)

| File | What it is for |
|---|---|
| `Dockerfile` | Multi-stage: Node builds the site, nginx serves `dist/`. `docker build -t portfolio . && docker run --rm -p 8080:80 portfolio` |
| `docker/nginx.conf` | nginx settings: clean URLs (`/portfolio`), caching, security headers (mirrors `netlify.toml`) |
| `docker-compose.yml` | `docker compose up --build` -> http://localhost:8080 |
| `.dockerignore` | Keeps `node_modules`, `dist`, docs out of the image |
| `.github/workflows/deploy.yml` | Push to `main` -> GitHub Pages (noindex copy) |
| `.github/workflows/ci.yml` | PRs / other branches: the site must build, and the Docker image must build and answer on `/`, `/loading`, `/portfolio`, `/robots.txt`, `/sitemap.xml` |

Netlify (the site that ranks) deploys by itself from `main` using `netlify.toml`; it does not use Docker.
