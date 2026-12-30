import { PERSON } from './site';

/**
 * Builds the JSON-LD "who is this site about" data that Google reads.
 * `site` is the public base URL (e.g. https://yourname.netlify.app/).
 */
export function personSchema(site: URL) {
  const home = new URL('/', site).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${home}#person`,
    name: PERSON.name,
    url: home,
    image: new URL('/images/profileImg/VarunProfileImg.png', site).href,
    jobTitle: PERSON.jobTitle,
    description:
      'Software engineer (Java, Python, cloud, microservices, machine learning) and pianist.',
    worksFor: { '@type': 'Organization', name: PERSON.employer.name, url: PERSON.employer.url },
    alumniOf: { '@type': 'CollegeOrUniversity', name: PERSON.alumniOf.name, url: PERSON.alumniOf.url },
    knowsAbout: PERSON.knowsAbout,
    sameAs: PERSON.sameAs,
  };
}

export function websiteSchema(site: URL) {
  const home = new URL('/', site).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${home}#website`,
    url: home,
    name: PERSON.name,
    alternateName: `${PERSON.name} - Portfolio`,
    inLanguage: 'en',
    publisher: { '@id': `${home}#person` },
  };
}

/** Marks a page as "the profile page of this person". */
export function profilePageSchema(site: URL, path: string) {
  const home = new URL('/', site).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${new URL(path, site).href}#profile`,
    url: new URL(path, site).href,
    name: `${PERSON.name} - Portfolio`,
    isPartOf: { '@id': `${home}#website` },
    mainEntity: { '@id': `${home}#person` },
  };
}
