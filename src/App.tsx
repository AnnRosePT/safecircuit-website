import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { WhatWeOfferSection } from './components/WhatWeOfferSection';
import { SafetySection } from './components/SafetySection';
import { WhySafeCircuitSection } from './components/WhySafeCircuitSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('safe-circuit-intro-seen') === 'true';

    if (hasSeenIntro) {
      return;
    }

    setShowIntro(true);
    document.body.style.overflow = 'hidden';

    const introTimer = window.setTimeout(() => {
      setShowIntro(false);
      document.body.style.overflow = '';
      sessionStorage.setItem('safe-circuit-intro-seen', 'true');
    }, 3600);

    return () => {
      window.clearTimeout(introTimer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#141414] selection:bg-[#0090B8] selection:text-white">
      {showIntro && (
        <div className="safe-circuit-intro" aria-live="polite" aria-label="Safe Circuit logo intro">
          <div className="safe-circuit-intro__logo-wrap">
            <img src="/logo.jpg" alt="Safe Circuit Logo" className="safe-circuit-intro__logo" />
          </div>
        </div>
      )}

      {/* Clean Minimalist Header */}
      <Header />

      {/* Main Corporate Introduction Content */}
      <main className="flex-1">
        {/* Editorial Hero Section */}
        <Hero />

        {/* 01 — ABOUT */}
        <AboutSection />

        {/* 02 — WHAT WE OFFER */}
        <WhatWeOfferSection />

        {/* Minimal Full-width Safety Banner */}
        <SafetySection />

        {/* 03 — WHY SAFE CIRCUIT */}
        <WhySafeCircuitSection />

        {/* 04 — CONTACT */}
        <ContactSection />
      </main>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}
