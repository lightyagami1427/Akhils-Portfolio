import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const STATEMENT =
  'I take products that are hard to explain and make them easy to use. Fewer screens, clearer choices, and numbers that actually move after launch.';

// Words set in the italic serif, for rhythm
const SERIF_WORDS = new Set(['easy', 'clearer', 'move']);

// Each word goes from faint to full ink as the section scrolls past
const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const serif = SERIF_WORDS.has(children.replace(/[.,]/g, ''));
  return <motion.span style={{ opacity }} className={serif ? 'accent-serif text-[1.1em]' : undefined}>{children} </motion.span>;
};

const StatementSection = () => {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });
  const words = STATEMENT.split(' ');

  return (
    <section data-layer="Statement" data-annotate="statement: each word fades 0.18 to 1 as you scroll" className="bg-background text-primary py-28 sm:py-40 transition-colors duration-300">
      <div className="shell">
        <p ref={ref} data-spec="Statement" className="heading text-[clamp(1.85rem,3.8vw,3.4rem)] max-w-[24ch]" style={{ lineHeight: 1.14 }}>
          {reduceMotion
            ? STATEMENT
            : words.map((word, index) => (
                <Word key={index} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]}>
                  {word}
                </Word>
              ))}

          {/* His own cursor, parked where the sentence ends */}
          <span className="inline-flex items-start align-baseline ml-1 translate-y-2 font-sans" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 22 22" className="block shrink-0">
              <path d="M3 2.5 18.5 9l-6.6 2.3L9.5 18 3 2.5Z" fill="var(--color-accent)" stroke="var(--color-background)" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            <span className="mt-4 -ml-1 rounded-full rounded-tl-none bg-accent px-3 py-1.5 text-[13px] font-medium leading-none tracking-[-0.03em] text-accent-ink whitespace-nowrap">
              Akhil Nishtala
            </span>
          </span>
        </p>
      </div>
    </section>
  );
};

export default StatementSection;
