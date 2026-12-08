import React, { useState, useEffect, lazy, Suspense } from 'react';
import { flushSync } from 'react-dom';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import HeroSection from './sections/HeroSection';
import WorkSection from './sections/WorkSection';
import ResultsMarquee from './sections/ResultsMarquee';
import CursorLabel from './components/CursorLabel';
import RemixPanel from './components/signal/RemixPanel';
import Preloader from './components/signal/Preloader';
import LayersPanel from './components/signal/LayersPanel';
import PixelSparks from './components/signal/PixelSparks';
import VelocityBand from './sections/VelocityBand';
import MoreWorkSection from './sections/MoreWorkSection';
import ToolsSection from './sections/ToolsSection';
import StatementSection from './sections/StatementSection';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';
import DesignTestSection from './sections/DesignTestSection';
import GlassesInspector from './components/GlassesInspector';
import { caseStudies } from './case-studies';
import PresenceLayer from './presence/PresenceLayer';
import { Analytics } from '@vercel/analytics/react';
import { FiX } from 'react-icons/fi';
import { LOCATION_EVENT, isModifiedClick, navigate, readRoute } from './utils/router';
import { applyMeta, homeMeta, studyMeta } from './seo/site';

// Loaded only when someone opens a case study or the 60-second version
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const QuickView = lazy(() => import('./sections/QuickView'));

function App() {
  useSmoothScroll();
  // Theme: the visitor's own pick if they've made one, otherwise their device setting
  const systemDark = () => typeof window === 'undefined' || window.matchMedia('(prefers-color-scheme: dark)').matches;
  const [choice, setChoice] = useState(() => (typeof window === 'undefined' ? null : localStorage.getItem('theme-choice')));
  const [system, setSystem] = useState(() => (systemDark() ? 'dark' : 'light'));
  const theme = choice || system;

  // Follow the device live (e.g. it switches to dark at sunset), until they pick
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSystem(query.matches ? 'dark' : 'light');
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a0a0b' : '#f3f3ef');
  }, [theme]);

  // Path routing: /work/planck opens a case study, / is the home page (#work etc. are its sections)
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const update = () => setRoute(readRoute());
    // Internal links change the page without a reload. On a case study, "#work" means the home page's section.
    const handleClick = (event) => {
      if (event.defaultPrevented || isModifiedClick(event)) return;
      const link = event.target.closest?.('a[href^="/"], a[href^="#"]');
      if (!link || link.target || link.hasAttribute('download')) return;
      const href = link.getAttribute('href');
      if (href.startsWith('#') && window.location.pathname === '/') return; // in-page anchor, left to smooth scroll
      event.preventDefault();
      navigate(href.startsWith('#') ? `/${href}` : href);
    };
    window.addEventListener('popstate', update);
    window.addEventListener('hashchange', update);
    window.addEventListener(LOCATION_EVENT, update);
    document.addEventListener('click', handleClick);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener('hashchange', update);
      window.removeEventListener(LOCATION_EVENT, update);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  const study = route.slug ? caseStudies[route.slug] : null;

  // The playful loading screen: home page only, once per browser session
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined' || readRoute().slug || sessionStorage.getItem('loaded')) return false;
    document.documentElement.dataset.loading = 'true'; // the hero waits for it
    return true;
  });
  const finishLoading = () => {
    sessionStorage.setItem('loaded', '1');
    delete document.documentElement.dataset.loading;
    setLoading(false);
    window.dispatchEvent(new Event('loader:done'));
  };

  // Title, description and share tags for the page being shown
  useEffect(() => {
    applyMeta(study ? studyMeta(study) : homeMeta);
  }, [study]);

  // Open case studies at the top, and land home links on their section
  useEffect(() => {
    if (study || route.hash.length <= 1) {
      window.scrollTo(0, 0);
      return;
    }
    requestAnimationFrame(() => document.getElementById(route.hash.slice(1))?.scrollIntoView());
  }, [route, study]);

  const goHome = (section) => {
    navigate(`/#${section}`);
  };

  // "In a hurry?" mode: a 60-second version of the whole site
  const [hurry, setHurry] = useState(false);
  const toggleHurry = () => {
    setHurry((previous) => !previous);
    window.scrollTo(0, 0);
  };

  // Inspect mode: shows the grid, spacing and type specs across the page
  const [glasses, setGlasses] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('glasses', glasses);
  }, [glasses]);

  const toggleGlasses = () => setGlasses((previous) => !previous);

  // Switching theme: the new one grows out of the button as a circle
  const toggleTheme = (event) => {
    const next = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme-choice', next);
    const root = document.documentElement;
    const apply = () => {
      root.classList.toggle('dark', next === 'dark');
      flushSync(() => setChoice(next));
    };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || still) {
      apply();
      return;
    }
    const box = event?.currentTarget?.getBoundingClientRect?.();
    const x = box ? box.left + box.width / 2 : window.innerWidth / 2;
    const y = box ? box.top + box.height / 2 : 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.classList.add('theme-switching'); // freeze colour transitions so the snapshot is clean
    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
    transition.finished.finally(() => root.classList.remove('theme-switching'));
  };

  return (
    <div className="bg-background text-primary min-h-screen transition-colors duration-300 relative">
      {/* Vercel Analytics: page views, only counted once the site is deployed on Vercel */}
      <Analytics />
      <CursorLabel />
      {loading && <Preloader onDone={finishLoading} theme={theme} themeSource={choice ? 'choice' : 'system'} />}
      <PixelSparks />
      {!glasses && <RemixPanel />}
      <PresenceLayer view={study ? `case-${study.slug}` : hurry ? 'quick' : 'home'} raised={glasses} />
      {glasses && (
        <>
          <GlassesInspector />
          <button
            type="button"
            onClick={toggleGlasses}
            className="fixed z-40 right-3 sm:right-5 bottom-3 sm:bottom-5 h-11 pl-4 pr-3 rounded-full bg-spec text-black text-[14px] font-semibold inline-flex items-center gap-2 shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:opacity-90"
          >
            Take off glasses <FiX size={16} aria-hidden="true" />
          </button>
        </>
      )}
      <Suspense fallback={<div className="min-h-svh bg-background" />}>
      {study ? (
        <>
          <CaseStudyPage
            study={study}
            theme={theme}
            toggleTheme={toggleTheme}
            glasses={glasses}
            toggleGlasses={toggleGlasses}
            goHome={goHome}
          />
          <ContactSection />
        </>
      ) : hurry ? (
        <QuickView theme={theme} toggleTheme={toggleTheme} exit={toggleHurry} />
      ) : (
        <main>
          <LayersPanel />
          <HeroSection theme={theme} toggleTheme={toggleTheme} glasses={glasses} toggleGlasses={toggleGlasses} toggleHurry={toggleHurry} />
          {/* Proof first: real numbers, then the work behind them */}
          <ResultsMarquee />
          <WorkSection />
          <MoreWorkSection />
          <VelocityBand />
          <StatementSection />
          <ExperienceSection />
          {/* Then the fun */}
          <ToolsSection />
          <DesignTestSection />
          <ContactSection />
        </main>
      )}
      </Suspense>
    </div>
  );
}

export default App;
