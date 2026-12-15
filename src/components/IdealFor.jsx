import React from 'react';
import { motion } from 'framer-motion';

const IDEAL_SPACES = [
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

export default function IdealFor({ onSelectSpace }) {
  return (
    <section id="ideal-for" className="py-14 sm:py-20 bg-[#F8F8F6] border-b border-[#EAEAEA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#C5A880] font-semibold mb-2.5"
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

        {/* Alternating Overhanging Black Image Cards */}
        <div className="flex flex-col space-y-6 sm:space-y-9 py-2">
          {IDEAL_SPACES.map((space, index) => {
            const isEven = index % 2 === 1;

            const imageFrame = (
              <div
                className={`shrink-0 w-[132px] sm:w-[225px] md:w-[265px] aspect-[4/3] bg-white p-1.5 sm:p-2 rounded-xl sm:rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.35)] -my-2 sm:-my-3.5 transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                  isEven ? '-mr-7 sm:-mr-14 order-3' : '-ml-7 sm:-ml-14 order-1'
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
                className={`order-2 self-stretch my-1 border-dashed border-white/25 mx-3 sm:mx-6 shrink-0 ${
                  isEven ? 'border-r' : 'border-l'
                }`}
              />
            );

            const contentBlock = (
              <div
                className={`flex-1 min-w-0 py-1 ${
                  isEven ? 'order-1 pr-1' : 'order-3 pl-1'
                }`}
              >
                <span className="inline-block px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-md bg-[#C5A880] text-[#111111] text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] uppercase mb-1.5 sm:mb-2">
                  {space.number} · {space.tag}
                </span>
                <h3 className="font-serif text-lg sm:text-2xl md:text-[26px] text-white font-medium tracking-tight leading-tight group-hover:text-[#F5EFE6] transition-colors">
                  {space.label}
                </h3>
                <p className="text-[11px] sm:text-xs md:text-sm text-[#C4BCB5] font-light leading-snug sm:leading-relaxed mt-1 sm:mt-1.5 line-clamp-3">
                  {space.description}
                </p>
              </div>
            );

            return (
              <motion.div
                key={space.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                onClick={() => onSelectSpace && onSelectSpace(space.label)}
                className={`group relative flex items-center bg-[#111111] rounded-2xl sm:rounded-3xl p-3 sm:p-5 md:p-6 shadow-lg hover:shadow-2xl border border-[#24201D] hover:border-[#C5A880]/60 transition-all duration-300 cursor-pointer ${
                  isEven ? 'mr-7 sm:mr-14' : 'ml-7 sm:ml-14'
                }`}
              >
                {imageFrame}
                {dashedDivider}
                {contentBlock}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
