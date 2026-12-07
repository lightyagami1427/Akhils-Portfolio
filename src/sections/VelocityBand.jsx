import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

/*
  Kinetic type. Two rows drift in opposite directions; scrolling throws them
  faster, flips them with the scroll direction and leans the letters into the
  motion. Hover an outlined word to fill it.
*/
const wrap = (min, max, value) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

const Row = ({ words, baseVelocity, outlined, skew, factor }) => {
  const reduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const direction = useRef(1);
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    const boost = factor.get();
    if (boost < 0) direction.current = -1;
    else if (boost > 0) direction.current = 1;
    let move = direction.current * baseVelocity * (delta / 1000);
    move += direction.current * move * Math.abs(boost);
    baseX.set(baseX.get() + move);
  });

  // Two identical halves, so wrapping at -50% is seamless
  const half = (copy) =>
    [0, 1].flatMap((repeat) =>
      words.map((word, index) => (
        <span key={`${copy}-${repeat}-${index}`} className="flex shrink-0 items-center">
          <span className={word.serif ? 'accent-serif px-[0.12em] text-accent' : outlined ? 'outline-type' : ''}>{word.text}</span>
          <span aria-hidden="true" className="mx-[0.35em] inline-block h-[0.14em] w-[0.14em] rotate-45 bg-accent" />
        </span>
      ))
    );

  return (
    <motion.div style={{ x, skewX: reduceMotion ? 0 : skew }} className="flex w-max whitespace-nowrap will-change-transform">
      {half(0)}
      {half(1)}
    </motion.div>
  );
};

const ROW_ONE = [
  { text: 'Research' },
  { text: 'that', serif: true },
  { text: 'Ships' },
  { text: 'Systems' },
  { text: 'that', serif: true },
  { text: 'Scale' },
];
const ROW_TWO = [
  { text: 'Wireframes' },
  { text: 'Prototypes' },
  { text: 'pixels', serif: true },
  { text: 'Launches' },
  { text: 'numbers', serif: true },
];

const VelocityBand = () => {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-2500, 0, 2500], [-5, 0, 5], { clamp: false });
  const skew = useTransform(smooth, [-2500, 2500], [10, -10]);

  return (
    <section data-layer="Kinetic type"
      aria-label="Research that ships, systems that scale"
      data-annotate="kinetic type: scroll velocity drives speed, direction and skew"
      data-cursor="Scroll faster"
      className="overflow-hidden border-y border-line bg-background py-10 text-primary sm:py-14"
    >
      <div aria-hidden="true" className="flex flex-col gap-1 text-[clamp(3rem,9vw,8.5rem)] font-medium leading-[1.02] tracking-[-0.05em] remix-type">
        <Row words={ROW_ONE} baseVelocity={-2.2} skew={skew} factor={factor} />
        <Row words={ROW_TWO} baseVelocity={2.2} outlined skew={skew} factor={factor} />
      </div>
    </section>
  );
};

export default VelocityBand;
