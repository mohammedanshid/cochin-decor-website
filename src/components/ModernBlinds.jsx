import React from 'react';
import { motion } from 'framer-motion';
import { BLINDS_SOLUTIONS } from '../data/curtainData';

export default function ModernBlinds({ onSelectSolution }) {
  return (
    <section id="blinds" className="pt-6 sm:pt-10 pb-14 sm:pb-20 bg-[#FFFFFF] border-b border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-10 pb-4 border-b border-[#EAEAEA]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.22em] text-[#666666] mb-2 sm:mb-3 font-semibold"
            >
              <span className="w-6 h-[1px] bg-[#111111]" />
              <span>BEYOND TRADITIONAL CURTAINS</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#111111] leading-tight font-normal"
            >
              Modern Solutions. <br />
              <span className="italic">Effortless Living.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 md:mt-0 text-xs sm:text-base text-[#666666] max-w-md font-normal leading-relaxed"
          >
            Sleek window shading engineering tailored for contemporary architectural openings, double-height voids, and smart home automation.
          </motion.p>
        </div>

        {/*
          ONE-UNDER-ONE STACKED LANDSCAPE BANNERS
          Matches exact brochure layout & image proportions with black name badge;
          clicking any banner redirects straight to the Curtain Collection page.
        */}
        <div className="max-w-5xl mx-auto flex flex-col space-y-3 sm:space-y-5">
          {BLINDS_SOLUTIONS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => onSelectSolution && onSelectSolution(item.id)}
              className="group relative w-full overflow-hidden border border-[#EAEAEA] hover:border-[#111111] hover:shadow-xl transition-all duration-300 cursor-pointer bg-[#F8F8F6]"
            >
              <img
                src={item.image}
                alt={`${item.title} - ${item.tagline}`}
                className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
