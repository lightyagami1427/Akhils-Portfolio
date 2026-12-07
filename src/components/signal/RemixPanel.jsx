import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiX } from 'react-icons/fi';

/*
  "Remix": visitors restyle the whole site live. Pick the accent, the type
  style and the grain; the particle name re-forms in the new type. Their
  version is saved for the next visit.
*/
const ACCENTS = [
  { id: 'signal', name: 'Signal', dark: '#c6f432', light: '#4a7a00', inkDark: '#0a0a0b', inkLight: '#ffffff' },
  { id: 'volt', name: 'Volt', dark: '#6e9bff', light: '#2f5bea', inkDark: '#0a0a0b', inkLight: '#ffffff' },
  { id: 'flare', name: 'Flare', dark: '#ff6b3d', light: '#d0461a', inkDark: '#0a0a0b', inkLight: '#ffffff' },
  { id: 'ultra', name: 'Ultra', dark: '#b796ff', light: '#6b3fd6', inkDark: '#0a0a0b', inkLight: '#ffffff' },
  { id: 'bloom', name: 'Bloom', dark: '#ff86c8', light: '#c2337f', inkDark: '#0a0a0b', inkLight: '#ffffff' },
];

const TYPES = [
  { id: 'grotesk', name: 'Grotesk', sample: 'Aa', className: 'font-sans' },
  { id: 'editorial', name: 'Editorial', sample: 'Aa', className: 'font-serif' },
  { id: 'mono', name: 'Mono', sample: 'Aa', className: 'font-mono' },
];

const DEFAULTS = { accent: 'signal', type: 'grotesk', grain: true };

const load = () => {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem('remix') || '{}') };
  } catch {
    return DEFAULTS;
  }
};

const apply = (remix) => {
  const root = document.documentElement;
  const accent = ACCENTS.find((item) => item.id === remix.accent) ?? ACCENTS[0];
  const dark = root.classList.contains('dark');
  if (accent.id === 'signal') {
    root.style.removeProperty('--color-accent');
    root.style.removeProperty('--color-accent-ink');
  } else {
    root.style.setProperty('--color-accent', dark ? accent.dark : accent.light);
    root.style.setProperty('--color-accent-ink', dark ? accent.inkDark : accent.inkLight);
  }
  root.classList.toggle('type-editorial', remix.type === 'editorial');
  root.classList.toggle('type-mono', remix.type === 'mono');
  root.classList.toggle('no-grain', !remix.grain);
};

const RemixPanel = () => {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  // The app mounts with createRoot (no hydration), so reading storage here is safe
  const [remix, setRemix] = useState(() => (typeof window === 'undefined' ? DEFAULTS : load()));

  useEffect(() => {
    apply(remix);
    localStorage.setItem('remix', JSON.stringify(remix));
    // Light and dark need different shades of the same accent
    const observer = new MutationObserver(() => apply(remix));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [remix]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const set = (patch) => {
    if (patch.type && !reduceMotion) {
      // Replay the cross-fade on every heading
      const root = document.documentElement;
      root.classList.remove('remixing');
      void root.offsetWidth;
      root.classList.add('remixing');
      setTimeout(() => root.classList.remove('remixing'), 600);
    }
    setRemix((previous) => ({ ...previous, ...patch }));
  };
  const changed = remix.accent !== DEFAULTS.accent || remix.type !== DEFAULTS.type || remix.grain !== DEFAULTS.grain;

  const chip = (active) =>
    `rounded-xl border px-3 py-2.5 text-left transition-colors ${active ? 'border-accent bg-accent/10' : 'border-line hover:border-secondary'}`;

  return (
    <div className="fixed bottom-3 left-3 z-50 sm:bottom-5 sm:left-5">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Remix this site"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97, filter: 'blur(6px)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'bottom left' }}
            className="mb-3 w-[min(330px,calc(100vw-1.5rem))] rounded-[24px] border border-line bg-surface/90 p-5 text-primary shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mono-label">Remix</p>
                <p className="mt-1.5 text-[17px] font-medium leading-snug tracking-[-0.03em]">
                  Design my portfolio <span className="accent-serif text-accent text-[1.1em]">for me.</span>
                </p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-card">
                <FiX size={16} aria-hidden="true" />
              </button>
            </div>

            <fieldset className="mt-5">
              <legend className="mono-label">Accent</legend>
              <div className="mt-2.5 flex gap-2.5">
                {ACCENTS.map((accent) => (
                  <button
                    key={accent.id}
                    type="button"
                    onClick={() => set({ accent: accent.id })}
                    aria-pressed={remix.accent === accent.id}
                    aria-label={accent.name}
                    data-cursor={accent.name}
                    className={`h-9 w-9 rounded-full transition-transform hover:scale-110 ${
                      remix.accent === accent.id ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface' : ''
                    }`}
                    style={{ background: accent.dark }}
                  />
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className="mono-label">Type</legend>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {TYPES.map((type) => (
                  <button key={type.id} type="button" onClick={() => set({ type: type.id })} aria-pressed={remix.type === type.id} className={chip(remix.type === type.id)}>
                    <span className={`block text-[22px] leading-none ${type.className} ${type.id === 'editorial' ? 'italic' : 'font-medium'}`}>{type.sample}</span>
                    <span className="mt-1.5 block text-[12px] text-secondary">{type.name}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-5 flex items-center justify-between gap-4">
              <label className="inline-flex cursor-pointer items-center gap-3 text-[14px]">
                <span
                  className={`relative h-6 w-10 rounded-full transition-colors ${remix.grain ? 'bg-accent' : 'bg-line'}`}
                  aria-hidden="true"
                >
                  <span className={`absolute top-1 h-4 w-4 rounded-full bg-background transition-[left] ${remix.grain ? 'left-5' : 'left-1'}`} />
                </span>
                <input type="checkbox" className="sr-only" checked={remix.grain} onChange={(event) => set({ grain: event.target.checked })} />
                Film grain
              </label>
              <button
                type="button"
                onClick={() => setRemix(DEFAULTS)}
                disabled={!changed}
                className="font-mono text-[11px] uppercase tracking-[0.04em] text-secondary hover:text-primary disabled:opacity-40"
              >
                Reset
              </button>
            </div>

            <p className="mt-4 border-t border-line pt-3.5 text-[12.5px] text-secondary">
              {changed ? 'Your version. Saved for your next visit.' : 'Every pick restyles the whole site, live.'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        data-cursor="Make it yours"
        className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-line bg-surface/80 pl-2 pr-4 text-[14px] font-medium text-primary shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-colors hover:border-accent"
      >
        <span
          aria-hidden="true"
          className="h-7 w-7 rounded-full motion-safe:animate-[spin_6s_linear_infinite]"
          style={{ background: 'conic-gradient(from 0deg, #c6f432, #6e9bff, #b796ff, #ff86c8, #ff6b3d, #c6f432)' }}
        />
        Remix
      </button>
    </div>
  );
};

export default RemixPanel;
