import React from 'react';
import { caseStudyOrder } from '../case-studies';
import { resultsOf } from '../case-studies/highlights';
import { openCaseStudy } from '../utils/openCaseStudy';
import { caseStudyPath } from '../utils/router';

/*
  A ticker of real launch results, straight from the case studies. It glides
  on its own, pauses under the pointer, and every number opens its case.
*/
const items = caseStudyOrder.flatMap((study) =>
  resultsOf(study.slug)
    .filter((result) => /\d/.test(result.value))
    .slice(0, 1)
    .map((result) => ({ ...result, study }))
);

const Item = ({ item, hidden }) => (
  <a
    href={caseStudyPath(item.study.slug)}
    onClick={(event) => openCaseStudy(event, item.study.slug)}
    tabIndex={hidden ? -1 : undefined}
    aria-hidden={hidden || undefined}
    data-cursor={`Open ${item.study.title}`}
    className="group flex shrink-0 items-baseline gap-4 px-8 sm:px-12"
  >
    <span className="text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.05em] text-primary transition-colors group-hover:text-accent">
      {item.value}
    </span>
    <span className="flex flex-col">
      <span className="text-[14px] font-medium text-primary whitespace-nowrap">{item.label}</span>
      <span className="mono-label mt-1 whitespace-nowrap">{item.study.title}</span>
    </span>
    <span aria-hidden="true" className="ml-8 sm:ml-12 h-2 w-2 rotate-45 bg-accent" />
  </a>
);

const ResultsMarquee = () => (
  <section data-layer="Results" aria-label="Launch results" data-annotate="ticker: 40s loop, pauses on hover" className="marquee relative border-y border-line bg-background py-8 overflow-hidden">
    <div className="marquee-track flex w-max" style={{ '--marquee-speed': '48s' }}>
      {items.map((item) => (
        <Item key={item.study.slug} item={item} />
      ))}
      {/* Second copy, so the loop is seamless */}
      {items.map((item) => (
        <Item key={`copy-${item.study.slug}`} item={item} hidden />
      ))}
    </div>
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
  </section>
);

export default ResultsMarquee;
