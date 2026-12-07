import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { projects } from '../data/portfolio';
import { caseStudies } from '../case-studies';
import { resultsOf } from '../case-studies/highlights';
import { openCaseStudy } from '../utils/openCaseStudy';
import { caseStudyPath } from '../utils/router';
import SectionHeading from '../components/type/SectionHeading';

/*
  Selected work as a reel. On wide screens the section pins and vertical
  scrolling slides the cards sideways; on phones it's a plain vertical list.
*/

// Each project's brand hue, used for its dot and cover glow
const TINTS = {
  rentesy: '#5c7cfa',
  podtoposts: '#9775fa',
  joynt: '#51cf66',
  specter: '#4dabf7',
  planck: '#20c997',
  codeft: '#ff922b',
  brightcode: '#fcc419',
  yourdost: '#f783ac',
  multibagg: '#3bc9db',
};

const LEAD_RESULT = { brightcode: 1 };
const GROUP_LABEL = { saas: 'SaaS', websites: 'Website', mobile: 'Mobile app' };

const leadOf = (study) => {
  const results = resultsOf(study.slug).filter((item) => /\d/.test(item.value));
  const result = results[LEAD_RESULT[study.slug] ?? 0] ?? results[0];
  return result ? { value: result.value, label: result.label } : null;
};

const shown = projects.filter((project) => project.caseStudy);

// Mouse only: the card leans toward the pointer and a soft glare follows it
const tilt = (event) => {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const px = (event.clientX - box.left) / box.width;
  const py = (event.clientY - box.top) / box.height;
  card.style.setProperty('--rx', `${(0.5 - py) * 9}deg`);
  card.style.setProperty('--ry', `${(px - 0.5) * 11}deg`);
  card.style.setProperty('--gx', `${px * 100}%`);
  card.style.setProperty('--gy', `${py * 100}%`);
};
const untilt = (event) => {
  event.currentTarget.style.setProperty('--rx', '0deg');
  event.currentTarget.style.setProperty('--ry', '0deg');
};

const WorkCard = ({ project, index }) => {
  const study = caseStudies[project.caseStudy];
  const lead = leadOf(study);
  const tint = TINTS[study.slug] ?? '#c6f432';

  return (
    <a
      href={caseStudyPath(study.slug)}
      onClick={(event) => openCaseStudy(event, study.slug)}
      data-cursor="Open case"
      onPointerMove={tilt}
      onPointerLeave={untilt}
      style={{ '--tint': tint, transform: 'perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))' }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition-[border-color,transform] duration-300 ease-out will-change-transform hover:border-[color-mix(in_srgb,var(--tint)_55%,transparent)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(520px circle at var(--gx, 50%) var(--gy, 50%), color-mix(in srgb, var(--tint) 22%, transparent), transparent 45%)' }}
      />
      {/* Cover */}
      <div className="relative overflow-hidden">
        <img
          src={project.images[0]}
          alt={`${project.title}, main screen`}
          loading="lazy"
          draggable="false"
          className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: 'linear-gradient(to top, color-mix(in srgb, var(--tint) 35%, transparent), transparent 55%)' }}
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.04em] text-primary backdrop-blur">
          {String(index + 1).padStart(2, '0')} · {GROUP_LABEL[project.group]}
        </span>
      </div>

      {/* Write-up */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h3 className="text-[24px] sm:text-[28px] font-medium leading-tight tracking-[-0.035em]">{project.title}</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-secondary max-w-[34ch]">{project.shortDescription}</p>
          </div>
          <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-primary transition-colors duration-300 group-hover:border-transparent group-hover:bg-accent group-hover:text-accent-ink">
            <FiArrowUpRight size={18} aria-hidden="true" />
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-6 border-t border-line pt-5">
          {lead ? (
            <p>
              <span className="block text-[2.25rem] font-medium leading-none tracking-[-0.05em] transition-colors duration-300 group-hover:text-[var(--tint)]">
                {lead.value}
              </span>
              <span className="mt-1.5 block text-[13.5px] text-secondary">{lead.label}</span>
            </p>
          ) : (
            <p className="text-[15px] font-medium text-primary max-w-[22ch]">{study.card.problem}</p>
          )}
          <span className="mono-label whitespace-nowrap">
            {project.industry} · {project.year}
          </span>
        </div>
      </div>
    </a>
  );
};

const WorkSection = () => {
  const reduceMotion = useReducedMotion();
  const section = useRef(null);
  const track = useRef(null);
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(1);
  const pinned = wide && !reduceMotion;

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setWide(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // How far the track needs to travel sideways
  useLayoutEffect(() => {
    if (!pinned) return undefined;
    const measure = () => setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -distance]), { stiffness: 140, damping: 26, mass: 0.4 });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setCurrent(Math.min(shown.length, Math.max(1, Math.round(value * (shown.length - 1)) + 1)));
  });

  const intro = (
    <div className="flex shrink-0 flex-col justify-between lg:w-[380px] lg:pr-6">
      <SectionHeading eyebrow="Selected work" title="Nine products, nine" accent="stories." />
      <div className="mt-8 lg:mt-0">
        <p className="text-[15px] leading-relaxed text-secondary max-w-[32ch]">
          SaaS, websites and mobile apps. Each one is a short case study with the problem, the calls I made, and what happened after launch.
        </p>
        {pinned && <p className="mono-label mt-6">Keep scrolling →</p>}
      </div>
    </div>
  );

  if (!pinned) {
    return (
      <section data-layer="Selected work" id="work" ref={section} className="bg-background text-primary py-24 sm:py-32">
        <div className="shell">
          {intro}
          <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
            {shown.map((project, index) => (
              <li key={project.id}>
                <WorkCard project={project} index={index} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section data-layer="Selected work"
      id="work"
      ref={section}
      data-annotate="work: pinned reel, vertical scroll drives translateX, spring 140/26"
      className="relative bg-background text-primary"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.ul ref={track} style={{ x }} className="flex w-max items-stretch gap-6 pl-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))] pr-[10vw] pt-16">
          <li className="flex">{intro}</li>
          {shown.map((project, index) => (
            <li key={project.id} className="w-[min(36vw,560px)] h-[min(70vh,640px)]">
              <WorkCard project={project} index={index} />
            </li>
          ))}
        </motion.ul>

        {/* Progress */}
        <div className="shell mt-8 flex items-center gap-5">
          <span className="mono-label tabular-nums">
            {String(current).padStart(2, '0')} / {String(shown.length).padStart(2, '0')}
          </span>
          <div className="h-px flex-1 bg-line">
            <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
