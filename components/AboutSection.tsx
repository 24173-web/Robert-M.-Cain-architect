/**
 * AboutSection — Premium Brand Story
 * Clean editorial layout with scroll-triggered reveals.
 * Slimmed down for premium impact.
 */
'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-about="label"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
      });

      gsap.from('[data-about="heading"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.2,
      });

      gsap.from('[data-about="image"]', {
        scrollTrigger: { trigger: '[data-about="image"]', start: 'top 80%' },
        y: 80, opacity: 0, scale: 0.95, duration: 1.4, ease: 'power3.out',
      });

      gsap.from('[data-about="text"]', {
        scrollTrigger: { trigger: '[data-about="text"]', start: 'top 85%' },
        y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.15,
      });

      gsap.from('[data-about="quote"]', {
        scrollTrigger: { trigger: '[data-about="quote"]', start: 'top 80%' },
        y: 30, opacity: 0, duration: 1.2, ease: 'power3.out',
      });

      // Parallax on image
      gsap.to('[data-about="image-inner"]', {
        scrollTrigger: {
          trigger: '[data-about="image"]',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
        y: -60,
        ease: 'none',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="about" className="relative section-padding overflow-hidden">
      <div className="luxury-container">
        {/* Section Label */}
        <div data-about="label" className="mb-6">
          <span className="text-champagne font-sans text-xs tracking-[0.4em] uppercase">
            01 — About
          </span>
        </div>

        {/* Heading */}
        <h2 data-about="heading" className="font-serif text-cream mb-20 md:mb-28 max-w-4xl">
          Where Vision Meets
          <br />
          <span className="text-gradient-gold italic font-display">Sustainable Design</span>
        </h2>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — Image */}
          <div data-about="image" className="relative aspect-[4/5] overflow-hidden group">
            <div data-about="image-inner" className="absolute inset-[-10%] w-[120%] h-[120%]" style={{ willChange: 'transform', contain: 'layout' }}>
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=90"
                alt="Modern sustainable architecture — RainShine House"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 z-10">
              <span className="text-xs text-champagne font-sans tracking-[0.2em] uppercase">
                LEED Platinum Certified
              </span>
            </div>
          </div>

          {/* Right — Text Content */}
          <div className="flex flex-col gap-8 lg:pt-12">
            <p data-about="text" className="body-text">
              Founded in 1989, Robert M. Cain Architect has become Atlanta&apos;s most
              acclaimed practice — seamlessly blending contemporary design with
              environmental stewardship across over 200 projects.
            </p>

            <p data-about="text" className="body-text">
              From the iconic RainShine House, Georgia&apos;s first LEED Platinum
              home, to cutting-edge commercial spaces, our work has earned over
              100 design awards and redefined what sustainable architecture can be.
            </p>

            {/* Testimonial Quote */}
            <blockquote data-about="quote" className="mt-6 pl-8 border-l-2 border-champagne/40">
              <p className="font-display text-xl md:text-2xl text-cream italic leading-relaxed mb-4">
                &ldquo;If there&apos;s a house that could save the world, it&apos;s the RainShine.
                Every house should be built this way.&rdquo;
              </p>
              <footer className="text-muted text-sm font-sans tracking-wide">
                <span className="text-champagne">Elayne DeLeo</span> — Modern Atlanta
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
