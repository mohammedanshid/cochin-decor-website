import React from 'react';

const COMPLETED_PROJECTS = [
  {
    title: 'Panampilly Villa',
    subtitle: 'Ripple Wave Curtains',
    image: '/images/catalog/ripple-curtains.jpg',
  },
  {
    title: 'Kakkanad Residence',
    subtitle: 'Sheer Linen Drapes',
    image: '/images/about-curtains.jpg',
  },
  {
    title: 'Kumarakom Manor',
    subtitle: 'Double-Height Sheers',
    image: '/images/spaces/villas.jpg',
  },
  {
    title: 'Fort Kochi Suite',
    subtitle: 'Roman Fold Blinds',
    image: '/images/catalog/roman-blinds.jpg',
  },
  {
    title: 'Thrissur Courtyard',
    subtitle: 'Wooden Slatted Blinds',
    image: '/images/catalog/wooden-blinds.jpg',
  },
  {
    title: 'Calicut Penthouse',
    subtitle: 'Layered Sheer & Blackout',
    image: '/images/spaces/homes.jpg',
  },
  {
    title: 'Trivandrum Studio',
    subtitle: 'Zebra Privacy Blinds',
    image: '/images/catalog/zebra-blinds.jpg',
  },
  {
    title: 'Alleppey Resort',
    subtitle: 'Hospitality Drapery',
    image: '/images/spaces/hotels.jpg',
  },
];

export default function RecentWorkMarquee() {
  // Duplicate array for seamless infinite marquee loop
  const marqueeItems = [...COMPLETED_PROJECTS, ...COMPLETED_PROJECTS];

  return (
    <section className="py-12 sm:py-16 bg-[#F8F8F6] border-y border-[#EAEAEA] overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold mb-2">
            <span className="w-5 h-[1px] bg-[#C5A880]" />
            <span>RECENT INSTALLATIONS · KERALA</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#111111] font-normal tracking-tight">
            Completed Projects &amp; Recent Work
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#777777] max-w-sm">
          A glimpse into bespoke curtain and drapery installations tailored across luxury residences in Kerala.
        </p>
      </div>

      {/* Infinite Automatic Sliding Portrait Card Carousel */}
      <div className="relative w-full overflow-hidden">
        {/* Subtle Edge Fades */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-6 sm:w-16 bg-gradient-to-r from-[#F8F8F6] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-6 sm:w-16 bg-gradient-to-l from-[#F8F8F6] to-transparent z-10" />

        <div className="animate-marquee py-2">
          {marqueeItems.map((project, idx) => (
            <div
              key={`${project.title}-${idx}`}
              className="w-[175px] sm:w-[215px] md:w-[240px] flex-shrink-0 mr-3.5 sm:mr-5 group"
            >
              <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden bg-[#EAEAEA] shadow-sm hover:shadow-xl transition-shadow duration-300">
                <img
                  src={project.image}
                  alt={`${project.title} - ${project.subtitle}`}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                {/* Clean Subtle Bottom Scrim for Minimal White Typography */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <div className="text-sm sm:text-base font-medium leading-tight tracking-tight drop-shadow-xs">
                    {project.title}
                  </div>
                  <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-white/85 font-normal mt-0.5">
                    {project.subtitle}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
