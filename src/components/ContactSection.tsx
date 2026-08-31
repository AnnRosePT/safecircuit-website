import React from 'react';
import { ArrowRight, MessageSquare, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="py-24 sm:py-32 border-b border-[#E5E5E5] bg-[#FAFAFA] relative"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        {/* Section Index Marker */}
        <div className="flex items-center gap-3 pb-8 mb-12 border-b border-[#E5E5E5]/60">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#0090B8]">
            04
          </span>
          <span className="text-[#A3A3A3]">—</span>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#737373]">
            CONTACT
          </span>
        </div>

        {/* Section Heading & Subtext */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          <div className="lg:col-span-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#141414] tracking-[-0.02em] leading-[1.12]">
              Need to
              <br />
              <span className="font-semibold text-[#141414]">Know More?</span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#525252] leading-relaxed">
              For enquiries or more information, get in touch with Safe Circuit. We are ready to assist with product availability, technical specifications, and general questions.
            </p>

            {/* Quick Action CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/919847142897"
                target="_blank"
                rel="noopener noreferrer"
                id="contact-primary-whatsapp-btn"
                className="group inline-flex items-center gap-2.5 px-7 py-4 bg-[#0090B8] hover:bg-[#007fa3] text-white text-xs font-bold tracking-[0.15em] uppercase rounded-none transition-all duration-200 shadow-sm"
              >
                <span>WHATSAPP</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="mailto:safecircuit2018@gmail.com"
                id="contact-secondary-email-btn"
                className="inline-flex items-center gap-2 px-7 py-4 text-xs font-bold tracking-[0.15em] uppercase text-[#141414] hover:text-[#0090B8] border border-[#E5E5E5] hover:border-[#0090B8] bg-white transition-all duration-200"
              >
                <span>EMAIL</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Contact Direct Blocks (Columns 7-12) */}
          <div className="lg:col-span-6 space-y-6">
            {/* WhatsApp Block */}
            <div className="p-8 bg-white border border-[#E5E5E5] space-y-4 relative group hover:border-[#0090B8] transition-colors">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#737373]">
                  <MessageSquare className="w-4 h-4 text-[#0090B8]" />
                  <span>WHATSAPP & PHONE</span>
                </div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#0090B8]">
                  DIRECT LINE
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <a
                  href="https://wa.me/919847142897"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-[#E5E5E5] hover:border-[#0090B8] hover:bg-[#FAFAFA] flex items-center justify-between transition-all"
                >
                  <div>
                    <span className="text-[10px] text-[#737373] uppercase tracking-wider block">Line 1</span>
                    <span className="text-sm font-bold text-[#141414] font-mono">+91 9847142897</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#0090B8]" />
                </a>

                <a
                  href="https://wa.me/919961557555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-[#E5E5E5] hover:border-[#0090B8] hover:bg-[#FAFAFA] flex items-center justify-between transition-all"
                >
                  <div>
                    <span className="text-[10px] text-[#737373] uppercase tracking-wider block">Line 2</span>
                    <span className="text-sm font-bold text-[#141414] font-mono">+91 9961557555</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#0090B8]" />
                </a>
              </div>
            </div>

            {/* Email Block */}
            <div className="p-8 bg-white border border-[#E5E5E5] space-y-4 group hover:border-[#0090B8] transition-colors">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#737373]">
                  <Mail className="w-4 h-4 text-[#0090B8]" />
                  <span>EMAIL INQUIRIES</span>
                </div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#0090B8]">
                  OFFICIAL INBOX
                </span>
              </div>

              <a
                href="mailto:safecircuit2018@gmail.com"
                className="p-3.5 border border-[#E5E5E5] hover:border-[#0090B8] hover:bg-[#FAFAFA] flex items-center justify-between transition-all"
              >
                <div>
                  <span className="text-[10px] text-[#737373] uppercase tracking-wider block">Email Address</span>
                  <span className="text-sm font-semibold text-[#141414]">safecircuit2018@gmail.com</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#0090B8]" />
              </a>
            </div>

            {/* Location Block */}
            <div className="p-8 bg-white border border-[#E5E5E5] space-y-4 group hover:border-[#0090B8] transition-colors">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#737373]">
                  <MapPin className="w-4 h-4 text-[#0090B8]" />
                  <span>STORE LOCATION</span>
                </div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#0090B8]">
                  KERALA
                </span>
              </div>

              <div className="p-3.5 border border-[#E5E5E5] flex items-start justify-between">
                <div>
                  <span className="text-sm font-semibold text-[#141414] block">
                    Aranattukara, Thrissur
                  </span>
                  <span className="text-xs text-[#737373] mt-0.5 block">
                    Kerala – 680618, India
                  </span>
                </div>
                <a
                  href="https://maps.app.goo.gl/77CuV1bqKEoS9Adf9"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-google-maps-link"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0090B8]/10 hover:bg-[#0090B8] text-[#0090B8] hover:text-white text-[11px] font-bold uppercase tracking-wider transition-all duration-200"
                >
                  <span>OPEN MAP</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
