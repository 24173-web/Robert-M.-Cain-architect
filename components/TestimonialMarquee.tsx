/**
 * TestimonialMarquee — Infinite Scrolling Testimonials
 * Auto-scrolling horizontal strip with client quotes.
 * Pauses on hover. Gold dot dividers between items.
 */
'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

const testimonials = [
  {
    quote: 'If there\'s a house that could save the world, it\'s the RainShine.',
    author: 'Elayne DeLeo',
    source: 'Modern Atlanta',
  },
  {
    quote: 'A master of sustainable luxury — every space feels alive.',
    author: 'AIA Georgia',
    source: 'Design Awards',
  },
  {
    quote: 'Architecture that seems to breathe with the landscape around it.',
    author: 'Dwell Magazine',
    source: 'Feature Profile',
  },
  {
    quote: 'Robert Cain\'s work proves sustainability and beauty are one.',
    author: 'Green Building Council',
    source: 'LEED Recognition',
  },
  {
    quote: 'Spaces that transcend shelter and become experiences.',
    author: 'Atlanta Homes',
    source: 'Annual Review',
  },
];

// Duplicate for seamless infinite loop
const allItems = [...testimonials, ...testimonials];

export default function TestimonialMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(() => {
    // Section fade-in
    gsap.from(sectionRef.current, {
      scrollTrigger: { trigger: sectionRef.current, start: 'top 90%' },
      opacity: 0, duration: 1, ease: 'power3.out',
    });

    // Infinite marquee
    if (trackRef.current) {
      const totalWidth = trackRef.current.scrollWidth / 2;

      tweenRef.current = gsap.to(trackRef.current, {
        x: -totalWidth,
        duration: 40,
        ease: 'none',
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x: number) => x % totalWidth),
        },
      });
    }
  }, { scope: sectionRef });

  const handleMouseEnter = () => { tweenRef.current?.timeScale(0.2); };
  const handleMouseLeave = () => { tweenRef.current?.timeScale(1); };

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top divider */}
      <div className="h-px w-full mb-16 md:mb-24"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201, 155, 106, 0.3), transparent)' }}
      />

      {/* Marquee Track */}
      <div className="relative">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, var(--color-midnight), transparent)' }}
        />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, var(--color-midnight), transparent)' }}
        />

        <div ref={trackRef} className="flex items-center gap-0 whitespace-nowrap will-change-transform">
          {allItems.map((item, i) => (
            <div key={i} className="flex items-center shrink-0">
              {/* Quote */}
              <div className="px-8 md:px-12 shrink-0">
                <p className="font-display text-cream/80 text-lg md:text-2xl italic whitespace-nowrap">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <span className="block mt-2 text-champagne/60 font-sans text-[10px] tracking-[0.2em] uppercase whitespace-nowrap">
                  {item.author} — {item.source}
                </span>
              </div>

              {/* Gold dot divider */}
              <div className="w-1.5 h-1.5 rounded-full bg-champagne/40 shrink-0 mx-4" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="h-px w-full mt-16 md:mt-24"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201, 155, 106, 0.3), transparent)' }}
      />
    </section>
  );
}
