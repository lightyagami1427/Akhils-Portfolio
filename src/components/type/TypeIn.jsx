import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/*
  Text that types itself in when it scrolls into view, with a blinking caret,
  as if someone were editing the heading live. The full text is always in the
  page (unrevealed letters are only transparent), so layout never jumps and
  crawlers and screen readers get every word.

  parts: [{ text, className }] lets one word be styled differently (e.g. serif).
*/
const SPEED = 26; // ms per character

const TypeIn = ({ parts, delay = 0 }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const total = parts.reduce((sum, part) => sum + part.text.length, 0);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const [caret, setCaret] = useState(false);
  const shown = reduceMotion ? total : count;
  const done = shown >= total;

  useEffect(() => {
    if (reduceMotion) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          setCaret(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [reduceMotion]);

  useEffect(() => {
    if (!started || done) return undefined;
    const timer = setTimeout(() => setCount((value) => value + 1), count === 0 ? delay + SPEED : SPEED);
    return () => clearTimeout(timer);
  }, [started, done, count, delay]);

  // Keep the caret for a beat after typing, then let it go
  useEffect(() => {
    if (!done || !caret) return undefined;
    const timer = setTimeout(() => setCaret(false), 1300);
    return () => clearTimeout(timer);
  }, [done, caret]);

  // Where each part starts in the overall text
  const starts = parts.map((_, index) => parts.slice(0, index).reduce((sum, part) => sum + part.text.length, 0));

  return (
    <span ref={ref}>
      {parts.map((part, index) => {
        const start = starts[index];
        const end = start + part.text.length;
        const visible = Math.max(0, Math.min(part.text.length, shown - start));
        const caretHere = caret && shown >= start && (shown < end || index === parts.length - 1);
        return (
          <span key={index} className={part.className}>
            {part.text.slice(0, visible)}
            {caretHere && <span className="type-caret" aria-hidden="true" />}
            {visible < part.text.length && <span className="text-transparent">{part.text.slice(visible)}</span>}
          </span>
        );
      })}
    </span>
  );
};

export default TypeIn;
