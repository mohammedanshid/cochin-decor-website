import React from 'react';
import { motion } from 'framer-motion';

const ROW_ONE_SPACES = [
  {
    number: '01',
    label: 'Homes',
    tag: 'RESIDENTIAL',
    description: 'Tailored layered sheer and blackout curtains crafted to bring warmth and daylight comfort to everyday living.',
    image: '/images/spaces/homes.jpg',
  },
  {
    number: '02',
    label: 'Villas',
    tag: 'ARCHITECTURAL',
    description: 'Floor-to-ceiling wave drapes and custom shading engineered for expansive openings and tropical courtyard architecture.',
    image: '/images/spaces/villas.jpg',
  },
  {
    number: '03',
    label: 'Offices',
    tag: 'WORKSPACE',
    description: 'Clean glare-reducing roller and motorized blinds built for productive boardrooms and modern executive suites.',
    image: '/images/spaces/offices.jpg',
  },
  {
    number: '04',
    label: 'Commercial Spaces',
    tag: 'COMMERCIAL',
    description: 'Durable architectural window systems designed for lobbies, hospitality lounges, clinics, and institutional interiors.',
    image: '/images/spaces/commercial-spaces.jpg',
  },
];

const ROW_TWO_SPACES = [
  {
    number: '05',
    label: 'Hotels',
    tag: 'HOSPITALITY',
    description: 'Acoustic blackout drapery paired with soft flowing voiles for restful guest rooms and upscale suites.',
    image: '/images/spaces/hotels.jpg',
  },
  {
    number: '06',
    label: 'Apartments',
    tag: 'URBAN LIVING',
    description: 'Space-saving blinds and sleek M Track curtains tailored for high-rise balcony panes and urban apartments.',
    image: '/images/spaces/apartments.jpg',
  },
  {
    number: '07',
    label: 'Showrooms',
    tag: 'RETAIL GALLERY',
    description: 'Refined architectural blinds and motorized track curtains that frame storefront glass with crisp precision.',
    image: '/images/spaces/showrooms.jpg',
  },
];

function SpaceMarqueeCard({ space, imageSide = 'left', onSelectSpace }) {
  const isRightImage = imageSide === 'right';

  const imageFrame = (
    <div
      className={`shrink-0 w-[124px] sm:w-[170px] aspect-[4/3] bg-white p-1.5 rounded-xl sm:rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.35)] -my-2 sm:-my-3 transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
        isRightImage ? '-mr-5 sm:-mr-7 order-3' : '-ml-5 sm:-ml-7 order-1'
      }`}
    >
      <div className="w-full h-full overflow-hidden rounded-lg sm:rounded-xl bg-[#EAEAEA]">
        <img
          src={space.image}
          alt={`${space.label} custom curtains and blinds`}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
      </div>
    </div>
  );

  const dashedDivider = (
    <div
      className={`order-2 self-stretch my-1 border-dashed border-white/25 mx-3 sm:mx-4 shrink-0 ${
        isRightImage ? 'border-r' : 'border-l'
      }`}
    />
  );

  const contentBlock = (
    <div className={`flex-1 min-w-0 py-0.5 ${isRightImage ? 'order-1 pr-1' : 'order-3 pl-1'}`}>
      <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#C5A880] text-[#111111] text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase mb-1.5">
        {space.number} · {space.tag}
      </span>
      <h3 className="font-serif text-base sm:text-xl text-white font-medium tracking-tight leading-tight group-hover:text-[#F5EFE6] transition-colors truncate">
        {space.label}
      </h3>
      <p className="text-[11px] sm:text-xs text-[#C4BCB5] font-light leading-snug sm:leading-relaxed mt-1 line-clamp-2">
        {space.description}
      </p>
    </div>
  );

  return (
    <div className={`shrink-0 ${isRightImage ? 'mr-8 sm:mr-12' : 'ml-5 mr-4 sm:ml-7 sm:mr-6'}`}>
      <div
        onClick={() => onSelectSpace && onSelectSpace(space.label)}
        className={`group relative flex items-center w-[290px] sm:w-[400px] bg-[#111111] rounded-2xl p-3 sm:p-4 shadow-md hover:shadow-xl border border-[#24201D] hover:border-[#C5A880]/60 transition-all duration-300 cursor-pointer ${
          isRightImage ? 'mr-5 sm:mr-7' : ''
        }`}
      >
        {imageFrame}
        {dashedDivider}
        {contentBlock}
      </div>
    </div>
  );
}

export default function IdealFor({ onSelectSpace }) {
  // Duplicate items twice per half so -50% CSS marquee wraps seamlessly across ultra-wide viewports
  const rowOneHalf = [...ROW_ONE_SPACES, ...ROW_ONE_SPACES];
  const rowOneTrack = [...rowOneHalf, ...rowOneHalf];

  const rowTwoHalf = [...ROW_TWO_SPACES, ...ROW_TWO_SPACES];
  const rowTwoTrack = [...rowTwoHalf, ...rowTwoHalf];

  return (
    <section id="ideal-for" className="py-12 sm:py-16 bg-[#F8F8F6] border-b border-[#EAEAEA] overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#C5A880] font-semibold mb-2"
        >
          <span className="w-5 h-[1px] bg-[#C5A880]" />
          <span>SPACES WE SERVE</span>
          <span className="w-5 h-[1px] bg-[#C5A880]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#111111] font-normal tracking-tight"
        >
          Ideal for <span className="italic">Every Space.</span>
        </motion.h2>
      </div>

      {/* Dual Opposing Slow Horizontal Marquees */}
      <div className="relative w-full space-y-5 sm:space-y-7">
        {/* Soft Left & Right Edge Fades */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-[#F8F8F6] to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-[#F8F8F6] to-transparent z-20" />

        {/* Row 1: Moving Slowly to the Left */}
        <div className="overflow-hidden py-3 sm:py-4">
          <div className="animate-marquee-slow">
            {rowOneTrack.map((space, idx) => (
              <SpaceMarqueeCard
                key={`r1-${space.label}-${idx}`}
                space={space}
                imageSide="left"
                onSelectSpace={onSelectSpace}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Moving Slowly to the Right */}
        <div className="overflow-hidden py-3 sm:py-4">
          <div className="animate-marquee-slow-reverse">
            {rowTwoTrack.map((space, idx) => (
              <SpaceMarqueeCard
                key={`r2-${space.label}-${idx}`}
                space={space}
                imageSide="right"
                onSelectSpace={onSelectSpace}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
