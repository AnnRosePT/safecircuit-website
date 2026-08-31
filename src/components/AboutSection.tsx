import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 border-b border-[#E5E5E5] bg-[#FAFAFA] relative"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Index Marker */}
        <div className="flex items-center gap-3 pb-8 mb-12 border-b border-[#E5E5E5]/60">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#0090B8]">
            01
          </span>
          <span className="text-[#A3A3A3]">—</span>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#737373]">
            ABOUT
          </span>
        </div>

        {/* Editorial Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Large Editorial Heading */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#141414] tracking-[-0.02em] leading-[1.15]">
              Your Local
              <br />
              <span className="font-semibold text-[#141414]">Electrical Partner.</span>
            </h2>
            
            <div className="mt-8 pt-6 border-t border-[#E5E5E5] inline-block">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#737373]">
                Aranattukara · Thrissur
              </span>
            </div>
          </div>

          {/* Description & Structured Known Details */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-lg sm:text-xl text-[#333333] font-normal leading-[1.7]">
              Safe Circuit provides electrical products and related solutions for everyday electrical needs, with a focus on dependable products, safety and customer support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E5E5E5]">
              <div className="p-5 bg-white border border-[#E5E5E5] space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0090B8] block">
                  CORE PURPOSE
                </span>
                <p className="text-xs text-[#525252] leading-relaxed">
                  Supplying dependable electrical materials and practical solutions for residential, commercial, and maintenance needs.
                </p>
              </div>

              <div className="p-5 bg-white border border-[#E5E5E5] space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0090B8] block">
                  GUIDING PHILOSOPHY
                </span>
                <p className="text-xs text-[#525252] leading-relaxed">
                  Uncompromising safety awareness in every product recommendation, prioritizing reliability and personal customer service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
