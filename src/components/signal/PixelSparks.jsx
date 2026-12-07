import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiX } from 'react-icons/fi';

/*
  Two small delights on one canvas:
  1. Click any empty spot and a handful of accent pixels pop out of it.
  2. Type "hire" anywhere (outside a text field) and it rains pixels and the
     site says the obvious thing. Other parts can fire bursts with
     window.dispatchEvent(new CustomEvent('pixels', { detail: { x, y, count } })).
*/
const EMAIL = 'mailto:akhilnishtala14@gmail.com';
const SECRET = 'hire';

const PixelSparks = () => {
  const canvas = useRef(null);
  const reduceMotion = useReducedMotion();
  const [secret, setSecret] = useState(false);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const element = canvas.current;
    const context = element.getContext('2d');
    let pixels = [];
    let frame = 0;
    let running = false;
    let dpr = 1;

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      element.width = window.innerWidth * dpr;
      element.height = window.innerHeight * dpr;
    };
    size();

    const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#c6f432';
    const ink = () => getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim() || '#fff';

    const tick = () => {
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      pixels = pixels.filter((p) => p.life > 0);
      for (const p of pixels) {
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        p.spin += p.vr;
        context.globalAlpha = Math.max(0, Math.min(1, p.life));
        context.fillStyle = p.color;
        context.save();
        context.translate(p.x, p.y);
        context.rotate(p.spin);
        context.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        context.restore();
      }
      context.globalAlpha = 1;
      if (pixels.length) frame = requestAnimationFrame(tick);
      else running = false;
    };
    const wake = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const burst = (x, y, count = 14, spread = 1) => {
      const colors = [accent(), accent(), ink()];
      for (let index = 0; index < count; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (2 + Math.random() * 5) * spread;
        pixels.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.5,
          gravity: 0.22,
          size: 3 + Math.random() * 5,
          life: 1,
          decay: 0.018 + Math.random() * 0.018,
          spin: Math.random() * 3,
          vr: (Math.random() - 0.5) * 0.3,
          color: colors[index % colors.length],
        });
      }
      wake();
    };

    const rain = () => {
      const colors = [accent(), accent(), ink()];
      for (let index = 0; index < 220; index += 1) {
        pixels.push({
          x: Math.random() * window.innerWidth,
          y: -20 - Math.random() * window.innerHeight * 0.8,
          vx: (Math.random() - 0.5) * 2,
          vy: 2 + Math.random() * 4,
          gravity: 0.08,
          size: 4 + Math.random() * 7,
          life: 1.6,
          decay: 0.006 + Math.random() * 0.004,
          spin: Math.random() * 3,
          vr: (Math.random() - 0.5) * 0.2,
          color: colors[index % colors.length],
        });
      }
      wake();
    };

    // Clicks on empty space only, never on things that already do something
    const onPointerDown = (event) => {
      if (event.button !== 0) return;
      if (event.target.closest('a, button, input, textarea, select, label, canvas, img, [role="slider"], [data-cursor], [data-no-sparks]')) return;
      burst(event.clientX, event.clientY);
    };

    let typed = '';
    const onKeyDown = (event) => {
      if (event.target.closest?.('input, textarea, select, [contenteditable="true"]') || event.metaKey || event.ctrlKey) return;
      if (event.key.length !== 1) return;
      typed = (typed + event.key.toLowerCase()).slice(-SECRET.length);
      if (typed === SECRET) {
        typed = '';
        window.dispatchEvent(new Event('secret:hire'));
      }
    };
    const onSecret = () => {
      setSecret(true);
      rain();
    };
    const onPixels = (event) => burst(event.detail.x, event.detail.y, event.detail.count ?? 24, event.detail.spread ?? 1.4);

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('secret:hire', onSecret);
    window.addEventListener('pixels', onPixels);
    window.addEventListener('resize', size);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('secret:hire', onSecret);
      window.removeEventListener('pixels', onPixels);
      window.removeEventListener('resize', size);
    };
  }, [reduceMotion]);

  // Reduced motion still gets the secret, just without the rain
  useEffect(() => {
    if (!reduceMotion) return undefined;
    const onSecret = () => setSecret(true);
    window.addEventListener('secret:hire', onSecret);
    return () => window.removeEventListener('secret:hire', onSecret);
  }, [reduceMotion]);

  useEffect(() => {
    if (!secret) return undefined;
    const onKey = (event) => event.key === 'Escape' && setSecret(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [secret]);

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[85] h-full w-full" />
      <AnimatePresence>
        {secret && (
          <motion.div
            role="dialog"
            aria-label="You found the secret"
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="fixed left-1/2 top-1/2 z-[86] w-[min(440px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[28px] border border-line bg-surface p-7 text-primary shadow-[0_40px_120px_rgba(0,0,0,0.5)]"
          >
            <button type="button" onClick={() => setSecret(false)} aria-label="Close" className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full hover:bg-card">
              <FiX size={16} aria-hidden="true" />
            </button>
            <p className="mono-label">Secret unlocked · 1 of 1</p>
            <p className="mt-4 text-[32px] font-medium leading-[1.05] tracking-[-0.04em] remix-type">
              You said the <span className="accent-serif text-accent">magic</span> word.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-secondary">
              Most people scroll. You typed. That’s exactly the kind of curiosity I design for. Shall we make something?
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={EMAIL} className="inline-flex h-11 items-center gap-1.5 rounded-full bg-accent px-5 text-[15px] font-medium text-accent-ink">
                Let’s talk <FiArrowUpRight size={16} aria-hidden="true" />
              </a>
              <button type="button" onClick={() => setSecret(false)} className="h-11 rounded-full border border-line px-5 text-[15px] font-medium hover:bg-card">
                Keep exploring
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PixelSparks;
