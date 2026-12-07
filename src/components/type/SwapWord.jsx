import React, { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/*
  A word you can click to swap, like swapping a component instance in a design
  file. The slot animates to each word's width, so the line glides instead of
  jumping. The first word is what search engines and screen readers read first.
*/
const SwapWord = ({ words, className = '' }) => {
  const [index, setIndex] = useState(0);
  const [widths, setWidths] = useState([]);
  const measure = useRef([]);
  const reduceMotion = useReducedMotion();
  const word = words[index];

  // Measure every option once fonts are ready, and again if the size changes
  useLayoutEffect(() => {
    const read = () => setWidths(measure.current.map((element) => element?.getBoundingClientRect().width ?? 0));
    read();
    document.fonts?.ready.then(read);
    const observer = new ResizeObserver(read);
    measure.current.forEach((element) => element && observer.observe(element));
    return () => observer.disconnect();
  }, [words]);

  return (
    <button
      type="button"
      onClick={() => setIndex((previous) => (previous + 1) % words.length)}
      data-cursor="Swap word"
      aria-label={`${word}. Swap the word`}
      style={widths[index] ? { width: widths[index] } : undefined}
      className={`relative inline-block align-baseline cursor-pointer whitespace-nowrap rounded-md outline-offset-4 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
    >
      {/* Invisible copies, only for measuring */}
      <span aria-hidden="true" className="invisible absolute left-0 top-0">
        {words.map((option, optionIndex) => (
          <span
            key={option}
            ref={(element) => {
              measure.current[optionIndex] = element;
            }}
            className="absolute left-0 top-0 pr-[0.06em]"
          >
            {option}
          </span>
        ))}
      </span>

      {/* Holds the line height and baseline */}
      <span aria-hidden="true" className="invisible pr-[0.06em]">
        {word}
      </span>

      <AnimatePresence initial={false}>
        <motion.span
          key={word}
          aria-hidden="true"
          initial={reduceMotion ? { opacity: 0 } : { y: '0.45em', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={reduceMotion ? { opacity: 0 } : { y: '-0.45em', opacity: 0, filter: 'blur(6px)' }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className="absolute left-0 top-0 pr-[0.06em]"
        >
          {word}
        </motion.span>
      </AnimatePresence>

      {/* Dashed underline hints that it's clickable */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[0.02em] border-b border-dashed border-accent/50"
      />
    </button>
  );
};

export default SwapWord;
