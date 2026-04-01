/**
 * StatsCounter — Animated Achievement Counters
 * Numbers count up when scrolled into view using GSAP.
 * Gold accent numbers with cream labels.
 */
'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const stats: Stat[] = [
  { value: 100, suffix: '+', label: 'Design Awards', prefix: '' },
  { value: 35, suffix: '+', label: 'Years of Practice', prefix: '' },
  { value: 200, suffix: '+', label: 'Projects Completed', prefix: '' },
  { value: 1, suffix: 'st', label: 'LEED Platinum Home in Georgia', prefix: '' },
];

export default function StatsCounter() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Animate section label
      gsap.from('[data-stats="label"]', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      // Animate the divider line
      gsap.from('[data-stats="divider-top"]', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        scaleX: 0,
        duration: 1.2,
        ease: 'power3.inOut',
      });

      // Animate each stat counter
      const counters = sectionRef.current?.querySelectorAll('[data-stat-value]');
      counters?.forEach((counter, i) => {
        const target = parseInt(counter.getAttribute('data-stat-value') || '0');

        // Create a proxy object for GSAP to tween
        const obj = { value: 0 };

        gsap.to(obj, {
          value: target,
          duration: 2.5,
          ease: 'power2.out',
          delay: i * 0.15,
          scrollTrigger: {
            trigger: counter,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          onUpdate: () => {
            counter.textContent = Math.round(obj.value).toString();
          },
        });
      });

      // Animate stat containers with stagger
      gsap.from('[data-stats="item"]', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="stats" className="relative section-padding">
      <div className="luxury-container">
        {/* Section Label */}
        <div data-stats="label" className="mb-16 text-center">
          <span className="text-champagne font-sans text-xs tracking-[0.4em] uppercase">
            02 — Recognition
          </span>
        </div>

        {/* Top Divider */}
        <div
          data-stats="divider-top"
          className="h-px w-full mb-16 origin-left"
          style={{
            background: 'linear-gradient(90deg, transparent, var(--color-champagne), transparent)',
          }}
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map(({ value, suffix, label, prefix }, i) => (
            <div
              key={i}
              data-stats="item"
              className="flex flex-col items-center text-center group"
            >
              {/* Number */}
              <div className="flex items-baseline gap-1 mb-4">
                {prefix && (
                  <span className="text-champagne font-serif text-3xl md:text-4xl">
                    {prefix}
                  </span>
                )}
                <span
                  data-stat-value={value}
                  className="text-gradient-gold font-serif text-5xl md:text-7xl lg:text-8xl font-normal tracking-tight"
                >
                  0
                </span>
                <span className="text-champagne font-serif text-2xl md:text-4xl">
                  {suffix}
                </span>
              </div>

              {/* Label */}
              <span className="text-muted font-sans text-xs md:text-sm tracking-[0.15em] uppercase max-w-[200px]">
                {label}
              </span>

              {/* Underline accent */}
              <div className="w-8 h-px bg-champagne/30 mt-4 transition-all duration-500 group-hover:w-16 group-hover:bg-champagne" />
            </div>
          ))}
        </div>

        {/* Bottom Divider */}
        <div
          className="h-px w-full mt-16"
          style={{
            background: 'linear-gradient(90deg, transparent, var(--color-champagne), transparent)',
          }}
        />
      </div>
    </section>
  );
}
