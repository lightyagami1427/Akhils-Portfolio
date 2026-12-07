/* eslint-disable react-refresh/only-export-components -- build-time module, never hot-reloaded */
/*
  Build-time only (see scripts/prerender.mjs). Produces each page's head tags and a
  plain-HTML version of its content, so crawlers that don't run JavaScript still
  read the real text. React replaces this markup as soon as the app loads.
*/
import { renderToStaticMarkup } from 'react-dom/server';
import { caseStudyOrder } from '../case-studies';
import { highlights } from '../case-studies/highlights';
import { experience } from '../data/portfolio';
import { caseStudyPath } from '../utils/router';
import { PERSON, SITE_URL, homeMeta, homeJsonLd, studyMeta, studyJsonLd } from './site';

// Readable text from a case-study block, skipping notes and unconfirmed placeholders
const textOf = (value) => {
  if (!value || typeof value !== 'object') return [];
  if (Array.isArray(value)) return value.flatMap((item) => (typeof item === 'string' ? [item] : textOf(item)));
  if (value.confirm || value.placeholder) return [];
  const own = ['title', 'name', 'quote', 'text'].map((key) => value[key]).filter((text) => typeof text === 'string');
  if (typeof value.value === 'string' && typeof value.label === 'string') own.push(`${value.value} ${value.label}`);
  return [...own, ...textOf(value.items)];
};

const Home = () => (
  <main>
    <header>
      <a href="/">{PERSON.name}</a>
      <nav>
        <a href="/#work">Work</a> <a href="/#experience">Experience</a> <a href="/#contact">Contact</a>
      </nav>
    </header>
    <h1>{PERSON.name}, freelance product &amp; UI/UX designer, making AI, Web3 and SaaS products feel obvious</h1>
    <p>
      {PERSON.name} designs AI, Web3 and 0→1 products, from the first messy research to the last pixel of handoff,
      with the numbers to show for it. Based in Hyderabad, India, working globally. Open to freelance.
    </p>
    <section>
      <h2>Results</h2>
      <ul>
        {highlights.map((item) => (
          <li key={`${item.slug}-${item.label}`}>
            <a href={caseStudyPath(item.slug)}>
              {item.value} {item.label}: {item.study.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
    <section id="work">
      <h2>Selected work</h2>
      <ul>
        {caseStudyOrder.map((study) => (
          <li key={study.slug}>
            <h3>
              <a href={caseStudyPath(study.slug)}>{study.title}</a>
            </h3>
            <p>
              {study.kind} · {study.tags.join(', ')}
            </p>
            <p>{study.summary}</p>
          </li>
        ))}
      </ul>
    </section>
    <section id="experience">
      <h2>Experience</h2>
      <ul>
        {experience.map((job) => (
          <li key={job.company}>
            {job.role}, {job.company} ({job.location}), {job.duration}
          </li>
        ))}
      </ul>
    </section>
    <section id="contact">
      <h2>Contact</h2>
      <p>
        Email <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
      </p>
    </section>
  </main>
);

const Study = ({ study, next }) => (
  <main>
    <nav>
      <a href="/">{PERSON.name}</a> › <a href="/#work">Work</a> › {study.title}
    </nav>
    <article>
      <h1>{study.title}</h1>
      <p>
        {study.kind} · {study.year} · {study.tags.join(', ')}
      </p>
      <p>{study.summary}</p>
      <dl>
        {study.meta
          .filter((item) => !item.confirm)
          .map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
      </dl>
      {study.sections.map((section) => (
        <section key={section.id}>
          <h2>{section.title}</h2>
          {section.lede && <p>{section.lede}</p>}
          {section.blocks.flatMap(textOf).map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </section>
      ))}
    </article>
    <p>
      Next case study: <a href={caseStudyPath(next.slug)}>{next.title}</a>
    </p>
    <p>
      <a href="/#work">Back to all work</a>
    </p>
  </main>
);

export const pages = () => [
  {
    file: 'index.html',
    meta: homeMeta,
    jsonLd: homeJsonLd(caseStudyOrder),
    body: renderToStaticMarkup(<Home />),
  },
  ...caseStudyOrder.map((study, index) => ({
    file: `work/${study.slug}.html`,
    meta: studyMeta(study),
    jsonLd: studyJsonLd(study),
    cover: study.cover,
    body: renderToStaticMarkup(<Study study={study} next={caseStudyOrder[(index + 1) % caseStudyOrder.length]} />),
  })),
];

export { SITE_URL };
