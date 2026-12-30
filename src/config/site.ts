/*
 * SITE-WIDE FACTS + SEO SETTINGS
 * ------------------------------------------------------------------
 * One place for everything search engines and link previews need.
 * Change a value here and every page / the structured data updates.
 * See docs/SEO.md for what each thing does.
 */

export const PERSON = {
  name: 'Varun Bhattacharya',
  jobTitle: 'Software Engineer',
  employer: { name: 'Sanofi', url: 'https://www.sanofi.com/en' },
  alumniOf: { name: 'Vellore Institute of Technology', url: 'https://vit.ac.in' },
  /** Topics shown to search engines as "what this person knows about". */
  knowsAbout: [
    'Software Engineering', 'Java', 'Python', 'FastAPI', 'Microservices', 'Kubernetes',
    'Cloud Computing', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'Piano',
  ],
  /**
   * Every official profile of the same person. Search engines use these links
   * to connect "Varun Bhattacharya" on LinkedIn, GitHub, ORCID, Scholar... to this site.
   * Keep this list to profiles that are really yours.
   */
  sameAs: [
    'https://www.linkedin.com/in/varunbhattacharya/',
    'https://github.com/VarunBhattacharya',
    'https://orcid.org/0009-0005-8921-4447',
    'https://scholar.google.com/citations?user=Xqsv1WEAAAAJ',
    'https://www.instagram.com/themystiquesleepypioneer/',
    'https://www.facebook.com/ACorrosiveUranium',
    'https://twitter.com/VarunOffficial',
    'https://www.youtube.com/@popapil',
  ],
} as const;

export const SEO = {
  /** Shown in Google as the site name. */
  siteName: 'Varun Bhattacharya',
  locale: 'en_US',
  /** Preview image for LinkedIn / WhatsApp / Slack / X (1200x630, in /public). */
  ogImage: '/og-image.png',
  ogImageAlt: 'Varun Bhattacharya - Software Engineer and pianist',
  /**
   * Google Search Console "HTML tag" verification code (only the content="..." part).
   * Leave empty until you have it - see docs/SEO.md, step 2.
   */
  googleVerification: '0jH0EBAHQahVWJJGPqHSdplZXsTRnB5MuOJjPQAmEiw',
  /** Same idea for Bing Webmaster Tools (optional). */
  bingVerification: '',
} as const;

/**
 * Only ONE copy of the site should be indexed, otherwise Google sees duplicates.
 * The GitHub Pages workflow sets NOINDEX=true, so github.io tells search
 * engines "don't index me" and the Netlify site is the one that ranks.
 */
export const NOINDEX = process.env.NOINDEX === 'true';
