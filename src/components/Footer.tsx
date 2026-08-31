import React from 'react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { SafeCircuitLogo } from './SafeCircuitLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'What We Offer', href: '#offer' },
    { label: 'Why Safe Circuit', href: '#why-us' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-white border-t border-[#E5E5E5] pt-16 pb-12 text-[#141414]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Main Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#E5E5E5]">
          {/* Brand Col with Exact Logo Image */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <SafeCircuitLogo className="h-9 w-auto" />
              <div>
                <span className="text-sm font-bold tracking-[0.2em] uppercase text-[#141414] block">
                  SAFE CIRCUIT
                </span>
                <span className="text-[10px] tracking-[0.15em] uppercase text-[#0090B8] font-semibold block">
                  BE SAFE WITH SAFE CIRCUIT
                </span>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/77CuV1bqKEoS9Adf9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#737373] hover:text-[#0090B8] transition-colors pt-2 group"
              id="footer-maps-link"
            >
              <span>Aranattukara, Thrissur, Kerala – 680618</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100" />
            </a>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#737373] block">
              NAVIGATION
            </span>
            <ul className="space-y-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#525252] hover:text-[#0090B8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#737373] block">
              DIRECT REACH
            </span>
            <div className="space-y-2 text-xs text-[#525252]">
              <div>
                <span className="text-[#737373] block text-[10px] uppercase tracking-wider">WhatsApp</span>
                <a
                  href="https://wa.me/919847142897"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0090B8] font-mono transition-colors block"
                >
                  +91 9847142897
                </a>
                <a
                  href="https://wa.me/919961557555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0090B8] font-mono transition-colors block"
                >
                  +91 9961557555
                </a>
              </div>

              <div className="pt-2">
                <span className="text-[#737373] block text-[10px] uppercase tracking-wider">Email</span>
                <a
                  href="mailto:safecircuit2018@gmail.com"
                  className="hover:text-[#0090B8] transition-colors"
                >
                  safecircuit2018@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Copyright and Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#737373]">
          <div>
            <span>© Safe Circuit. All rights reserved.</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#141414] hover:text-[#0090B8] transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
