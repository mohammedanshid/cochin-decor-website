import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Expand, X, MapPin, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/curtainData';
import FloatingWhatsApp from './FloatingWhatsApp';
import Footer from './Footer';

const GALLERY_INSTALLATIONS = [
  {
    id: 'gal-1',
    title: 'Layered Ivory Sheer & Blackout Drapes',
    style: 'Sheer & Blackout Curtains',
    location: 'Panampilly Nagar, Kochi',
    category: 'CURTAINS & DRAPERY',
    image: '/images/spaces/homes.jpg',
  },
  {
    id: 'gal-2',
    title: 'Double-Height Architectural Villa Pavilion',
    style: 'Ripple Architectural Wave',
    location: 'Kumarakom, Kerala',
    category: 'RESIDENTIAL & COMMERCIAL',
    image: '/images/spaces/villas.jpg',
  },
  {
    id: 'gal-3',
    title: 'Minimalist Daylight Sheer Curtains',
    style: 'Matte Black Rod Sheer',
    location: 'Kakkanad, Kochi',
    category: 'CURTAINS & DRAPERY',
    image: '/images/about-curtains.jpg',
  },
  {
    id: 'gal-4',
    title: 'Continuous S-Fold Living Room Drapery',
    style: 'Ripple Curtains',
    location: 'Kowdiar, Trivandrum',
    category: 'CURTAINS & DRAPERY',
    image: '/images/catalog/ripple-curtains.jpg',
  },
  {
    id: 'gal-5',
    title: 'Smart Motorized Cove Bedroom Curtains',
    style: 'Automated Curtains',
    location: 'Marine Drive, Kochi',
    category: 'CURTAINS & DRAPERY',
    image: '/images/solutions/automated-curtains.jpg',
  },
  {
    id: 'gal-6',
    title: 'Precision On-Site Curtain Fitting',
    style: 'Custom Tailored Drapes',
    location: 'Calicut Beach, Kozhikode',
    category: 'CURTAINS & DRAPERY',
    image: '/images/features/feature-03.jpg',
  },
  {
    id: 'gal-7',
    title: 'Warm Walnut Hardwood Slatted Blinds',
    style: 'Wooden Blinds',
    location: 'Palarivattom, Kochi',
    category: 'BLINDS & SHADING',
    image: '/images/catalog/wooden-blinds.jpg',
  },
  {
    id: 'gal-8',
    title: 'Executive Boardroom Motorized Shades',
    style: 'Roller Blinds',
    location: 'Infopark, Kochi',
    category: 'RESIDENTIAL & COMMERCIAL',
    image: '/images/spaces/offices.jpg',
  },
  {
    id: 'gal-9',
    title: 'All-Weather Terrace & Patio Shading',
    style: 'PVC Outdoor Blinds',
    location: 'Aluva Riverside, Kerala',
    category: 'BLINDS & SHADING',
    image: '/images/solutions/pvc-outdoor-blinds.jpg',
  },
  {
    id: 'gal-10',
    title: 'Boutique Hotel Suite Layered Window',
    style: 'Hospitality Sheers',
    location: 'Fort Kochi, Kerala',
    category: 'RESIDENTIAL & COMMERCIAL',
    image: '/images/spaces/hotels.jpg',
  },
  {
    id: 'gal-11',
    title: 'Dual-Layer Privacy Zebra Blinds',
    style: 'Zebra Blinds',
    location: 'Thrissur Town, Kerala',
    category: 'BLINDS & SHADING',
    image: '/images/catalog/zebra-blinds.jpg',
  },
  {
    id: 'gal-12',
    title: 'Tailored Linen Soft-Fold Roman Cascades',
    style: 'Roman Blinds',
    location: 'Kottayam, Kerala',
    category: 'BLINDS & SHADING',
    image: '/images/catalog/roman-blinds.jpg',
  },
  {
    id: 'gal-13',
    title: 'Antimicrobial Medical Cubicle Track System',
    style: 'Hospital Curtains',
    location: 'Ernakulam Medical Hub',
    category: 'RESIDENTIAL & COMMERCIAL',
    image: '/images/solutions/hospital-curtains.jpg',
  },
  {
    id: 'gal-14',
    title: 'Thermal Cellular Bedroom Insulation',
    style: 'Honeycomb Blinds',
    location: 'Edappally, Kochi',
    category: 'BLINDS & SHADING',
    image: '/images/catalog/honeycomb-blinds.jpg',
  },
  {
    id: 'gal-15',
    title: 'Complete Bedroom Blackout Protection',
    style: 'Roller Eco Blackout',
    location: 'Vyttila, Kochi',
    category: 'BLINDS & SHADING',
    image: '/images/solutions/roller-eco-blackout.jpg',
  },
];

export default function GalleryPage({ onBackToHome, onBookConsultation }) {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filterOptions = [
    'ALL',
    'CURTAINS & DRAPERY',
    'BLINDS & SHADING',
    'RESIDENTIAL & COMMERCIAL',
  ];

  const filteredItems = GALLERY_INSTALLATIONS.filter((item) => {
    if (activeFilter === 'ALL') return true;
    return item.category === activeFilter;
  });

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#111111] font-sans">
      {/* Sticky Top Header with Back Arrow and Logo */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EAEAEA] py-3 sm:py-3.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={onBackToHome}
            aria-label="Back to Home"
            className="p-2 -ml-1 rounded-full text-[#111111] hover:bg-neutral-100 transition-colors cursor-pointer flex items-center justify-center group"
          >
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={onBackToHome}
            aria-label="Cochin Decor Home"
            className="flex items-center cursor-pointer"
          >
            <img
              src="/logo-black.png"
              alt="Cochin Decor"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.25em] text-[#C5A880] mb-3 font-semibold"
          >
            <span className="w-6 h-[1px] bg-[#C5A880]" />
            <span>INSTALLED PORTFOLIO GALLERY</span>
            <span className="w-6 h-[1px] bg-[#C5A880]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#111111] leading-tight mb-4 font-normal"
          >
            Installed Curtains <br className="hidden sm:inline" />
            <span className="italic">&amp; Bespoke Spaces.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-[#666666] leading-relaxed max-w-2xl mx-auto"
          >
            Explore real curtain, sheer, and blind installations fitted by our master craftsmen across residences, villas, offices, and hospitality spaces in Kerala and Karnataka.
          </motion.p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-xs tracking-wider uppercase transition-all duration-200 border cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-[#111111] text-white border-[#111111] shadow-xs'
                    : 'bg-white text-[#666666] border-[#EAEAEA] hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              onClick={() => setLightboxItem(item)}
              className="group cursor-pointer bg-white border border-[#EAEAEA] hover:border-[#111111] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0F0EE]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Expand Pill on Hover */}
                <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="inline-flex items-center px-4 py-2 bg-white/95 text-[#111111] text-[11px] uppercase tracking-widest font-medium shadow-md space-x-1.5">
                    <Expand className="w-3.5 h-3.5" />
                    <span>View Photo</span>
                  </span>
                </div>

                <div className="absolute top-3 left-3 bg-[#111111]/85 backdrop-blur-xs px-2.5 py-1 text-[9px] font-mono uppercase tracking-widest text-[#C5A880]">
                  {item.style}
                </div>
              </div>

              <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="font-serif text-base sm:text-lg text-[#111111] font-medium leading-snug group-hover:text-black">
                    {item.title}
                  </h3>
                  <div className="flex items-center text-xs text-[#777777] mt-1.5 space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Consultation Callout */}
        <div className="mt-16 sm:mt-20 text-center bg-white p-8 sm:p-12 border border-[#EAEAEA] max-w-4xl mx-auto shadow-xs">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] block mb-2 font-semibold">
            BESPOKE INSTALLATIONS
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#111111] mb-3">
            Want a Similar Finish for Your Home?
          </h3>
          <p className="text-sm text-[#666666] max-w-xl mx-auto mb-6">
            Book an on-site measurement and fabric showcase visit anywhere across Kerala &amp; Karnataka.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onBookConsultation && onBookConsultation()}
              className="inline-flex items-center px-6 py-3 bg-[#111111] text-white text-xs font-medium tracking-[0.1em] uppercase hover:bg-neutral-800 transition-colors space-x-2 cursor-pointer"
            >
              <span>Book Free Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <a
              href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent('Hello Cochin Decor, I saw your installation gallery and would like to enquire about custom curtains for my space.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 border border-[#111111] text-[#111111] text-xs font-medium tracking-[0.1em] uppercase hover:bg-neutral-100 transition-colors space-x-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Specialist</span>
            </a>
          </div>
        </div>
      </main>

      {/* Lightbox Photo Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxItem(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <div className="min-h-full flex items-center justify-center p-4 sm:p-6 relative z-10 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.25 }}
                className="relative bg-white w-full max-w-3xl overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl border border-[#EAEAEA] pointer-events-auto"
              >
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-30">
                  <button
                    onClick={() => setLightboxItem(null)}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-white/95 hover:bg-[#111111] text-[#111111] hover:text-white rounded-full text-xs font-medium shadow-md border border-[#EAEAEA] transition-all cursor-pointer group"
                  >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                    <span>Back</span>
                  </button>
                </div>

                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30">
                  <button
                    onClick={() => setLightboxItem(null)}
                    className="p-2 bg-white/95 hover:bg-[#111111] text-[#111111] hover:text-white rounded-full shadow-md border border-[#EAEAEA] transition-all cursor-pointer"
                    aria-label="Close gallery preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-[#111111] flex items-center justify-center max-h-[65vh] overflow-hidden">
                  <img
                    src={lightboxItem.image}
                    alt={lightboxItem.title}
                    className="w-full h-auto max-h-[65vh] object-contain"
                  />
                </div>

                <div className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880] font-semibold block mb-1">
                      {lightboxItem.style}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#111111] font-medium">
                      {lightboxItem.title}
                    </h3>
                    <div className="flex items-center text-xs text-[#666666] mt-1 space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>{lightboxItem.location}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setLightboxItem(null);
                      if (onBookConsultation) onBookConsultation();
                    }}
                    className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 bg-[#111111] text-white text-xs font-medium tracking-wider uppercase hover:bg-neutral-800 transition-colors space-x-2 cursor-pointer"
                  >
                    <span>Book Consultation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      <Footer onBookConsultation={() => onBookConsultation && onBookConsultation()} />
      <FloatingWhatsApp />
    </div>
  );
}
