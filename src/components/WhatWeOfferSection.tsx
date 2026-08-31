import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface CategoryItem {
  number: string;
  title: string;
  subtext: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    number: '01',
    title: 'Electrical Products',
    subtext: 'Essential appliances, conduits, distribution fittings & everyday hardware',
  },
  {
    number: '02',
    title: 'Lighting',
    subtext: 'Indoor, outdoor, architectural & energy-efficient illumination solutions',
  },
  {
    number: '03',
    title: 'Wires & Cables',
    subtext: 'Standard, flame-retardant, multi-strand & flexible core power cabling',
  },
  {
    number: '04',
    title: 'Switches & Sockets',
    subtext: 'Modular switchboards, power receptacles, regulators & acoustic plates',
  },
  {
    number: '05',
    title: 'MCB & Electrical Protection',
    subtext: 'Circuit breakers, isolators, RCCBs, surge protection & distribution boxes',
  },
  {
    number: '06',
    title: 'Electrical Tools & Accessories',
    subtext: 'Testers, multimeters, crimping tools, tapes, lugs & installation gear',
  },
  {
    number: '07',
    title: 'Safety Products',
    subtext: 'Insulated protective equipment, earthing materials & warning gear',
  },
  {
    number: '08',
    title: 'Electrical Components',
    subtext: 'Capacitors, relays, timers, connectors, fuses & auxiliary hardware',
  },
];

export const WhatWeOfferSection: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const handleInquireCategory = (title: string) => {
    const text = encodeURIComponent(`Hello Safe Circuit, I would like to enquire about ${title}.`);
    window.open(`https://wa.me/919847142897?text=${text}`, '_blank');
  };

  return (
    <section
      id="offer"
      className="py-24 sm:py-32 border-b border-[#E5E5E5] bg-[#FAFAFA] relative"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Index Marker */}
        <div className="flex items-center gap-3 pb-8 mb-12 border-b border-[#E5E5E5]/60">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#0090B8]">
            02
          </span>
          <span className="text-[#A3A3A3]">—</span>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#737373]">
            WHAT WE OFFER
          </span>
        </div>

        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#141414] tracking-[-0.02em] leading-[1.15]">
            Everything Essential,
            <br />
            <span className="font-semibold text-[#141414]">Under One Roof.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#737373] leading-relaxed">
            A comprehensive catalog of electrical materials, switchgear, and safety equipment sourced for reliability and performance.
          </p>
        </div>

        {/* Minimal Editorial Category Grid / List */}
        <div className="border-t border-[#E5E5E5] divide-y divide-[#E5E5E5]">
          {CATEGORIES.map((category, index) => {
            const isHovered = hoveredIdx === index;
            return (
              <div
                key={category.number}
                id={`offer-item-${category.number}`}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => handleInquireCategory(category.title)}
                className="group relative py-7 sm:py-8 transition-colors duration-200 cursor-pointer hover:bg-white/80"
              >
                {/* Active/Hover Cyan Left Indicator Line */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#0090B8] transition-all duration-200 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-4 sm:px-6">
                  {/* Category Number */}
                  <div className="md:col-span-2 flex items-center gap-3">
                    <span className="font-mono text-xs font-bold tracking-widest text-[#737373] group-hover:text-[#0090B8] transition-colors">
                      {category.number}
                    </span>
                    <span className="w-6 h-[1px] bg-[#E5E5E5] group-hover:bg-[#0090B8] transition-colors" />
                  </div>

                  {/* Category Name */}
                  <div className="md:col-span-5">
                    <h3 className="text-xl sm:text-2xl font-light text-[#141414] tracking-[-0.01em] group-hover:translate-x-1 transition-transform duration-200">
                      {category.title}
                    </h3>
                  </div>

                  {/* Category Subtext Description */}
                  <div className="md:col-span-4">
                    <p className="text-xs sm:text-sm text-[#737373] font-normal leading-relaxed">
                      {category.subtext}
                    </p>
                  </div>

                  {/* Action Arrow */}
                  <div className="md:col-span-1 flex justify-end">
                    <div className="w-8 h-8 rounded-full border border-[#E5E5E5] group-hover:border-[#0090B8] flex items-center justify-center text-[#737373] group-hover:text-[#0090B8] bg-white transition-all duration-200">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Editorial Note */}
        <div className="mt-12 pt-6 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-4 text-xs text-[#737373]">
          <span>Need a specific model, rating, or commercial quantity?</span>
          <a
            href="#contact"
            className="font-semibold text-[#141414] hover:text-[#0090B8] tracking-wider uppercase inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Inquire directly with us</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};
