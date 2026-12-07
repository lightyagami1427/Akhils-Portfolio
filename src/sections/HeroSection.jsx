import React, { useState, useEffect, useRef } from 'react';
import { FiSun, FiMoon, FiArrowDown, FiArrowUpRight, FiClock } from 'react-icons/fi';
import { getVisitorCompany } from '../utils/visitor';
import GlassesNote from '../components/GlassesNote';
import GlassesIcon from '../components/GlassesIcon';
import SwapWord from '../components/type/SwapWord';
import ParticleName from '../components/signal/ParticleName';
import Magnetic from '../components/signal/Magnetic';

const RESUME_URL = 'https://drive.google.com/file/d/1SccGI_9RuJTLRuAfWZaFL-CjYijlzDCf/view?usp=sharing';
const EMAIL = 'mailto:akhilnishtala14@gmail.com';

// The word at the end of the headline that visitors can swap. The first one is what search engines read.
const OUTCOMES = ['obvious', 'effortless', 'calm', 'inevitable'];

const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Arcade', href: '#arcade' },
  { label: 'Contact', href: '#contact' },
];

const NAME = 'Akhil Nishtala';

const istTime = () =>
  new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(new Date());

const HeroSection = ({ theme, toggleTheme, glasses, toggleGlasses, toggleHurry }) => {
  const [company] = useState(getVisitorCompany);
  const [time, setTime] = useState(istTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(istTime()), 20000);
    return () => clearInterval(timer);
  }, []);

  // The top bar gets a backdrop once the page scrolls
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Type playground: whatever the visitor types becomes the particle word
  const [typed, setTyped] = useState('');
  const [focused, setFocused] = useState(false);
  const [count, setCount] = useState(0);
  const input = useRef(null);
  const shown = typed.trim() || NAME;

  // Drift back to the name a few seconds after they stop playing
  useEffect(() => {
    if (!typed || focused) return undefined;
    const timer = setTimeout(() => setTyped(''), 3500);
    return () => clearTimeout(timer);
  }, [typed, focused]);

  // On the hero, just start typing: letters jump into the field
  useEffect(() => {
    const onKey = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.key.length !== 1 || !/[\p{L}\p{N}]/u.test(event.key)) return;
      if (event.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if (window.scrollY > window.innerHeight * 0.5) return;
      input.current?.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const iconButton = 'h-9 w-9 rounded-full flex items-center justify-center text-primary hover:bg-card transition-colors';

  return (
    <section data-layer="Hero"
      data-annotate="hero: the name is ~6k particles; they repel within 110px and spring home"
      className="relative flex min-h-svh flex-col overflow-hidden bg-background transition-colors duration-300"
    >
      {/* Soft signal glow behind the name */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[58%] h-[46vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

      {/* Top bar, pinned */}
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? 'bg-background/70 backdrop-blur-xl border-line' : 'bg-transparent border-transparent'
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-4">
          <a href="#top" className="inline-flex items-center gap-2.5 text-[15px] font-medium text-primary whitespace-nowrap">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-accent font-mono text-[11px] font-semibold tracking-normal text-accent-ink">AN</span>
            Akhil Nishtala
          </a>

          <nav aria-label="Main" className="hidden md:flex items-center gap-7 font-mono text-[12px] uppercase tracking-[0.06em] text-secondary">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="relative py-2 hover:text-primary transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-100">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button onClick={toggleHurry} className={iconButton} aria-label="In a hurry? Show the 60-second version" data-cursor="60-second version">
              <FiClock size={16} aria-hidden="true" />
            </button>
            <button
              onClick={toggleGlasses}
              aria-pressed={glasses}
              data-cursor={glasses ? 'Hide specs' : 'Show specs'}
              className={`${iconButton} ${glasses ? '!bg-spec !text-black' : ''}`}
              aria-label={glasses ? 'Take off glasses: hide design specs' : 'Wear glasses: show design specs'}
            >
              <GlassesIcon />
            </button>
            <button onClick={toggleTheme} className={iconButton} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} data-cursor={theme === 'dark' ? 'Lights on' : 'Lights off'}>
              {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
            </button>
            <Magnetic className="hidden sm:inline-block ml-2">
              <a href={EMAIL} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-[14px] font-medium text-accent-ink whitespace-nowrap">
                Let&rsquo;s talk <FiArrowUpRight size={15} aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* Main */}
      <div id="top" className="shell relative z-20 flex flex-1 flex-col justify-center sm:justify-end pt-24 sm:pt-28 pb-10 sm:pb-14">
        {/* Readout row */}
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p className="mono-label">Portfolio — 2026</p>
          <p className="mono-label hidden sm:block">Hyderabad, IN · {time} IST</p>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 font-mono text-[11.5px] uppercase tracking-[0.04em] text-primary">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:animate-ping"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
            </span>
            Available for freelance
          </p>
        </div>

        {company && (
          <p className="mt-6 self-start rounded-full bg-accent px-3.5 py-1.5 text-[13.5px] font-medium text-accent-ink">
            Hi {company} team, this one&rsquo;s for you.
          </p>
        )}

        {/* The name, in particles */}
        <div className="relative mt-8 sm:mt-10">
          <ParticleName text={shown} sizeText={NAME} onCount={setCount} />
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            <label
              data-cursor="Type anything"
              className={`group inline-flex h-11 items-center gap-3 rounded-full border pl-4 pr-1.5 transition-colors ${
                focused ? 'border-accent bg-card' : 'border-line hover:border-secondary'
              }`}
            >
              <span className="mono-label whitespace-nowrap">Your name here →</span>
              <input
                ref={input}
                value={typed}
                maxLength={14}
                spellCheck={false}
                autoComplete="off"
                onChange={(event) => {
                  setTyped(event.target.value);
                  if (/^hire( me)?$/i.test(event.target.value.trim())) window.dispatchEvent(new Event('secret:hire'));
                }}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape' || event.key === 'Enter') event.currentTarget.blur();
                }}
                placeholder="type anything"
                aria-label="Type a word and the particles will spell it"
                className="h-8 w-[9.5rem] rounded-full bg-transparent px-2 text-[15px] font-medium text-primary placeholder:text-secondary/60 focus:outline-none"
              />
              {typed && (
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => setTyped('')}
                  className="h-8 rounded-full bg-accent px-3 font-mono text-[11px] uppercase text-accent-ink"
                >
                  Reset
                </button>
              )}
            </label>
            <p className="mono-label hidden md:block" aria-hidden="true">
              ↖ Move through it · click to scatter
            </p>
            {count > 0 && (
              <p className="mono-label ml-auto hidden sm:block tabular-nums" aria-hidden="true">
                Set in {count.toLocaleString('en-IN')} particles
              </p>
            )}
          </div>
        </div>

        {/* Statement and actions */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-8 border-t border-line pt-8">
          <h1 data-spec="Display" className="lg:col-span-7 text-[clamp(1.6rem,2.7vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.035em] max-w-[24ch]">
            <span className="sr-only">Akhil Nishtala, </span>
            Freelance product &amp; UI/UX designer, making AI, Web3 and SaaS products feel{' '}
            <SwapWord words={OUTCOMES} className="accent-serif text-[1.12em] leading-none text-accent" />
          </h1>

          <div className="lg:col-span-5 flex flex-col justify-between gap-7">
            <p className="text-[15.5px] leading-relaxed text-secondary max-w-[38ch]">
              From the first messy research to the last pixel of handoff, with the numbers to show for it. Currently designing at Flyingduck.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#work"
                  data-cursor="Nine case studies"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary pl-6 pr-5 text-[15px] font-medium text-background"
                >
                  See the work <FiArrowDown size={16} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="One page, promise"
                  className="inline-flex h-12 items-center gap-1.5 rounded-full border border-line px-6 text-[15px] font-medium text-primary hover:bg-card transition-colors"
                >
                  CV <FiArrowUpRight size={15} aria-hidden="true" />
                </a>
              </Magnetic>
              <GlassesNote className="ml-1">the CV is one page. promise.</GlassesNote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
