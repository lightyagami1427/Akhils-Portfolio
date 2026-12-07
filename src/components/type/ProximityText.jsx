import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/*
  Letters that react to the cursor: the closer the pointer, the heavier and
  higher the letter sits, like type being nudged on a canvas. Screen readers get
  the plain text; the per-letter spans are decoration only.
*/
const RADIUS = 140; // px of influence around the pointer
const BASE_WEIGHT = 500;
const PEAK_WEIGHT = 680;
const LIFT = 5; // px

const ProximityText = ({ text, className = '' }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = ref.current;
    if (!root || reduceMotion || !window.matchMedia('(pointer: fine)').matches) return undefined;

    const letters = [...root.querySelectorAll('[data-letter]')];
    let pointer = null;
    let frame = 0;

    const paint = () => {
      frame = 0;
      // Measure everything first, then write, so the browser lays out once per frame
      const pulls = letters.map((letter) => {
        if (!pointer) return 0;
        const box = letter.getBoundingClientRect();
        const dx = pointer.x - (box.left + box.width / 2);
        const dy = pointer.y - (box.top + box.height / 2);
        const pull = Math.max(0, 1 - Math.hypot(dx, dy) / RADIUS);
        return pull * pull * (3 - 2 * pull); // smoothstep
      });
      letters.forEach((letter, index) => {
        const pull = pulls[index];
        letter.style.fontWeight = String(Math.round(BASE_WEIGHT + (PEAK_WEIGHT - BASE_WEIGHT) * pull));
        letter.style.transform = pull ? `translateY(${(-LIFT * pull).toFixed(2)}px)` : '';
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (event) => {
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', schedule);
    };
  }, [reduceMotion, text]);

  return (
    <span ref={ref} className={className} aria-label={text} role="text">
      {text.split(' ').map((word, wordIndex, words) => (
        <React.Fragment key={wordIndex}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {[...word].map((letter, index) => (
              <span
                key={index}
                data-letter
                className="inline-block will-change-transform transition-[font-weight,transform] duration-200 ease-out"
              >
                {letter}
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 && ' '}
        </React.Fragment>
      ))}
    </span>
  );
};

export default ProximityText;
