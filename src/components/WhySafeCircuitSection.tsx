import React from 'react';

interface ValuePillar {
  number: string;
  title: string;
  description: string;
}

const PILLARS: ValuePillar[] = [
  {
    number: '01',
    title: 'QUALITY',
    description: 'Selected electrical products manufactured to dependable safety and performance standards for long-lasting performance.',
  },
  {
    number: '02',
    title: 'RELIABILITY',
    description: 'Consistent stock and trustworthy materials that electricians, builders, and homeowners can rely on without compromise.',
  },
  {
    number: '03',
    title: 'SAFETY',
    description: 'Safety-first approach across all protective switchgear, wiring solutions, and distribution components.',
  },
  {
    number: '04',
    title: 'SUPPORT',
    description: 'Dedicated local guidance in Aranattukara to help you select the exact electrical items suited for your specific requirement.',
  },
];

export const WhySafeCircuitSection: React.FC = () => {
  return (
    <section
      id="why-us"
      className="py-24 sm:py-32 border-b border-[#E5E5E5] bg-[#FAFAFA] relative"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Index Marker */}
        <div className="flex items-center gap-3 pb-8 mb-12 border-b border-[#E5E5E5]/60">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#0090B8]">
            03
          </span>
          <span className="text-[#A3A3A3]">—</span>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#737373]">
            WHY SAFE CIRCUIT
          </span>
        </div>

        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#141414] tracking-[-0.02em] leading-[1.15]">
            Built on Core
            <br />
            <span className="font-semibold text-[#141414]">Principles of Trust.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#737373] leading-relaxed">
            Our daily commitment to providing electrical products and practical solutions that prioritize the safety of your installations.
          </p>
        </div>

        {/* Four Minimal Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="p-8 border border-[#E5E5E5] bg-white flex flex-col justify-between group hover:border-[#0090B8] transition-all duration-300 relative"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-transparent group-hover:bg-[#0090B8] transition-colors duration-300" />

              <div>
                {/* Large Distinct Number */}
                <div className="text-3xl sm:text-4xl font-mono font-light text-[#A3A3A3] group-hover:text-[#0090B8] transition-colors pb-6 border-b border-[#E5E5E5]/60">
                  {pillar.number}
                </div>

                {/* Pillar Title */}
                <h3 className="text-base sm:text-lg font-bold tracking-[0.12em] uppercase text-[#141414] mt-6 mb-3">
                  {pillar.title}
                </h3>

                {/* Pillar Description */}
                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed font-normal">
                  {pillar.description}
                </p>
              </div>

              {/* Minimal Bottom Label */}
              <div className="mt-8 pt-4 border-t border-[#E5E5E5]/40 flex items-center justify-between text-[10px] font-mono uppercase text-[#737373]">
                <span>SAFE CIRCUIT</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0090B8]/40 group-hover:bg-[#0090B8]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
