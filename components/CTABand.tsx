/**
 * CTABand — Dramatic Pre-Footer Call-to-Action
 * Full-width dark band with big serif heading and single button.
 * Subtle champagne glow background.
 */
'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

export default function CTABand() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-cta-band="heading"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 50, opacity: 0, duration: 1.2, ease: 'power3.out',
      });

      gsap.from('[data-cta-band="button"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3,
      });

      gsap.from('[data-cta-band="line"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        scaleX: 0, duration: 1.2, ease: 'power3.inOut', delay: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-44 overflow-hidden"
    >
      {/* Subtle glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full opacity-[0.04]"
          style={{
            background: 'radial-gradient(ellipse, var(--color-champagne) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="luxury-container relative text-center">
        {/* Decorative line */}
        <div
          data-cta-band="line"
          className="w-20 h-px mx-auto mb-12 origin-center"
          style={{ background: 'var(--color-champagne)' }}
        />

        {/* Heading */}
        <h2
          data-cta-band="heading"
          className="font-serif text-cream mb-10 max-w-4xl mx-auto"
          style={{
            fontSize: 'clamp(2rem, 5vw, 4.5rem)',
            lineHeight: 1.15,
          }}
        >
          Ready to Build
          <br />
          <span className="text-gradient-gold italic font-display">Your Legacy?</span>
        </h2>

        {/* CTA Button */}
        <div data-cta-band="button">
          <button
            onClick={() => {
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative inline-flex items-center gap-4 px-12 py-4 bg-champagne text-midnight font-sans text-[11px] tracking-[0.3em] uppercase font-medium hover:bg-champagne-light transition-all duration-700 cursor-pointer overflow-hidden"
          >
            <span className="relative z-10">Start a Conversation</span>
            <svg className="w-4 h-4 relative z-10 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
            {/* Hover shine sweep */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </button>
        </div>
      </div>
    </section>
  );
}
