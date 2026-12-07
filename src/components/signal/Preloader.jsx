import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/*
  The loading screen, as a design file. A big counter sits inside a Figma-style
  selection box (handles, live W × H), the status line jokes about design work,
  and holding anywhere (or Space) boosts the load 4×. At 100 the whole screen
  lifts away and the particle name assembles underneath.
  Shown once per browser session.
*/
const STATUSES = [
  'Kerning the letters',
  'Snapping everything to the 8pt grid',
  'Renaming “Frame 427”',
  'Deleting the 48th shade of grey',
  'Detaching instances, responsibly',
  'Making the logo bigger',
  'Hiding the lorem ipsum',
  'Asking for feedback (kidding)',
  'Nudging one pixel to the left',
  'Pretending this was always the plan',
];

const BOOST = 4;

const Preloader = ({ onDone }) => {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [boosting, setBoosting] = useState(false);
  const [status, setStatus] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const value = useRef(0);
  const boost = useRef(false);
  const number = useRef(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  // Hold the page still while loading
  useEffect(() => {
    window.__lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    return () => {
      document.documentElement.style.overflow = '';
      window.__lenis?.start();
    };
  }, []);

  // The counter: time-based, a little faster while boosted, and it waits
  // near the end if the fonts and page haven't really finished loading
  useEffect(() => {
    let ready = false;
    const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
    Promise.all([document.fonts.ready, loaded]).then(() => {
      ready = true;
    });
    const duration = reduceMotion ? 700 : 2800;
    let last = performance.now();
    let frame = 0;
    let finished = false;
    const tick = (now) => {
      const delta = Math.min(now - last, 64);
      last = now;
      let speed = (100 / duration) * (boost.current ? BOOST : 1);
      if (!ready && value.current > 88) speed *= 0.06;
      value.current = Math.min(100, value.current + delta * speed);
      setProgress(value.current);
      if (value.current < 100) frame = requestAnimationFrame(tick);
      else if (!finished) {
        finished = true;
        setTimeout(() => setLeaving(true), reduceMotion ? 100 : 420);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion]);

  // Rotating status line
  useEffect(() => {
    const timer = setInterval(() => setStatus((index) => (index + 1) % STATUSES.length), boosting ? 160 : 520);
    return () => clearInterval(timer);
  }, [boosting]);

  // Hold to boost: pointer anywhere, or Space. Escape skips.
  useEffect(() => {
    const on = () => {
      boost.current = true;
      setBoosting(true);
    };
    const off = () => {
      boost.current = false;
      setBoosting(false);
    };
    const onKeyDown = (event) => {
      if (event.code === 'Space') {
        event.preventDefault();
        on();
      }
      if (event.key === 'Escape') value.current = 100;
    };
    const onKeyUp = (event) => event.code === 'Space' && off();
    window.addEventListener('pointerdown', on);
    window.addEventListener('pointerup', off);
    window.addEventListener('pointercancel', off);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('pointerdown', on);
      window.removeEventListener('pointerup', off);
      window.removeEventListener('pointercancel', off);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Live W × H of the selected number, like a design tool
  useLayoutEffect(() => {
    const node = number.current;
    const measure = () => setBox({ w: Math.round(node.offsetWidth), h: Math.round(node.offsetHeight) });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const shown = Math.floor(progress);
  const done = shown >= 100;
  const handle = 'absolute h-2.5 w-2.5 border border-accent bg-background';

  return (
    <motion.div
      role="progressbar"
      aria-label="Loading the portfolio"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={shown}
      data-cursor={done ? 'Here we go' : boosting ? 'Boosting ×4' : 'Hold to boost'}
      initial={false}
      animate={leaving ? (reduceMotion ? { opacity: 0 } : { y: '-100%', borderBottomLeftRadius: '50% 12vh', borderBottomRightRadius: '50% 12vh' }) : { y: 0 }}
      transition={{ duration: reduceMotion ? 0.3 : 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => leaving && onDone()}
      className="fixed inset-0 z-[80] flex select-none flex-col justify-between overflow-hidden bg-background text-primary"
    >
      {/* Boost glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent blur-[140px] transition-opacity duration-500"
        style={{ opacity: boosting ? 0.16 : 0.05 }}
      />

      {/* Top readout */}
      <div className="shell relative flex items-center justify-between pt-6">
        <p className="inline-flex items-center gap-2.5 text-[15px] font-medium">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-accent font-mono text-[11px] font-semibold text-accent-ink">AN</span>
          Akhil Nishtala
        </p>
        <p className="mono-label">Portfolio.fig — 2026</p>
      </div>

      {/* The selected counter */}
      <div className="shell relative">
        <div className="relative inline-block">
          <span className="absolute -top-8 left-0 rounded bg-accent px-1.5 py-0.5 font-mono text-[11px] text-accent-ink tabular-nums">
            {box.w} × {box.h}
          </span>
          <motion.div
            ref={number}
            animate={boosting && !reduceMotion ? { x: [0, -2, 2, -1, 1, 0] } : { x: 0 }}
            transition={boosting ? { duration: 0.25, repeat: Infinity } : { duration: 0.2 }}
            className={`relative border border-accent px-3 sm:px-5 ${boosting ? 'text-accent' : ''}`}
          >
            <span className="block text-[clamp(8rem,34vw,19rem)] font-medium leading-[0.9] tracking-[-0.07em] tabular-nums remix-type">
              {shown}
              <span className="accent-serif ml-1 align-top text-[0.32em] text-accent">%</span>
            </span>
            <span className={`${handle} -left-[5px] -top-[5px]`} />
            <span className={`${handle} -right-[5px] -top-[5px]`} />
            <span className={`${handle} -bottom-[5px] -left-[5px]`} />
            <span className={`${handle} -bottom-[5px] -right-[5px]`} />
          </motion.div>
        </div>

        <p className="mt-8 font-mono text-[13px] uppercase tracking-[0.04em] text-secondary sm:text-[14px]" aria-live="off">
          <span className="text-accent">→</span> {done ? 'Ready. Say hi.' : `${STATUSES[status]}…`}
        </p>
      </div>

      {/* Hint, skip and the bar */}
      <div className="shell relative pb-6">
        <div className="flex items-end justify-between gap-6">
          <p className="mono-label">
            {boosting ? (
              <span className="text-accent">Boosting ×{BOOST} ⚡</span>
            ) : (
              <>
                <span className="hidden sm:inline">Hold anywhere (or Space) to boost</span>
                <span className="sm:hidden">Hold the screen to boost</span>
              </>
            )}
          </p>
          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => {
              value.current = 100;
            }}
            className="font-mono text-[12px] uppercase tracking-[0.06em] text-secondary underline-offset-4 hover:text-primary hover:underline"
          >
            Skip
          </button>
        </div>
        <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-line">
          <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;
