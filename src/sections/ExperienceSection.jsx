import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { experience } from '../data/portfolio';
import SectionHeading from '../components/type/SectionHeading';

/*
  Experience as a timeline you scrub. Drag the handle (or click a stop, or use
  the arrow keys) and the chapter above changes. Starts on the current role.
*/
const chapters = [...experience].reverse(); // oldest first, left to right

const startYear = (duration) => duration.match(/\d{4}/)?.[0] ?? '';

const ExperienceSection = () => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(chapters.length - 1);
  const [direction, setDirection] = useState(1);
  const track = useRef(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const knobX = useMotionValue(0);
  const dragging = useRef(false);

  const stopX = (index) => (chapters.length === 1 ? 0 : (index / (chapters.length - 1)) * trackWidth);

  useLayoutEffect(() => {
    const measure = () => setTrackWidth(track.current.getBoundingClientRect().width);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  // Keep the handle on the active stop (except while it's being dragged)
  useEffect(() => {
    if (dragging.current) return;
    const target = chapters.length === 1 ? 0 : (active / (chapters.length - 1)) * trackWidth;
    if (reduceMotion) knobX.set(target);
    else animate(knobX, target, { type: 'spring', stiffness: 380, damping: 32 });
  }, [active, trackWidth, knobX, reduceMotion]);

  const go = (index) => {
    const next = Math.max(0, Math.min(chapters.length - 1, index));
    setDirection(next >= active ? 1 : -1);
    setActive(next);
  };

  const nearest = (x) => Math.round((x / Math.max(trackWidth, 1)) * (chapters.length - 1));

  const onKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(chapters.length - 1);
    else if (step) go(active + step);
    else return;
    event.preventDefault();
  };

  const job = chapters[active];
  const isCurrent = /present/i.test(job.duration);

  return (
    <section data-layer="Experience" id="experience" data-annotate="experience: drag the handle, it snaps to the nearest chapter" className="bg-background text-primary py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <SectionHeading eyebrow="Experience" title="Five teams that didn’t say “we’ll get back to" accent="you.”" />
          <p className="mono-label">Drag the handle · or use ← →</p>
        </div>

        {/* The chapter */}
        <div className="relative mt-12 min-h-[240px] overflow-hidden rounded-[28px] border border-line bg-surface p-7 sm:p-10">
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * 60, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -60, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-8"
            >
              <div className="md:col-span-8">
                <p className="mono-label">
                  Chapter {String(active + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}
                </p>
                <h3 className="mt-5 text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.04em]">{job.role}</h3>
                <p className="mt-3 text-[17px] text-secondary">
                  {job.company}
                  {isCurrent && <span className="accent-serif text-[1.15em] text-accent"> · now</span>}
                </p>
              </div>
              <div className="md:col-span-4 flex md:flex-col md:items-end justify-between gap-6">
                <div className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl border border-line bg-white p-2.5">
                  <img src={job.logo} alt={`${job.company} logo`} className="h-full w-full object-contain" />
                </div>
                <dl className="text-right">
                  <dt className="sr-only">When</dt>
                  <dd className="text-[15px] font-medium">{job.duration}</dd>
                  <dt className="sr-only">Where</dt>
                  <dd className="mono-label mt-1.5">{job.location}</dd>
                </dl>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* The scrubber */}
        <div className="mt-12 px-3 sm:px-6">
          <div ref={track} className="relative h-12">
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
            <motion.div className="absolute left-0 top-1/2 h-px -translate-y-1/2 origin-left bg-accent" style={{ width: knobX }} />

            {chapters.map((chapter, index) => (
              <button
                key={chapter.company}
                type="button"
                onClick={() => go(index)}
                aria-label={`${chapter.role}, ${chapter.company}`}
                tabIndex={-1}
                className="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 p-3"
                style={{ left: stopX(index) }}
              >
                <span className={`block h-2.5 w-2.5 rounded-full transition-colors ${index <= active ? 'bg-accent' : 'bg-line group-hover:bg-secondary'}`} />
                <span className={`mono-label absolute left-1/2 top-9 -translate-x-1/2 whitespace-nowrap transition-colors ${index === active ? '!text-primary' : ''}`}>
                  {startYear(chapter.duration)}
                </span>
              </button>
            ))}

            <motion.div
              role="slider"
              tabIndex={0}
              aria-label="Experience timeline"
              aria-valuemin={1}
              aria-valuemax={chapters.length}
              aria-valuenow={active + 1}
              aria-valuetext={`${job.role} at ${job.company}, ${job.duration}`}
              onKeyDown={onKeyDown}
              drag="x"
              dragConstraints={{ left: 0, right: trackWidth }}
              dragElastic={0.04}
              dragMomentum={false}
              onDragStart={() => {
                dragging.current = true;
              }}
              onDrag={() => {
                const index = nearest(knobX.get());
                if (index !== active) go(index);
              }}
              onDragEnd={() => {
                dragging.current = false;
                animate(knobX, stopX(nearest(knobX.get())), { type: 'spring', stiffness: 380, damping: 32 });
              }}
              style={{ x: knobX }}
              data-cursor="Drag"
              className="absolute left-0 top-1/2 -ml-5 -mt-5 grid h-10 w-10 cursor-grab touch-none place-items-center rounded-full bg-accent text-accent-ink shadow-[0_0_0_6px_color-mix(in_srgb,var(--color-accent)_20%,transparent)] active:cursor-grabbing"
            >
              <span className="font-mono text-[10px] font-semibold">{String(active + 1).padStart(2, '0')}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
