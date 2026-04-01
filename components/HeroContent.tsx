/**
 * HeroContent — Minimal Premium Hero Overlay
 * Clean, cinematic first impression.
 * Just the essentials: name, tagline, scroll cue.
 */
'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

interface HeroContentProps {
  isSceneLoaded: boolean;
}

export default function HeroContent({ isSceneLoaded }: HeroContentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useGSAP(() => {
    if (!isSceneLoaded || hasAnimated.current) return;
    hasAnimated.current = true;

    const allElements = containerRef.current?.querySelectorAll('[data-hero]');
    if (allElements) {
      gsap.set(allElements, { visibility: 'visible' });
    }

    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo('[data-hero="subtitle"]',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    .fromTo('[data-hero="title"]',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo('[data-hero="tagline"]',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo('[data-hero="divider"]',
      { scaleX: 0 },
      { scaleX: 1, duration: 1, ease: 'power3.inOut' },
      '-=0.4'
    )
    .fromTo('[data-hero="cta"]',
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('[data-hero="scroll"]',
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: 'power3.out' },
      '-=0.3'
    );
  }, { scope: containerRef, dependencies: [isSceneLoaded] });

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"
    >
      {/* Center Content */}
      <div className="text-center px-6 max-w-5xl mx-auto">
        {/* Subtitle */}
        <p
          data-hero="subtitle"
          className="font-sans text-champagne text-[10px] md:text-xs tracking-[0.5em] uppercase mb-6 md:mb-8"
          style={{ visibility: 'hidden' }}
        >
          Award-Winning Architecture &bull; Atlanta
        </p>

        {/* Main Title */}
        <h1
          data-hero="title"
          className="font-serif text-cream mb-4 md:mb-6"
          style={{
            fontSize: 'clamp(3rem, 9vw, 8rem)',
            lineHeight: 0.9,
            letterSpacing: '-0.03em',
            visibility: 'hidden',
          }}
        >
          Robert M. Cain
        </h1>

        {/* Tagline */}
        <p
          data-hero="tagline"
          className="font-display text-cream-muted/70 text-base md:text-xl lg:text-2xl italic font-light tracking-wide mb-8 md:mb-10"
          style={{ visibility: 'hidden' }}
        >
          Elevating Sustainable Architecture
        </p>

        {/* Divider */}
        <div
          data-hero="divider"
          className="w-16 h-px mx-auto mb-8 md:mb-10 origin-center"
          style={{
            background: 'linear-gradient(90deg, transparent, var(--color-champagne), transparent)',
            visibility: 'hidden',
          }}
        />

        {/* CTA */}
        <div data-hero="cta" className="pointer-events-auto" style={{ visibility: 'hidden' }}>
          <button
            onClick={() => {
              document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative inline-flex items-center gap-3 px-10 py-3.5 border border-champagne/30 text-champagne text-[10px] md:text-xs tracking-[0.3em] uppercase font-sans hover:bg-champagne/10 transition-all duration-700 cursor-pointer"
          >
            <span className="relative z-10">Explore Our Work</span>
            <svg className="w-3.5 h-3.5 relative z-10 transition-transform duration-700 group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        data-hero="scroll"
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-auto cursor-pointer"
        style={{ visibility: 'hidden' }}
        onClick={() => {
          document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="text-muted/50 text-[9px] tracking-[0.4em] uppercase font-sans">
          Scroll
        </span>
        <div className="w-px h-10 relative overflow-hidden">
          <div
            className="w-full h-full bg-champagne/30"
            style={{ animation: 'scroll-hint 2.5s ease-in-out infinite' }}
          />
        </div>
      </div>
    </div>
  );
}
