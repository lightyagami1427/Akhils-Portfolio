import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/*
  Wraps a button or link so it leans towards the pointer and springs back when
  the pointer leaves. strength: how far it follows (0 to 1).
*/
const Magnetic = ({ children, strength = 0.35, className = '' }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const box = ref.current.getBoundingClientRect();
    x.set((event.clientX - (box.left + box.width / 2)) * strength);
    y.set((event.clientY - (box.top + box.height / 2)) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} style={{ x, y }} className={className.split(' ').includes('hidden') ? className : `inline-block ${className}`}>
      {children}
    </motion.span>
  );
};

export default Magnetic;
