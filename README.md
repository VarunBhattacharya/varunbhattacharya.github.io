# varunbhattacharya.github.io

Varun Bhattacharya's portfolio - built with [Astro](https://astro.build) + React.
Builds to plain static files, so it hosts anywhere (GitHub Pages and Netlify both work).

> **New here? Start with [`docs/REPO_GUIDE.md`](docs/REPO_GUIDE.md)** - what every file is for and which one to edit.
> Search ranking: [`docs/SEO.md`](docs/SEO.md). Project context for AI assistants: [`memory-bank/`](memory-bank/).

## Commands

| Command | What it does |
|---|---|
| `npm install` | install dependencies (once) |
| `npm run dev` | local dev server with live reload at http://localhost:4321 |
| `npm run build` | build the site into `dist/` |
| `npm run preview` | serve the built `dist/` locally |

## Editing content

Experience, education, certificates, projects, research, skills and the music
playlist are plain data in **`src/data/content.ts`** - add an object to a list and
save. The About and Contact text lives in `src/pages/mainPage.astro`.

## Structure

```
src/
  data/content.ts          all the content
  components/Tabs.tsx      accessible tab component (React)
  components/parts.tsx     entry / link building blocks (React)
  components/Sections.tsx  Experience / Education / Proficiencies
  layouts/Base.astro       <head> + SEO tags shared by every page
  pages/                   index, loadPage, mainPage  ->  same URLs as before
public/                    copied to the site as-is: css, fonts, music, images, template scripts
```

## Deploying

Both hosts build from `main`:

- **Netlify** - uses `netlify.toml` (build `npm run build`, publish `dist`). Nothing else to do.
- **GitHub Pages** - `.github/workflows/deploy.yml` builds and publishes.
  One-time: repo **Settings -> Pages -> Source: GitHub Actions**.
