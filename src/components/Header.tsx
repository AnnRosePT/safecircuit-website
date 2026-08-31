import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SafeCircuitLogo } from './SafeCircuitLogo';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'offer', 'why-us', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'What We Offer', href: '#offer', id: 'offer' },
    { label: 'Why Safe Circuit', href: '#why-us', id: 'why-us' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAFAFA]/90 backdrop-blur-md border-b border-[#E5E5E5] py-3.5 shadow-[0_1px_8px_rgba(0,0,0,0.03)]'
          : 'bg-[#FAFAFA] border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 flex items-center justify-between">
        {/* Brand Logo with exact official image */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3.5 group cursor-pointer"
          id="header-brand-link"
        >
          <SafeCircuitLogo className="h-8 w-auto transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-[0.18em] uppercase text-[#141414]">
              Safe Circuit
            </span>
            <span className="text-[9px] tracking-[0.2em] uppercase text-[#737373] font-medium hidden sm:block">
              Aranattukara · Thrissur
            </span>
          </div>
        </a>

        {/* Center/Right Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.04em]">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`relative py-1 transition-colors duration-200 ${
                activeSection === link.id
                  ? 'text-[#141414] font-semibold'
                  : 'text-[#737373] hover:text-[#141414]'
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#0090B8] rounded-full" />
              )}
            </a>
          ))}
        </nav>

        {/* Right WhatsApp Direct Action */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://wa.me/919847142897"
            target="_blank"
            rel="noopener noreferrer"
            id="header-whatsapp-btn"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider text-[#141414] hover:text-[#0090B8] border border-[#E5E5E5] hover:border-[#0090B8] bg-white rounded-full transition-all duration-200"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#0090B8]" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#141414] hover:text-[#0090B8] rounded-md transition-colors"
          aria-label="Toggle Navigation Menu"
          id="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden bg-[#FAFAFA] border-b border-[#E5E5E5] px-6 py-6 animate-in slide-in-from-top-2 duration-200"
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-base font-medium py-1 transition-colors ${
                  activeSection === link.id ? 'text-[#0090B8] font-semibold' : 'text-[#141414]'
                }`}
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 mt-2 border-t border-[#E5E5E5] flex flex-col gap-2.5">
              <span className="text-xs uppercase tracking-widest text-[#737373]">Direct Contact</span>
              <a
                href="https://wa.me/919847142897"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 bg-[#0090B8] text-white text-xs font-semibold rounded-md tracking-wider"
              >
                <span>WhatsApp: +91 9847142897</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="mailto:safecircuit2018@gmail.com"
                className="text-xs text-[#737373] hover:text-[#141414] py-1"
              >
                safecircuit2018@gmail.com
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
