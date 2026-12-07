import React, { useEffect, useState } from 'react';

/*
  The page as a Figma layers panel. Every section tagged data-layer becomes a
  frame; the one on screen is selected, and clicking a layer flies to it.
  Collapsed to a column of ticks until hovered. Wide screens only.
*/
const LAYERS = ['Hero', 'Results', 'Selected work', 'More work', 'Kinetic type', 'Statement', 'Experience', 'Toolkit', 'Arcade', 'Contact'];
const nodeOf = (layer) => document.querySelector(`[data-layer="${layer}"]`);

const LayersPanel = () => {
  const layers = LAYERS;
  const [active, setActive] = useState(0);
  const [y, setY] = useState(0);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const nodes = LAYERS.map(nodeOf);

    const update = () => {
      const middle = window.innerHeight * 0.45;
      let current = 0;
      nodes.forEach((node, index) => {
        if (node && node.getBoundingClientRect().top <= middle) current = index;
      });
      setActive(current);
      setY(Math.round(window.scrollY));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPercent(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    const first = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const go = (index) => {
    const node = nodeOf(LAYERS[index]);
    if (!node) return;
    if (window.__lenis) window.__lenis.scrollTo(node, { offset: index === 0 ? 0 : -10 });
    else node.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Page layers"
      className="group/layers fixed left-1.5 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
    >
      <div className="rounded-2xl border border-transparent p-2 transition-[background-color,border-color,box-shadow] duration-300 group-hover/layers:border-line group-hover/layers:bg-surface/90 group-hover/layers:shadow-[0_20px_60px_rgba(0,0,0,0.3)] group-hover/layers:backdrop-blur-xl group-focus-within/layers:border-line group-focus-within/layers:bg-surface/90">
        <p className="mono-label mb-1.5 hidden px-2 pt-1 group-hover/layers:block group-focus-within/layers:block">Layers</p>
        <ol className="flex flex-col">
          {layers.map((layer, index) => {
            const selected = index === active;
            return (
              <li key={layer}>
                <button
                  type="button"
                  onClick={() => go(index)}
                  aria-current={selected ? 'true' : undefined}
                  className={`flex h-7 w-full items-center gap-2.5 rounded-md px-2 text-left text-[12.5px] transition-colors ${
                    selected ? 'text-primary group-hover/layers:bg-accent/15' : 'text-secondary hover:text-primary group-hover/layers:hover:bg-card'
                  }`}
                >
                  {/* Frame glyph, or a tick when collapsed */}
                  <span
                    aria-hidden="true"
                    className={`h-[2px] shrink-0 rounded-full transition-all duration-300 group-hover/layers:hidden group-focus-within/layers:hidden ${
                      selected ? 'w-4 bg-accent' : 'w-2 bg-line'
                    }`}
                  />
                  <span aria-hidden="true" className={`hidden font-mono text-[12px] group-hover/layers:inline group-focus-within/layers:inline ${selected ? 'text-accent' : ''}`}>
                    #
                  </span>
                  <span className="sr-only group-hover/layers:not-sr-only group-focus-within/layers:not-sr-only whitespace-nowrap pr-4">{layer}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mono-label mt-2 hidden border-t border-line px-2 pt-2 tabular-nums group-hover/layers:block group-focus-within/layers:block">
          Y {y.toLocaleString('en-IN')} · {percent}%
        </p>
        <p className="mono-label mt-1 hidden px-2 pb-1 group-hover/layers:block group-focus-within/layers:block">
          psst: type <span className="text-accent">hire</span>
        </p>
      </div>
    </nav>
  );
};

export default LayersPanel;
