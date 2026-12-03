/*
  Everything search engines and link previews read: page titles, descriptions,
  share images and structured data (JSON-LD). Used by the browser when the page
  changes, and by scripts/prerender.mjs to bake it into each page's HTML.
*/
import { caseStudyPath } from '../utils/router';

export const SITE_URL = 'https://akhils-design.vercel.app';
const PERSON_ID = `${SITE_URL}/#person`;

export const PERSON = {
  name: 'Akhil Nishtala',
  jobTitle: 'Product Designer',
  email: 'akhilnishtala14@gmail.com',
  telephone: '+917337590891',
  city: 'Hyderabad',
  region: 'Telangana',
  country: 'IN',
  sameAs: [
    'https://www.linkedin.com/in/akhil-n-8086a5225/',
    'https://dribbble.com/akhilnishtala',
    'https://x.com/Akhilnishtala',
    'https://www.instagram.com/___.___akhil___.___/',
  ],
};

export const SERVICES = [
  'Product design',
  'UI/UX design',
  'Website design',
  'Mobile app design',
  'SaaS and AI product design',
  'Design systems',
  'Prototyping',
];

export const homeMeta = {
  path: '/',
  title: 'Akhil Nishtala | Freelance Product Designer & UI/UX Designer, India',
  description:
    'Freelance product designer and UI/UX designer in Hyderabad, India, designing AI, Web3, SaaS and mobile products. Case studies with real results: +23% calls booked, +13% sales.',
  image: `${SITE_URL}/og/home.jpg`,
};

// Search-friendly page titles: what the project is, in the words people search with
const STUDY_TITLES = {
  rentesy: 'Rentesy Property Management UX Redesign',
  podtoposts: 'Podtoposts AI SaaS Product Design, 0 to 1',
  joynt: 'Joynt E-commerce UX Redesign, +13% Sales',
  specter: 'Specter AI Platform Website Design',
  planck: 'Planck Network Web3 and AI Website Design',
  codeft: 'Codeft Agency Website Redesign',
  brightcode: 'BrightCode Agency Website Design',
  yourdost: 'YourDOST Mental Health App UX Redesign',
  multibagg: 'Multibagg.ai Fintech App UI Redesign',
};

const clip = (text, max = 158) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

export const studyMeta = (study) => ({
  path: caseStudyPath(study.slug),
  title: `${STUDY_TITLES[study.slug] ?? study.title} | Case Study by Akhil Nishtala`,
  description: clip(study.summary),
  image: `${SITE_URL}/og/${study.slug}.jpg`,
});

const address = {
  '@type': 'PostalAddress',
  addressLocality: PERSON.city,
  addressRegion: PERSON.region,
  addressCountry: PERSON.country,
};

const personNode = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: PERSON.name,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og/home.jpg`,
  jobTitle: PERSON.jobTitle,
  description: homeMeta.description,
  email: `mailto:${PERSON.email}`,
  address,
  worksFor: { '@type': 'Organization', name: 'Flyingduck Labs' },
  knowsAbout: [...SERVICES, 'User research', 'Figma', 'Web3 design', 'AI product design'],
  sameAs: PERSON.sameAs,
};

export const homeJsonLd = (studies) => ({
  '@context': 'https://schema.org',
  '@graph': [
    personNode,
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Akhil Nishtala, Product Designer',
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#service`,
      name: 'Akhil Nishtala, Freelance Product and UI/UX Design',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og/home.jpg`,
      description: homeMeta.description,
      email: PERSON.email,
      telephone: PERSON.telephone,
      address,
      areaServed: 'Worldwide',
      founder: { '@id': PERSON_ID },
      knowsAbout: SERVICES,
    },
    {
      '@type': 'ItemList',
      name: 'Selected case studies',
      itemListElement: studies.map((study, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}${caseStudyPath(study.slug)}`,
        name: study.title,
      })),
    },
  ],
});

export const studyJsonLd = (study) => {
  const meta = studyMeta(study);
  const url = `${SITE_URL}${meta.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#work`,
        url,
        name: study.title,
        headline: STUDY_TITLES[study.slug] ?? study.title,
        description: study.summary,
        image: meta.image,
        genre: study.kind,
        keywords: [...study.tags, 'UI/UX design', 'product design', 'case study'].join(', '),
        author: personNode,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/#work` },
          { '@type': 'ListItem', position: 3, name: study.title, item: url },
        ],
      },
    ],
  };
};

// Keeps <head> in step when the page changes in the browser
export const applyMeta = (meta) => {
  document.title = meta.title;
  const url = `${SITE_URL}${meta.path}`;
  const set = (selector, attribute, value) => document.querySelector(selector)?.setAttribute(attribute, value);
  set('meta[name="description"]', 'content', meta.description);
  set('link[rel="canonical"]', 'href', url);
  set('meta[property="og:url"]', 'content', url);
  set('meta[property="og:title"]', 'content', meta.title);
  set('meta[property="og:description"]', 'content', meta.description);
  set('meta[property="og:image"]', 'content', meta.image);
  set('meta[name="twitter:title"]', 'content', meta.title);
  set('meta[name="twitter:description"]', 'content', meta.description);
  set('meta[name="twitter:image"]', 'content', meta.image);
};
