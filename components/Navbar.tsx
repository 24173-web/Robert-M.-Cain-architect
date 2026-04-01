/**
 * Navbar — Luxury Navigation
 * Fixed top bar that transitions from transparent to glass blur on scroll.
 * 
 * Performance:
 * - Uses RAF-throttled scroll listener (no state updates on every pixel)
 * - CSS transitions handle visual changes (no JS paint)
 * - will-change for GPU compositing
 */
'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import MagneticButton from './MagneticButton';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Recognition', href: '#stats' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const ticking = useRef(false);

  // RAF-throttled scroll listener — fires at most once per frame
  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const isScrolled = window.scrollY > 80;
        if (isScrolled !== scrolledRef.current) {
          scrolledRef.current = isScrolled;
          setScrolled(isScrolled);
        }
        ticking.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = useCallback((href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 transition-all duration-500 ${scrolled ? 'nav-scrolled' : 'nav-transparent'}`}
        style={{
          zIndex: 9999,
          willChange: 'background-color',
          contain: 'layout style',
          isolation: 'isolate',
        }}
      >
        <div className="luxury-container flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <MagneticButton strength={0.2} className="cursor-pointer">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex flex-col"
            >
              <span className="font-serif text-xl md:text-2xl text-cream tracking-wide">
                Robert M. Cain
              </span>
              <span className="text-[10px] md:text-xs text-champagne tracking-[0.35em] uppercase font-sans font-light">
                Architect
              </span>
            </a>
          </MagneticButton>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map(({ label, href }) => (
              <MagneticButton key={label} strength={0.25}>
                <button
                  onClick={() => scrollToSection(href)}
                  className="relative text-sm text-cream-muted font-sans font-light tracking-[0.15em] uppercase hover:text-champagne transition-colors duration-300 group cursor-pointer"
                >
                  {label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-champagne transition-all duration-500 group-hover:w-full" />
                </button>
              </MagneticButton>
            ))}

            {/* CTA Button */}
            <MagneticButton strength={0.3}>
              <button
                onClick={() => scrollToSection('#contact')}
                className="px-6 py-2.5 border border-champagne/40 text-champagne text-xs tracking-[0.2em] uppercase font-sans hover:bg-champagne hover:text-midnight transition-all duration-500 cursor-pointer"
              >
                Get in Touch
              </button>
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 cursor-pointer z-50 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px bg-cream transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[4px]' : ''}`} />
            <span className={`block w-6 h-px bg-cream transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-cream transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[4px]' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-700 md:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          backgroundColor: 'rgba(10, 10, 10, 0.97)',
          backdropFilter: 'blur(40px)',
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-10">
          {navLinks.map(({ label, href }, i) => (
            <button
              key={label}
              onClick={() => scrollToSection(href)}
              className="font-serif text-4xl text-cream hover:text-champagne transition-colors duration-300 cursor-pointer"
              style={{
                transitionDelay: mobileOpen ? `${i * 100}ms` : '0ms',
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
