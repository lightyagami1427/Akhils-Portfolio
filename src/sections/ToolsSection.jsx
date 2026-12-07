import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import Matter from 'matter-js';
import { tools } from '../data/portfolio';
import SectionHeading from '../components/type/SectionHeading';
import GlassesNote from '../components/GlassesNote';

/*
  The toolkit as a physics pile. Icons drop in when the box scrolls into view;
  grab and throw them with a mouse, or tap one on a phone to flick it.
  "Shake" stirs the pile. Reduced motion gets a calm, static grid.
*/
const { Engine, Bodies, Body, Composite, Mouse, MouseConstraint, Events } = Matter;

const ToolsSection = () => {
  const reduceMotion = useReducedMotion();
  const box = useRef(null);
  const nodes = useRef([]);
  const shake = useRef(() => {});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const element = box.current;
    let engine = null;
    let frame = 0;
    let started = false;
    let visible = false;
    let bodies = [];
    const fine = window.matchMedia('(pointer: fine)').matches;

    const start = () => {
      started = true;
      setReady(true);
      const width = element.clientWidth;
      const height = element.clientHeight;
      const radius = width < 640 ? 30 : 40;
      engine = Engine.create({ gravity: { y: 1.1 } });

      const wall = 200;
      Composite.add(engine.world, [
        Bodies.rectangle(width / 2, height + wall / 2, width * 3, wall, { isStatic: true }),
        Bodies.rectangle(-wall / 2, height / 2, wall, height * 4, { isStatic: true }),
        Bodies.rectangle(width + wall / 2, height / 2, wall, height * 4, { isStatic: true }),
      ]);

      bodies = tools.map((_, index) =>
        Bodies.circle(radius + Math.random() * (width - radius * 2), -radius - index * 70, radius, {
          restitution: 0.55,
          friction: 0.08,
          frictionAir: 0.012,
          density: 0.002,
        })
      );
      Composite.add(engine.world, bodies);

      if (fine) {
        const mouse = Mouse.create(element);
        // Let the page keep scrolling with the wheel
        element.removeEventListener('wheel', mouse.mousewheel);
        element.removeEventListener('DOMMouseScroll', mouse.mousewheel);
        const grab = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.18, damping: 0.08, render: { visible: false } } });
        Composite.add(engine.world, grab);
        Events.on(grab, 'startdrag', () => element.classList.add('cursor-grabbing'));
        Events.on(grab, 'enddrag', () => element.classList.remove('cursor-grabbing'));
      }

      shake.current = () =>
        bodies.forEach((body) =>
          Body.setVelocity(body, { x: (Math.random() - 0.5) * 22, y: -10 - Math.random() * 14 })
        );

      loop();
    };

    const loop = () => {
      if (!visible) return;
      Engine.update(engine, 1000 / 60);
      bodies.forEach((body, index) => {
        const node = nodes.current[index];
        if (node) node.style.transform = `translate3d(${body.position.x}px, ${body.position.y}px, 0) translate(-50%, -50%) rotate(${body.angle}rad)`;
      });
      frame = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !started) start();
        else if (visible) {
          cancelAnimationFrame(frame);
          loop();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(element);

    // Phones: tap an icon to flick it
    const onTap = (event) => {
      if (fine || !engine) return;
      const rect = element.getBoundingClientRect();
      const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      bodies.forEach((body) => {
        const dx = body.position.x - point.x;
        const dy = body.position.y - point.y;
        if (Math.hypot(dx, dy) < 60) Body.setVelocity(body, { x: dx * 0.4 + (Math.random() - 0.5) * 8, y: -16 });
      });
    };
    element.addEventListener('pointerdown', onTap);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.removeEventListener('pointerdown', onTap);
      if (engine) {
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      }
    };
  }, [reduceMotion]);

  return (
    <section data-layer="Toolkit" data-annotate="toolkit: matter.js, 14 bodies, restitution 0.55" className="bg-background text-primary py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <SectionHeading eyebrow="Toolkit" title="Tools that see my face" accent="daily." />
          <div className="flex items-center gap-4">
            <p className="mono-label hidden sm:block">Grab one. Throw it.</p>
            {!reduceMotion && (
              <button
                type="button"
                onClick={() => shake.current()}
                data-cursor="Stir the pile"
                className="h-10 rounded-full border border-line px-5 text-[14px] font-medium hover:bg-card transition-colors"
              >
                Shake
              </button>
            )}
          </div>
        </div>

        {reduceMotion ? (
          <ul className="mt-10 grid grid-cols-4 sm:grid-cols-7 gap-4 rounded-[28px] border border-line bg-surface p-6">
            {tools.map((tool) => (
              <li key={tool.name} className="flex flex-col items-center gap-2">
                <img src={tool.iconImg} alt="" className="h-14 w-14 rounded-[22%] object-contain" />
                <span className="text-[12.5px] text-secondary">{tool.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div
            ref={box}
            data-cursor="Grab & throw"
            className="relative mt-10 h-[360px] sm:h-[400px] cursor-grab touch-pan-y select-none overflow-hidden rounded-[28px] border border-line bg-surface [background-image:radial-gradient(color-mix(in_srgb,var(--color-primary)_10%,transparent)_1px,transparent_1px)] [background-size:22px_22px]"
          >
            <ul aria-label="Tools I use">
              {tools.map((tool, index) => (
                <li
                  key={tool.name}
                  ref={(node) => {
                    nodes.current[index] = node;
                  }}
                  className={`absolute left-0 top-0 h-[60px] w-[60px] sm:h-[80px] sm:w-[80px] will-change-transform ${ready ? '' : 'opacity-0'}`}
                  style={{ transform: 'translate3d(-200px,-200px,0)' }}
                >
                  <img src={tool.iconImg} alt={tool.name} draggable="false" className="pointer-events-none h-full w-full rounded-[24%] object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.3)]" />
                </li>
              ))}
            </ul>
            <p className="mono-label pointer-events-none absolute left-6 top-5">{tools.length} tools · gravity 1.1</p>
          </div>
        )}
        <GlassesNote arrow="up" className="mt-4">the physics engine is real. so is my figma addiction.</GlassesNote>
      </div>
    </section>
  );
};

export default ToolsSection;
