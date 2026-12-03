import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import HeroSection from './sections/HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import MoreWorkSection from './sections/MoreWorkSection';
import ToolsSection from './sections/ToolsSection';
import StatementSection from './sections/StatementSection';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';
import DesignTestSection from './sections/DesignTestSection';
import StickyNote from './components/StickyNote';
import ScrollMeter from './components/ScrollMeter';
import GlassesInspector from './components/GlassesInspector';
import { caseStudies } from './case-studies';
import PresenceLayer from './presence/PresenceLayer';
import { Analytics } from '@vercel/analytics/react';
import ResultsSection from './sections/ResultsSection';
import { FiX } from 'react-icons/fi';
import { LOCATION_EVENT, isModifiedClick, navigate, readRoute } from './utils/router';
import { applyMeta, homeMeta, studyMeta } from './seo/site';

// Loaded only when someone opens a case study or the 60-second version
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const QuickView = lazy(() => import('./sections/QuickView'));

function App() {
  useSmoothScroll();
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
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

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="bg-background text-primary min-h-screen transition-colors duration-300 relative">
      {/* Vercel Analytics: page views, only counted once the site is deployed on Vercel */}
      <Analytics />
      {!glasses && !hurry && <ScrollMeter />}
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
          <HeroSection theme={theme} toggleTheme={toggleTheme} glasses={glasses} toggleGlasses={toggleGlasses} toggleHurry={toggleHurry} />
          <StickyNote color="yellow" tilt={-3} align="right" spacing="mt-14 -mb-4 sm:-my-10">
            They say AI replaces designers. So I turned myself into an AI designer, so I don&rsquo;t get replaced.
          </StickyNote>
          {/* Proof first */}
          <ResultsSection />
          <ProjectsSection />
          <StickyNote color="pink" tilt={2.5} align="left" spacing="-mt-8 mb-12 sm:-mt-12 sm:mb-16">
            Yes, I can make the logo bigger. No, I won&rsquo;t be happy about it.
          </StickyNote>
          <MoreWorkSection />
          <ExperienceSection />
          <StickyNote color="blue" tilt={-2} align="right">
            My love language is auto layout.
          </StickyNote>
          <StatementSection />
          {/* Then the fun */}
          <ToolsSection />
          <DesignTestSection />
          <StickyNote color="green" tilt={3} align="left">
            I can&rsquo;t unsee 7px where 8px should be. It&rsquo;s a gift and a curse.
          </StickyNote>
          <div className="h-10" aria-hidden="true" />
          <StickyNote color="violet" tilt={-2.5} align="center">
            final_v2_FINAL_final(3).fig is a naming habit I&rsquo;ve quit. Mostly.
          </StickyNote>
          <div className="h-16 sm:h-20" aria-hidden="true" />
          <ContactSection />
        </main>
      )}
      </Suspense>
    </div>
  );
}

export default App;
