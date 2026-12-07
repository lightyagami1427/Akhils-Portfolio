import React, { useRef, useState } from 'react';
import shot1 from '../assets/hero1.webp';
import shot2 from '../assets/hero2.webp';
import shot3 from '../assets/hero3.webp';
import shot4 from '../assets/hero4.webp';
import shot5 from '../assets/hero5.webp';
import shot6 from '../assets/hero6.webp';
import shot7 from '../assets/hero7.webp';
import SectionHeading from '../components/type/SectionHeading';

// The tall collages that used to circle the old hero. Add or remove freely.
const shots = [shot1, shot2, shot3, shot4, shot5, shot6, shot7];

const MoreWorkSection = () => {
  // Click-and-drag to scroll the strip with a mouse (touch already scrolls natively)
  const strip = useRef(null);
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);

  const onPointerDown = (event) => {
    if (event.pointerType !== 'mouse') return;
    drag.current = { x: event.clientX, left: strip.current.scrollLeft, moved: false };
  };
  const onPointerMove = (event) => {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    if (!drag.current.moved && Math.abs(dx) < 4) return;
    if (!drag.current.moved) {
      drag.current.moved = true;
      setDragging(true);
      strip.current.setPointerCapture(event.pointerId);
    }
    strip.current.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <section data-layer="More work" data-annotate="strip: scroll-snap to center, shots rotated -90deg" className="bg-background text-primary pb-20 sm:pb-28 transition-colors duration-300">
      <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-3 mb-9">
        <SectionHeading eyebrow="Explorations" title="More from the" accent="canvas." />
        <p className="text-[14.5px] text-secondary pb-1">Drag or scroll sideways.</p>
      </div>

      <ul
        ref={strip}
        data-cursor="Drag"
        data-lenis-prevent
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`flex gap-4 overflow-x-auto no-scrollbar px-5 sm:px-10 pb-2 2xl:justify-center select-none ${
          dragging ? 'cursor-grabbing' : 'cursor-grab snap-x snap-mandatory'
        }`}
        tabIndex={0}
        aria-label="More design work"
      >
        {shots.map((shot, index) => (
          <li
            key={index}
            className="group relative snap-center shrink-0 w-[78vw] sm:w-[440px] aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface"
          >
            {/* The source files are stored sideways, so turn them upright */}
            <img
              src={shot}
              alt={`Design exploration ${index + 1}`}
              loading="lazy"
              draggable="false"
              className="transition-transform duration-700 ease-out group-hover:scale-[1.04] absolute left-1/2 top-1/2 w-[75%] h-[133.34%] max-w-none object-cover -translate-x-1/2 -translate-y-1/2 -rotate-90"
            />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MoreWorkSection;
