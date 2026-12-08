import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { FiCheck, FiMoon, FiSun } from 'react-icons/fi';

/*
  The loading screen, as a site setting itself up for this visitor.

  It opens "unstyled": grey, default browser fonts, no accent. A settings card
  checks their screen, theme, motion preference and local time. When the theme
  resolves, their light or dark theme washes in as a circle that grows out of
  the little toggle, restyling everything (fonts, colours, the lime) as it goes.

  The counter sits in a Figma-style selection box; holding anywhere (or Space)
  boosts it 4×. At 100 the screen lifts away and the particle name assembles.
  Shown once per browser session.
*/
const JOKES = [
  'Kerning the letters',
  'Snapping everything to the 8pt grid',
  'Renaming “Frame 427”',
  'Deleting the 48th shade of grey',
  'Detaching instances, responsibly',
  'Making the logo bigger',
  'Hiding the lorem ipsum',
  'Nudging one pixel to the left',
];

const BOOST = 4;
const STEPS = [12, 30, 54, 74]; // progress at which each setting resolves
const THEME_STEP = 1;

// "Before CSS": the look of a page with no styles yet
const UNSTYLED = {
  '--color-background': '#1f1f21',
  '--color-surface': '#27272a',
  '--color-card': '#2e2e31',
  '--color-primary': '#cfcfca',
  '--color-secondary': '#85857f',
  '--color-line': 'rgba(255,255,255,0.13)',
  '--color-accent': '#77776f',
  '--color-accent-ink': '#f1f1ec',
  '--font-sans': '"Times New Roman", Times, serif',
  '--font-mono': '"Courier New", Courier, monospace',
  '--font-serif': '"Times New Roman", Times, serif',
  fontFamily: '"Times New Roman", Times, serif',
  letterSpacing: 0,
};

const greeting = (hour) => (hour < 5 ? 'Up late?' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : hour < 22 ? 'Good evening' : 'Up late?');

const readEnvironment = (reduceMotion) => {
  const width = window.innerWidth;
  const now = new Date();
  return {
    screen: `${width < 768 ? 'Phone' : width < 1100 ? 'Tablet' : 'Desktop'} · ${width}px`,
    motion: reduceMotion ? 'Reduced, respected' : 'Full motion',
    time: `${new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(now)} · ${greeting(now.getHours())}`,
  };
};

// One full copy of the screen. Rendered twice: unstyled underneath, themed on top.
const Scene = ({ onSkip, shown, boosting, status, resolved, env, theme, themeSource, numberRef, toggleRef, box, unstyled }) => {
  const done = shown >= 100;
  const handle = 'absolute h-2.5 w-2.5 border border-accent bg-background';
  const dark = theme === 'dark';
  const rows = [
    { label: 'Screen', value: env.screen },
    { label: 'Appearance', value: `${dark ? 'Dark' : 'Light'}, ${themeSource === 'system' ? 'from your device' : 'your last pick'}` },
    { label: 'Motion', value: env.motion },
    { label: 'Local time', value: env.time },
  ];

  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-background text-primary" style={unstyled ? UNSTYLED : undefined}>
      {/* Boost glow */}
      {!unstyled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent blur-[140px] transition-opacity duration-500"
          style={{ opacity: boosting ? 0.16 : 0.05 }}
        />
      )}

      {/* Top readout */}
      <div className="shell relative flex items-center justify-between pt-6">
        <p className="inline-flex items-center gap-2.5 text-[15px] font-medium">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-accent font-mono text-[11px] font-semibold text-accent-ink">AN</span>
          Akhil Nishtala
        </p>
        <p className="mono-label">{unstyled ? 'index.html — no styles yet' : 'Portfolio.fig — 2026'}</p>
      </div>

      {/* Counter and the setup card */}
      <div className="shell relative flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="relative inline-block">
            <span className="absolute -top-8 left-0 rounded bg-accent px-1.5 py-0.5 font-mono text-[11px] text-accent-ink tabular-nums">
              {box.w} × {box.h}
            </span>
            <motion.div
              ref={numberRef}
              animate={boosting ? { x: [0, -2, 2, -1, 1, 0] } : { x: 0 }}
              transition={boosting ? { duration: 0.25, repeat: Infinity } : { duration: 0.2 }}
              className={`relative border border-accent px-3 sm:px-5 ${boosting ? 'text-accent' : ''}`}
            >
              <span className="block text-[clamp(7rem,30vw,17rem)] font-medium leading-[0.9] tracking-[-0.07em] tabular-nums remix-type">
                {shown}
                <span className="accent-serif ml-1 align-top text-[0.32em] text-accent">%</span>
              </span>
              <span className={`${handle} -left-[5px] -top-[5px]`} />
              <span className={`${handle} -right-[5px] -top-[5px]`} />
              <span className={`${handle} -bottom-[5px] -left-[5px]`} />
              <span className={`${handle} -bottom-[5px] -right-[5px]`} />
            </motion.div>
          </div>
          <p className="mt-7 font-mono text-[13px] uppercase tracking-[0.04em] text-secondary sm:text-[14px]">
            <span className="text-accent">→</span>{' '}
            {done
              ? 'Ready. Say hi.'
              : resolved === THEME_STEP + 1
                ? `Switching to your ${theme} theme…`
                : resolved <= THEME_STEP
                  ? 'Reading your settings…'
                  : `${JOKES[status % JOKES.length]}…`}
          </p>
        </div>

        {/* Setting up for you */}
        <div className="w-full max-w-[360px] rounded-2xl border border-line bg-surface/80 p-4 backdrop-blur">
          <p className="mono-label flex items-center justify-between">
            Setting up for you <span className="tabular-nums">{Math.min(resolved, STEPS.length)}/{STEPS.length}</span>
          </p>
          <ul className="mt-3 divide-y divide-line">
            {rows.map((row, index) => {
              const ok = resolved > index;
              const isTheme = index === THEME_STEP;
              return (
                <li key={row.label} className="flex items-center justify-between gap-4 py-2.5 text-[13.5px]">
                  <span className="inline-flex items-center gap-2.5 text-secondary">
                    <span className={`grid h-4 w-4 place-items-center rounded-full transition-colors ${ok ? 'bg-accent text-accent-ink' : 'border border-line'}`}>
                      {ok && <FiCheck size={10} strokeWidth={3} aria-hidden="true" />}
                    </span>
                    {row.label}
                  </span>
                  <span className="inline-flex items-center gap-2.5 text-right font-medium">
                    {ok ? row.value : <span className="text-secondary motion-safe:animate-pulse">checking…</span>}
                    {isTheme && (
                      <span
                        ref={toggleRef}
                        aria-hidden="true"
                        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-500 ${ok ? 'bg-accent' : 'bg-line'}`}
                      >
                        <span
                          className="absolute grid h-4 w-4 place-items-center rounded-full bg-background text-primary transition-[left] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                          style={{ left: ok ? (dark ? 18 : 2) : 10 }}
                        >
                          {ok && (dark ? <FiMoon size={9} /> : <FiSun size={9} />)}
                        </span>
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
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
            onClick={onSkip}
            tabIndex={unstyled ? -1 : undefined}
            className="font-mono text-[12px] uppercase tracking-[0.06em] text-secondary underline-offset-4 hover:text-primary hover:underline"
          >
            Skip
          </button>
        </div>
        <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-line">
          <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${shown / 100})` }} />
        </div>
      </div>
    </div>
  );
};

const Preloader = ({ onDone, theme, themeSource }) => {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [boosting, setBoosting] = useState(false);
  const [status, setStatus] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [env] = useState(() => readEnvironment(window.matchMedia('(prefers-reduced-motion: reduce)').matches));
  const value = useRef(0);
  const boost = useRef(false);
  const number = useRef(null);
  const toggle = useRef(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  // The themed layer is revealed through a growing circle
  const radius = useMotionValue(0);
  const originX = useMotionValue(0);
  const originY = useMotionValue(0);
  const clipPath = useMotionTemplate`circle(${radius}px at ${originX}px ${originY}px)`;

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

  // The counter: time-based, faster while boosted, and it waits near the end
  // if the fonts and page haven't really finished loading
  useEffect(() => {
    let ready = false;
    const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
    Promise.all([document.fonts.ready, loaded]).then(() => {
      ready = true;
    });
    const duration = reduceMotion ? 1600 : 3600;
    let last = performance.now();
    let frame = 0;
    let finished = false;
    let washed = false;

    const washIn = () => {
      washed = true;
      const knob = toggle.current?.getBoundingClientRect();
      const x = knob ? knob.left + knob.width / 2 : window.innerWidth / 2;
      const y = knob ? knob.top + knob.height / 2 : window.innerHeight / 2;
      originX.set(x);
      originY.set(y);
      const far = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 40;
      if (reduceMotion) radius.set(far);
      else animate(radius, far, { duration: 1.15, ease: [0.65, 0, 0.35, 1] });
    };

    const tick = (now) => {
      const delta = Math.min(now - last, 64);
      last = now;
      let speed = (100 / duration) * (boost.current ? BOOST : 1);
      if (!ready && value.current > 88) speed *= 0.06;
      value.current = Math.min(100, value.current + delta * speed);
      if (!washed && value.current >= STEPS[THEME_STEP]) washIn();
      setProgress(value.current);
      if (value.current < 100) frame = requestAnimationFrame(tick);
      else if (!finished) {
        finished = true;
        if (!washed) washIn();
        setTimeout(() => setLeaving(true), reduceMotion ? 150 : 650);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion, originX, originY, radius]);

  // Rotating joke line
  useEffect(() => {
    const timer = setInterval(() => setStatus((index) => index + 1), boosting ? 160 : 560);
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
  const resolved = STEPS.filter((step) => shown >= step).length;
  const shared = { onSkip: () => (value.current = 100), shown, boosting: boosting && !reduceMotion, status, resolved, env, theme, themeSource, box };

  return (
    <motion.div
      role="progressbar"
      aria-label="Loading the portfolio"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={shown}
      data-cursor={shown >= 100 ? 'Here we go' : boosting ? 'Boosting ×4' : 'Hold to boost'}
      initial={false}
      animate={leaving ? (reduceMotion ? { opacity: 0 } : { y: '-100%', borderBottomLeftRadius: '50% 12vh', borderBottomRightRadius: '50% 12vh' }) : { y: 0 }}
      transition={{ duration: reduceMotion ? 0.3 : 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => leaving && onDone()}
      className="fixed inset-0 z-[80] select-none overflow-hidden"
    >
      {/* Unstyled, underneath */}
      <div aria-hidden="true" className="absolute inset-0">
        <Scene {...shared} unstyled />
      </div>
      {/* Their theme, washing in from the toggle */}
      <motion.div className="absolute inset-0" style={{ clipPath }}>
        <Scene {...shared} numberRef={number} toggleRef={toggle} />
      </motion.div>
    </motion.div>
  );
};

export default Preloader;
