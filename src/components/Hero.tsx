import React from 'react';
import { ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SafeCircuitLogo } from './SafeCircuitLogo';

export const Hero: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 md:py-36 border-b border-[#E5E5E5] bg-[#FAFAFA]"
    >
      {/* Subtle architectural background alignment lines */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pointer-events-none flex justify-between">
        <div className="w-[1px] h-full bg-[#E5E5E5]/40" />
        <div className="w-[1px] h-full bg-[#E5E5E5]/40 hidden md:block" />
        <div className="w-[1px] h-full bg-[#E5E5E5]/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 md:px-12 w-full">
        {/* Top Meta Bar */}
        <FadeIn delay={100}>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E5E5E5]/70">
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-[#0090B8] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#737373]">
                Official Company Profile
              </span>
            </div>

            <a
              href="https://maps.app.goo.gl/77CuV1bqKEoS9Adf9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.15em] text-[#737373] hover:text-[#0090B8] transition-colors group"
              id="hero-location-badge"
            >
              <MapPin className="w-3.5 h-3.5 text-[#0090B8]" />
              <span>Aranattukara · Thrissur · Kerala</span>
              <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#0090B8]" />
            </a>
          </div>
        </FadeIn>

        {/* Hero Grid with Logo & Editorial Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Main Headline & Supporting Info (Columns 1-8) */}
          <div className="lg:col-span-8 space-y-8">
            <FadeIn delay={200}>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-[-0.03em] text-[#141414] leading-[1.08]">
                Electrical Solutions,
                <br />
                <span className="font-semibold text-[#141414]">Built Around Safety.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={300}>
              <p className="text-base sm:text-lg text-[#525252] max-w-2xl font-normal leading-[1.65]">
                Safe Circuit is an electrical shop based in Aranattukara, Thrissur, providing electrical products and practical solutions with a focus on quality, reliability and safety.
              </p>
            </FadeIn>

            {/* Action buttons & minimal badges */}
            <FadeIn delay={400}>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href="#contact"
                  onClick={handleScrollToContact}
                  id="hero-contact-cta"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#141414] hover:bg-[#0090B8] text-white text-xs font-semibold tracking-[0.15em] uppercase rounded-none transition-all duration-300 shadow-sm"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <a
                  href="#offer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#141414] hover:text-[#0090B8] border border-[#E5E5E5] hover:border-[#0090B8] bg-white transition-all duration-200"
                >
                  <span>EXPLORE PRODUCTS</span>
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Prominent Official Logo Display Box (Columns 9-12) */}
          <div className="lg:col-span-4">
            <FadeIn delay={350}>
              <div className="flex flex-col items-center justify-center p-8 sm:p-10 border border-[#E5E5E5] bg-white relative">
                {/* Minimal corner brackets */}
                <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#0090B8]" />
                <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#0090B8]" />
                <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#0090B8]" />
                <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#0090B8]" />

                {/* The Official Safe Circuit Logo Mark */}
                <div className="w-full max-w-[220px] py-6 flex items-center justify-center">
                  <SafeCircuitLogo className="w-full h-auto max-h-32 transition-transform duration-500 hover:scale-105" />
                </div>

                <div className="mt-4 pt-4 border-t border-[#E5E5E5] w-full text-center space-y-1">
                  <div className="text-xs font-bold tracking-[0.25em] uppercase text-[#141414]">
                    SAFE CIRCUIT
                  </div>
                  <div className="text-[10px] tracking-[0.15em] uppercase text-[#0090B8] font-semibold">
                    BE SAFE WITH SAFE CIRCUIT
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Bottom Hero Trust Indicators (Minimal Typography & Lines) */}
        <FadeIn delay={450}>
          <div className="mt-16 sm:mt-20 pt-8 border-t border-[#E5E5E5] grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <a
              href="https://maps.app.goo.gl/77CuV1bqKEoS9Adf9"
              target="_blank"
              rel="noopener noreferrer"
              className="space-y-1 block group cursor-pointer"
            >
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#737373] group-hover:text-[#0090B8] transition-colors block">
                LOCATION ↗
              </span>
              <p className="text-xs font-semibold text-[#141414] group-hover:text-[#0090B8] transition-colors">Aranattukara, Thrissur</p>
            </a>
            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#737373] block">
                PRIMARY FOCUS
              </span>
              <p className="text-xs font-semibold text-[#141414]">Quality & Safety</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#737373] block">
                COMMUNICATION
              </span>
              <p className="text-xs font-semibold text-[#141414]">Direct WhatsApp & Call</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#737373] block">
                SUPPORT
              </span>
              <p className="text-xs font-semibold text-[#141414]">Everyday Electrical Needs</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
