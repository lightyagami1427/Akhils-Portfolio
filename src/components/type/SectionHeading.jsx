import React from 'react';
import TypeIn from './TypeIn';

/*
  Every section heading: a small eyebrow, then a medium-weight heading that
  types itself in, ending on one italic serif word.
  <SectionHeading eyebrow="Selected work" title="Work that" accent="moved numbers." />
*/
const SectionHeading = ({ eyebrow, title, accent, align = 'left', className = '', id }) => (
  <div className={`${align === 'center' ? 'text-center flex flex-col items-center' : ''} ${className}`}>
    {eyebrow && (
      <p className="eyebrow">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
    )}
    <h2 id={id} data-spec="Heading" className="heading mt-3 text-[clamp(2rem,3.6vw,3.25rem)] max-w-[28ch]">
      <TypeIn
        parts={[
          { text: accent ? `${title} ` : title },
          ...(accent ? [{ text: accent, className: 'accent-serif text-[1.08em]' }] : []),
        ]}
      />
    </h2>
  </div>
);

export default SectionHeading;
