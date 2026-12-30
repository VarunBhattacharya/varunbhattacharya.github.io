# SEO - making "Varun Bhattacharya" find this site

Goal: when someone searches your name, the **Netlify** site shows up.

> **Honest expectation.** Code can make the site *easy for Google to understand and trust*.
> It cannot force a ranking. "Varun Bhattacharya" is a shared name, so Google also has to decide
> *which* Varun Bhattacharya you are, and that depends mostly on things outside this repo
> (section 3). Expect days for the first appearance and weeks to months to settle.
> Searching `Varun Bhattacharya software engineer` will work long before the bare name does.

---

## 1. What is already done in the code (nothing to do)

| What | Where | Why it helps |
|---|---|---|
| Unique `<title>` + meta description per page, name first | each `src/pages/*.astro` | The blue link and snippet in results |
| **Canonical URL** on every page | `src/layouts/Base.astro` | Tells Google the one official address, avoids duplicate-content splits |
| `robots` meta: `index, follow` + large previews | `Base.astro` | Explicit permission to index and show rich snippets |
| **Structured data (JSON-LD)**: `Person`, `WebSite`, `ProfilePage` | `src/config/structured-data.ts` | Tells Google "this site is about the person Varun Bhattacharya", with job title, employer, university, topics |
| **`sameAs` profile links**: LinkedIn, GitHub, ORCID, Google Scholar, Instagram, Facebook, X, YouTube | `src/config/site.ts` | The strongest "this is the same person" signal: connects your known profiles to this site |
| `/sitemap.xml` and `/robots.txt` (generated) | `src/pages/sitemap.xml.ts`, `robots.txt.ts` | Lets crawlers discover pages; points them to the sitemap |
| Social share card (Open Graph + X card) with 1200x630 image | `Base.astro`, `public/og-image.png` | Good-looking previews on LinkedIn / WhatsApp / Slack, which also drives clicks |
| Real, crawlable text in the HTML (not injected by JavaScript) | Astro + React server rendering | Google reads your experience, projects, skills directly |
| Landing page has a visible one-line description under the name | `src/pages/index.astro` | Gives the home page real keywords: *Software Engineer, Pianist* |
| Loading screen and 404 are `noindex` | `loadPage.astro`, `404.astro` | Keeps junk pages out of results |
| **GitHub Pages copy is `noindex`** | `.github/workflows/deploy.yml` (`NOINDEX`) | Avoids two identical sites competing; only Netlify ranks |
| Fast + accessible: sized images, lazy-loaded icons, hashed assets cached for a year, `lang`, alt text, headings | various | Speed and accessibility are ranking factors |
| Language declared (`en`); no location is published anywhere (deliberate) | `Base.astro` | Helps Google pick the right language |

The site address in all those tags comes from Netlify's `URL` variable automatically.

---

## 2. What YOU must do (about 30 minutes, the biggest impact)

### Step 1 - Netlify site name  (DONE)
The site is already at `https://varunbhattacharya.netlify.app`, so your name is in the address. A name in the domain is a real
relevance signal. (A custom domain like `varunbhattacharya.com` would be better still - see section 4.)

### Step 2 - Add the site to Google Search Console
1. Go to https://search.google.com/search-console -> **Add property -> URL prefix** -> your Netlify address.
2. Choose verification method **HTML tag**. Copy only the `content="..."` value.
3. Paste it into `src/config/site.ts` -> `SEO.googleVerification`, commit and push, wait for the deploy.
4. Click **Verify** in Search Console.
5. **Sitemaps** -> submit `sitemap.xml`.
6. **URL inspection** -> paste your home URL -> **Request indexing**. Repeat for `/portfolio`.

(Optional, same idea: Bing Webmaster Tools -> `SEO.bingVerification`. Bing also feeds DuckDuckGo and others.)

### Step 3 - Link to the site from every profile you control
Google trusts a site when *other places that are clearly you* point to it. Put the Netlify address in the
**website / homepage field** of:

- LinkedIn (Contact info -> Website, and the "Featured" section)
- GitHub profile (Website field) **and** a link in your GitHub profile README
- ORCID (Websites & social links)
- Google Scholar profile (Homepage field)
- Instagram / X / Facebook / YouTube bios
- Your Sanofi / university pages if they allow a personal link
- Resume and CV PDFs (put the URL in the header)

Because the site's structured data already links *back* to all of these, you create a two-way loop that
confirms it is the same person. **This step matters more than anything in the code.**

### Step 4 - Keep the name consistent
Use exactly `Varun Bhattacharya` everywhere (site, LinkedIn, ORCID, Scholar, papers). Variants split the signal.

---

## 3. What really decides the ranking (so you know where to spend effort)

1. **Links from trusted pages** (LinkedIn, GitHub, ORCID, Scholar, university, publisher pages for your papers). Step 3.
2. **Name uniqueness.** Competing with other people of the same name is the real obstacle - more distinct signals
   (software engineer, your papers, Sanofi, VIT) separate you. Google can then show *you* for those queries first.
3. **Time and freshness.** New sites sit low at first. Update content occasionally and re-request indexing.
4. **Content people care about.** Writing one or two short posts or project write-ups (e.g. on the CNDRA / FastAPI work you can
   publicly share) gives Google more to rank and others more to link to.
5. **A custom domain** (below) - the single most useful upgrade.

---

## 4. Optional upgrade: a custom domain
`yourname.netlify.app` can rank, but a domain you own ranks and looks more trustworthy and survives a change of host.
Buy `varunbhattacharya.com` (or `.dev`/`.in`), add it in Netlify -> **Domain management**. Netlify then sets `URL` to the
custom domain automatically, so canonical links, sitemap and structured data all update on the next deploy.
Afterwards, re-add the new address in Search Console and use its **Change of address** tool if you had already been indexed.

---

## 5. How to check it is working

| Check | How | Expect |
|---|---|---|
| Is it indexed? | Google: `site:your-address.netlify.app` | Your pages listed (may take days) |
| Does Google read the structured data? | https://search.google.com/test/rich-results -> paste URL | `Person` / `ProfilePage` detected, no errors |
| Share card correct? | Paste the link into LinkedIn Post Inspector (https://www.linkedin.com/post-inspector/) or a WhatsApp message | Photo card with your name |
| robots / sitemap | open `/robots.txt` and `/sitemap.xml` on the live site | Both load; sitemap has your real address, not `localhost` |
| GitHub copy hidden? | view-source on the github.io page | `<meta name="robots" content="noindex, nofollow">` |

---

## 6. Maintaining it

- New social profile -> add to `sameAs` in `src/config/site.ts` (and the `socials` list in `mainPage.astro`).
- Job title / employer changes -> `PERSON` in `src/config/site.ts` (and the About text).
- New page -> add it to `src/pages/sitemap.xml.ts`.
- After big content changes -> Search Console -> URL inspection -> Request indexing.

## 7. Known limits (be aware)

- The portfolio cards on `mainPage.html` are opened with the URL hash (`#work`) by the template's script, so Google sees the
  text but treats it as one page. That's fine for a personal site; separate real URLs per section would be the next step.
- `loadPage.html` redirects via `meta refresh` + JavaScript; it is `noindex` on purpose and only a visitor path.
- On Netlify the address comes from Netlify's `URL` variable; anywhere else it falls back to `https://varunbhattacharya.netlify.app` (see `astro.config.mjs`).
