/**
 * PhilosophySection — Design Process Showcase
 * Three-step editorial layout: Listen → Design → Build
 * Large numbered steps with scroll-triggered reveals.
 */
'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

const steps = [
  {
    num: '01',
    title: 'Listen',
    desc: 'Every great project begins with understanding — the site, the light, the story of its inhabitants. We immerse ourselves before we ever draw a line.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Form follows intention. We craft spaces where sustainable innovation and timeless beauty are inseparable, using materials that honor their origins.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Precision in every detail. Our collaborative approach with master builders ensures each vision is realized with uncompromising craftsmanship.',
  },
];

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Section label
      gsap.from('[data-philosophy="label"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
      });

      // Heading
      gsap.from('[data-philosophy="heading"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 50, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.1,
      });

      // The connecting line grows
      gsap.from('[data-philosophy="line"]', {
        scrollTrigger: { trigger: '[data-philosophy="grid"]', start: 'top 80%' },
        scaleX: 0, duration: 1.5, ease: 'power3.inOut',
      });

      // Steps stagger in
      gsap.from('[data-philosophy="step"]', {
        scrollTrigger: { trigger: '[data-philosophy="grid"]', start: 'top 80%' },
        y: 60, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative section-padding overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-[0.025] pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-champagne) 0%, transparent 70%)' }}
      />

      <div className="luxury-container relative">
        {/* Label */}
        <div data-philosophy="label" className="mb-6 text-center">
          <span className="text-champagne font-sans text-xs tracking-[0.4em] uppercase">
            Our Approach
          </span>
        </div>

        {/* Heading */}
        <h2 data-philosophy="heading" className="font-serif text-cream text-center mb-24 md:mb-32 max-w-3xl mx-auto">
          A Process Rooted in
          <br />
          <span className="text-gradient-gold italic font-display">Intention</span>
        </h2>

        {/* Connecting Line */}
        <div data-philosophy="line" className="hidden lg:block h-px w-full origin-left mb-[-1px] relative z-10"
          style={{ background: 'linear-gradient(90deg, transparent, var(--color-champagne), transparent)' }}
        />

        {/* Steps Grid */}
        <div data-philosophy="grid" className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          {steps.map((step, i) => (
            <div
              key={i}
              data-philosophy="step"
              className="relative px-8 lg:px-12 py-12 lg:py-16 group"
              style={{
                borderLeft: i > 0 ? '1px solid rgba(201, 155, 106, 0.1)' : 'none',
              }}
            >
              {/* Number */}
              <span className="block font-serif text-6xl md:text-7xl text-champagne/10 mb-6 transition-colors duration-700 group-hover:text-champagne/25">
                {step.num}
              </span>

              {/* Title */}
              <h3 className="font-serif text-cream text-2xl md:text-3xl mb-4 group-hover:text-champagne transition-colors duration-500">
                {step.title}
              </h3>

              {/* Dot Accent */}
              <div className="w-1.5 h-1.5 rounded-full bg-champagne/40 mb-6 group-hover:bg-champagne transition-colors duration-500" />

              {/* Description */}
              <p className="text-muted font-sans text-sm leading-relaxed max-w-sm">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
