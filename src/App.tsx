import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { WhatWeOfferSection } from './components/WhatWeOfferSection';
import { SafetySection } from './components/SafetySection';
import { WhySafeCircuitSection } from './components/WhySafeCircuitSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#141414] selection:bg-[#0090B8] selection:text-white">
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
