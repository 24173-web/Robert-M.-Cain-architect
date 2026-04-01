/**
 * Footer — Luxurious Multi-Column Editorial Footer
 * Large wordmark, proper grid layout, navigation, social links.
 */
'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

const footerLinks = {
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Recognition', href: '#stats' },
    { label: 'Contact', href: '#contact' },
  ],
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Archinect', href: '#' },
    { label: 'Houzz', href: '#' },
  ],
};

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-footer="content"]', {
        scrollTrigger: { trigger: footerRef.current, start: 'top 90%' },
        y: 30, opacity: 0, duration: 1, ease: 'power3.out',
      });
    }, footerRef);

    return () => ctx.revert();
  }, { scope: footerRef });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} className="relative pt-8 pb-10" style={{ backgroundColor: '#070707' }}>
      {/* Top Divider */}
      <div className="h-px w-full mb-20"
        style={{ background: 'linear-gradient(90deg, transparent, var(--color-champagne), transparent)' }}
      />

      <div data-footer="content" className="luxury-container">
        {/* Top Row — Large Wordmark + Back to Top */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-20">
          <div>
            <h3 className="font-serif text-cream text-4xl md:text-6xl tracking-wide mb-2">
              Robert M. Cain
            </h3>
            <span className="text-champagne font-sans text-[10px] md:text-xs tracking-[0.5em] uppercase">
              Architect — Atlanta, Georgia
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-3 text-muted text-xs font-sans tracking-[0.15em] uppercase hover:text-champagne transition-colors duration-300 group cursor-pointer"
          >
            <span>Back to Top</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>

        {/* Grid — Navigation, Social, Info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20">
          {/* Navigation */}
          <div>
            <h5 className="text-champagne font-sans text-[10px] tracking-[0.3em] uppercase mb-6">
              Navigation
            </h5>
            <div className="flex flex-col gap-3">
              {footerLinks.navigation.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => scrollTo(href)}
                  className="text-cream-muted font-sans text-sm hover:text-champagne transition-colors duration-300 text-left cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h5 className="text-champagne font-sans text-[10px] tracking-[0.3em] uppercase mb-6">
              Follow
            </h5>
            <div className="flex flex-col gap-3">
              {footerLinks.social.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-cream-muted font-sans text-sm hover:text-champagne transition-colors duration-300 group inline-flex items-center gap-2"
                >
                  {label}
                  <svg
                    className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Studio */}
          <div>
            <h5 className="text-champagne font-sans text-[10px] tracking-[0.3em] uppercase mb-6">
              Studio
            </h5>
            <p className="text-cream-muted font-sans text-sm leading-relaxed">
              Robert M. Cain Architect
              <br />
              Atlanta, Georgia
              <br />
              United States
            </p>
          </div>

          {/* Press */}
          <div>
            <h5 className="text-champagne font-sans text-[10px] tracking-[0.3em] uppercase mb-6">
              Recognition
            </h5>
            <p className="text-cream-muted font-sans text-sm leading-relaxed">
              Featured in Dwell, Modern Atlanta,
              <br />
              AIA publications, and Green
              <br />
              Building Council honors.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="h-px w-full mb-8" style={{ background: 'rgba(201, 155, 106, 0.1)' }} />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-muted-dark text-[11px] font-sans tracking-[0.1em]">
            © {new Date().getFullYear()} Robert M. Cain Architect. All Rights Reserved.
          </span>
          <span className="text-muted-dark text-[11px] font-sans tracking-[0.1em]">
            Sustainable Architecture Since 1989
          </span>
        </div>
      </div>
    </footer>
  );
}
