import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/*
  The site cursor: a small dot that inverts whatever it passes over, and grows
  into a lime label over anything with data-cursor="...", e.g. "Open case".
  The system cursor stays visible, so nothing gets harder to use.
  Mouse and trackpad only; off for reduced motion.
*/
const CursorLabel = () => {
  const dot = useRef(null);
  const tag = useRef(null);
  const reduceMotion = useReducedMotion();
  const [enabled] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!enabled || reduceMotion) return undefined;
    const target = { x: -100, y: -100 };
    const lead = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let frame = 0;

    const tick = () => {
      lead.x += (target.x - lead.x) * 0.5;
      lead.y += (target.y - lead.y) * 0.5;
      trail.x += (target.x - trail.x) * 0.16;
      trail.y += (target.y - trail.y) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${lead.x}px, ${lead.y}px, 0)`;
      if (tag.current) tag.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      setVisible(true);
      const host = event.target.closest?.('[data-cursor]');
      setLabel(host ? host.getAttribute('data-cursor') : '');
    };
    const onLeave = () => setVisible(false);
    // When the page changes under a still pointer (the loader lifting), re-read the label
    const refresh = () => {
      const host = document.elementFromPoint(target.x, target.y)?.closest?.('[data-cursor]');
      setLabel(host ? host.getAttribute('data-cursor') : '');
    };
    window.addEventListener('loader:done', refresh);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('loader:done', refresh);
    };
  }, [enabled, reduceMotion]);

  if (!enabled || reduceMotion) return null;

  return (
    <>
      {/* Inverting dot */}
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90] mix-blend-difference">
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-[width,height,opacity] duration-300 ease-out ${
            visible && !label ? 'opacity-100' : 'opacity-0'
          } ${pressed ? 'h-5 w-5' : 'h-2.5 w-2.5'}`}
        />
      </div>

      {/* Label, trailing a little behind */}
      <div ref={tag} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90]">
        <div
          className={`origin-top-left translate-x-3 translate-y-3 rounded-full bg-accent px-3.5 py-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.04em] text-accent-ink whitespace-nowrap transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            visible && label ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`}
        >
          {label || ' '}
        </div>
      </div>
    </>
  );
};

export default CursorLabel;
