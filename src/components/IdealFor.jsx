import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, Briefcase, Store, Hotel, Building, Sparkles } from 'lucide-react';

const IDEAL_SPACES = [
  { label: 'Homes', icon: Home },
  { label: 'Villas', icon: Sparkles },
  { label: 'Offices', icon: Briefcase },
  { label: 'Commercial Spaces', icon: Building2 },
  { label: 'Hotels', icon: Hotel },
  { label: 'Apartments', icon: Building },
  { label: 'Showrooms', icon: Store },
];

export default function IdealFor({ onSelectSpace }) {
  return (
    <section id="ideal-for" className="py-12 sm:py-16 bg-[#F8F8F6] border-b border-[#EAEAEA]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">

          {/* Left Heading */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="md:w-44 shrink-0"
          >
            <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.24em] text-[#C5A880] font-semibold mb-1.5">
              <span className="w-5 h-[1px] bg-[#C5A880]" />
              <span>SPACES WE SERVE</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#111111] font-normal tracking-tight">
              Ideal for
            </h2>
          </motion.div>

          {/* 3-Column Rounded Badge Grid matching Reference */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
            {IDEAL_SPACES.map((space, index) => {
              const Icon = space.icon;
              return (
                <motion.button
                  key={space.label}
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => onSelectSpace && onSelectSpace(space.label)}
                  className="group flex items-center justify-between px-4 py-3 rounded-lg bg-[#111111] text-white border border-[#111111] hover:bg-[#1E1A17] hover:border-[#C5A880] transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer text-left"
                >
                  <span className="text-sm font-normal tracking-wide text-white group-hover:text-[#F5EFE6] transition-colors">
                    {space.label}
                  </span>
                  <Icon className="w-4 h-4 text-[#C5A880] opacity-85 group-hover:opacity-100 shrink-0 ml-2 transition-opacity" />
                </motion.button>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
