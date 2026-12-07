import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/*
  A word drawn in thousands of particles. They drift away from the pointer and
  spring back home; a click (or tap) blows them apart. When the text changes
  (a visitor types their own name, or the type style is remixed) the same
  particles fly over and re-form the new word.

  Decorative: the real text lives in the page for screen readers and search.
*/
const REPEL_RADIUS = 110;
const SPRING = 0.055;
const FRICTION = 0.82;

const readVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

// The particle font follows the Remix panel's type style
const fontFor = (size) => {
  const root = document.documentElement.classList;
  if (root.contains('type-editorial')) return `400 ${size}px "Instrument Serif", Georgia, serif`;
  if (root.contains('type-mono')) return `500 ${size}px "Geist Mono Variable", ui-monospace, monospace`;
  return `500 ${size}px "Geist Variable", Geist, system-ui, sans-serif`;
};
const trackingFor = () => {
  const root = document.documentElement.classList;
  if (root.contains('type-editorial')) return -0.01;
  if (root.contains('type-mono')) return -0.06;
  return -0.04;
};

const ParticleName = ({ text, sizeText = text, className = '', onCount }) => {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const textRef = useRef(text);
  const sizeTextRef = useRef(sizeText);
  const onCountRef = useRef(onCount);
  const api = useRef(null);

  useEffect(() => {
    onCountRef.current = onCount;
  }, [onCount]);

  // New text: morph the existing particles into it
  useEffect(() => {
    textRef.current = text;
    sizeTextRef.current = sizeText;
    api.current?.morph();
  }, [text, sizeText]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    let particles = [];
    let frame = 0;
    let running = false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, active: false };
    let colors = { ink: '#fff', accent: '#c6f432' };
    let fontKey = '';

    const readColors = () => {
      colors = { ink: readVar('--color-primary') || '#fff', accent: readVar('--color-accent') || '#c6f432' };
    };

    // Sample the text into home positions and hand them to the particles
    const build = (kick = false) => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      if (!width) return;
      const tracking = trackingFor();

      // The name sets the size; other words fit the same box (never bigger)
      const probe = document.createElement('canvas').getContext('2d');
      probe.font = fontFor(100);
      if ('letterSpacing' in probe) probe.letterSpacing = `${tracking * 100}px`;
      const fit = (value) => (width * 0.995 * 100) / Math.max(probe.measureText(value).width, 1);
      const baseSize = Math.min(fit(sizeTextRef.current), 280);
      const fontSize = Math.min(fit(textRef.current), baseSize);
      height = Math.round(baseSize * 1.08);
      canvas.style.height = `${height}px`;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      readColors();

      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const offContext = off.getContext('2d');
      offContext.fillStyle = '#000';
      offContext.font = fontFor(fontSize);
      offContext.textBaseline = 'middle';
      if ('letterSpacing' in offContext) offContext.letterSpacing = `${tracking * fontSize}px`;
      offContext.fillText(textRef.current, 0, height / 2 + fontSize * 0.04);

      const pixels = offContext.getImageData(0, 0, width, height).data;
      const gap = width < 700 ? 3 : 4;
      const homes = [];
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          if (pixels[(y * width + x) * 4 + 3] > 140) homes.push([x, y]);
        }
      }
      if (!homes.length) return;

      // Reuse every particle we already have; new ones burst out of old ones
      const count = Math.max(homes.length, particles.length);
      const next = [];
      for (let index = 0; index < count; index += 1) {
        const [hx, hy] = homes[index % homes.length];
        const old = particles[index] ?? particles[Math.floor(Math.random() * particles.length)];
        next.push({
          hx,
          hy,
          x: old ? old.x : hx + (Math.random() - 0.5) * width * 0.6,
          y: old ? old.y : hy + (Math.random() - 0.5) * height * 2,
          vx: kick ? (Math.random() - 0.5) * 14 : 0,
          vy: kick ? (Math.random() - 0.5) * 14 : 0,
          size: gap * 0.72,
          heat: kick ? 0.8 : 0,
        });
      }
      particles = next;
      onCountRef.current?.(homes.length);
      if (reduceMotion) particles.forEach((p) => Object.assign(p, { x: p.hx, y: p.hy }));
      draw();
    };

    const draw = () => {
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      for (const p of particles) {
        context.fillStyle = p.heat > 0.15 ? colors.accent : colors.ink;
        context.globalAlpha = 0.88 + Math.min(p.heat, 1) * 0.12;
        context.fillRect(p.x, p.y, p.size, p.size);
      }
      context.globalAlpha = 1;
    };

    const step = () => {
      let moving = false;
      for (const p of particles) {
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < REPEL_RADIUS && distance > 0.01) {
            const force = (1 - distance / REPEL_RADIUS) * 4.2;
            p.vx += (dx / distance) * force;
            p.vy += (dy / distance) * force;
            p.heat = 1;
          }
        }
        p.vx = (p.vx + (p.hx - p.x) * SPRING) * FRICTION;
        p.vy = (p.vy + (p.hy - p.y) * SPRING) * FRICTION;
        p.x += p.vx;
        p.y += p.vy;
        p.heat *= 0.96;
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.02 || Math.abs(p.hx - p.x) + Math.abs(p.hy - p.y) > 0.3 || p.heat > 0.15) moving = true;
      }
      draw();
      // Sleep when everything is home and the pointer is away
      if (moving || pointer.active) frame = requestAnimationFrame(step);
      else running = false;
    };

    const wake = () => {
      if (reduceMotion || running) return;
      running = true;
      frame = requestAnimationFrame(step);
    };

    // Load the font first, so the shape is sampled from real glyphs
    const rebuild = (kick) => {
      const font = fontFor(100);
      fontKey = font;
      document.fonts.load(font, textRef.current).then(() => {
        if (fontKey !== font) return;
        build(kick);
        wake();
      });
    };
    api.current = { morph: () => rebuild(true) };

    const localPoint = (event) => {
      const box = canvas.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top, inside: event.clientY > box.top - 60 && event.clientY < box.bottom + 60 };
    };

    const onMove = (event) => {
      const point = localPoint(event);
      pointer.x = point.x;
      pointer.y = point.y;
      pointer.active = point.inside;
      if (point.inside) wake();
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onClick = (event) => {
      if (reduceMotion) return;
      const point = localPoint(event);
      for (const p of particles) {
        const dx = p.x - point.x;
        const dy = p.y - point.y;
        const distance = Math.max(Math.hypot(dx, dy), 1);
        const force = 26 * Math.max(0.15, 1 - distance / (width * 0.6));
        p.vx += (dx / distance) * force * (0.6 + Math.random() * 0.8);
        p.vy += (dy / distance) * force * (0.6 + Math.random() * 0.8);
        p.heat = 1;
      }
      wake();
    };

    // Rebuild on resize; recolour (or re-letter) when the theme or remix changes
    let lastWidth = 0;
    const resize = new ResizeObserver(() => {
      if (canvas.clientWidth === lastWidth) return;
      lastWidth = canvas.clientWidth;
      build();
    });
    resize.observe(canvas);
    const theme = new MutationObserver(() => {
      readColors();
      if (fontFor(100) !== fontKey) rebuild(true);
      else draw();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });

    // Play the assembly on load, or once the loading screen lifts
    const assemble = () => document.fonts.ready.then(() => rebuild(false));
    if (document.documentElement.dataset.loading) window.addEventListener('loader:done', assemble, { once: true });
    else assemble();

    window.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onClick);
    return () => {
      api.current = null;
      window.removeEventListener('loader:done', assemble);
      fontKey = 'gone';
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      window.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onClick);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} aria-hidden="true" data-cursor="Click to scatter" className={`block w-full touch-pan-y ${className}`} />;
};

export default ParticleName;
