import React from 'react';

export const SafetySection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 border-b border-[#E5E5E5] bg-white relative overflow-hidden">
      {/* Subtle background electrical schematic lines */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="max-w-7xl mx-auto h-full px-6 sm:px-8 md:px-12 flex justify-between">
          <div className="w-[1px] h-full bg-[#E5E5E5]" />
          <div className="w-[1px] h-full bg-[#E5E5E5] hidden md:block" />
          <div className="w-[1px] h-full bg-[#E5E5E5]" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 md:px-12 text-center">
        {/* Minimal Cyan Accent Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#0090B8]/30 bg-[#FAFAFA] rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0090B8]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#0090B8]">
            CORE MOTTO
          </span>
        </div>

        {/* Large Statement Typography */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-[-0.03em] text-[#141414] leading-[1.08] max-w-4xl mx-auto">
          BE SAFE
          <br />
          <span className="font-bold text-[#141414]">WITH SAFE CIRCUIT.</span>
        </h2>

        {/* Small Supporting Text */}
        <p className="mt-8 text-sm sm:text-base md:text-lg text-[#525252] max-w-xl mx-auto font-normal leading-relaxed">
          Quality electrical products and safety-conscious solutions for everyday needs.
        </p>

        {/* Minimal Divider Accent */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <div className="w-12 h-[1px] bg-[#E5E5E5]" />
          <div className="w-2 h-2 rounded-full border border-[#0090B8]" />
          <div className="w-12 h-[1px] bg-[#E5E5E5]" />
        </div>
      </div>
    </section>
  );
};
