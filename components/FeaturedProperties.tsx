/**
 * FeaturedProperties — Horizontal Scroll Portfolio Gallery
 * Cinematic horizontal scroll with large images, parallax effect,
 * and elegant hover reveals. Award-winning pattern.
 */
'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';

interface Project {
  title: string;
  category: string;
  location: string;
  image: string;
  year: string;
}

const projects: Project[] = [
  {
    title: 'RainShine House',
    category: 'Residential — LEED Platinum',
    location: 'Decatur, Georgia',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=90',
    year: '2009',
  },
  {
    title: 'St. John House',
    category: 'Residential — Modern',
    location: 'Atlanta, Georgia',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=90',
    year: '2015',
  },
  {
    title: 'Early Branch Farmhouse',
    category: 'Residential — Vernacular',
    location: 'Early Branch, SC',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=90',
    year: '2018',
  },
  {
    title: 'Midtown Loft',
    category: 'Commercial — Adaptive Reuse',
    location: 'Atlanta, Georgia',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=90',
    year: '2021',
  },
];

export default function FeaturedProperties() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Section label + heading
      gsap.from('[data-portfolio="label"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
      });

      gsap.from('[data-portfolio="heading"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.1,
      });

      // Horizontal scroll pinned section
      if (trackRef.current) {
        const scrollWidth = trackRef.current.scrollWidth - window.innerWidth;

        gsap.to(trackRef.current, {
          x: -scrollWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${scrollWidth}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Parallax on each image inside cards
        const cards = trackRef.current.querySelectorAll('[data-portfolio="card"]');
        cards.forEach((card) => {
          const img = card.querySelector('[data-portfolio="card-img"]');
          if (img) {
            gsap.fromTo(img,
              { x: -40 },
              {
                x: 40,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: gsap.getById?.('portfolio-scroll') || undefined,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              }
            );
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="portfolio" className="relative overflow-hidden" style={{ backgroundColor: 'var(--color-midnight)' }}>
      {/* Header — above the horizontal scroll */}
      <div className="luxury-container pt-32 md:pt-40 pb-16 md:pb-20">
        {/* Section Label */}
        <div data-portfolio="label" className="mb-6">
          <span className="text-champagne font-sans text-xs tracking-[0.4em] uppercase">
            03 — Selected Work
          </span>
        </div>

        {/* Section Heading */}
        <div data-portfolio="heading" className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h2 className="font-serif text-cream max-w-3xl">
            Featured
            <br />
            <span className="text-gradient-gold italic font-display">Projects</span>
          </h2>

          <p className="text-muted font-sans text-sm max-w-sm leading-relaxed">
            A curated selection from three decades of award-winning residential and commercial work.
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div ref={trackRef} className="flex gap-8 pl-[clamp(1.5rem,4vw,4rem)] pr-[30vw] pb-32 will-change-transform">
        {projects.map((project, i) => (
          <div
            key={i}
            data-portfolio="card"
            className="group shrink-0 cursor-pointer relative"
            style={{ width: 'clamp(320px, 42vw, 600px)' }}
          >
            {/* Image Container */}
            <div className="relative overflow-hidden mb-6" style={{ height: 'clamp(400px, 60vh, 700px)' }}>
              <div
                data-portfolio="card-img"
                className="absolute inset-[-15%] w-[130%] h-[130%]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/10 to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-700" />

              {/* Year badge */}
              <div className="absolute top-8 right-8 z-10">
                <span className="text-cream/40 font-sans text-xs tracking-[0.2em] group-hover:text-cream/70 transition-colors duration-500">
                  {project.year}
                </span>
              </div>

              {/* View Project — appears on hover */}
              <div className="absolute bottom-8 left-8 z-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <div className="border border-cream/30 px-6 py-2.5 backdrop-blur-sm">
                  <span className="text-cream font-sans text-[10px] tracking-[0.25em] uppercase">
                    View Project
                  </span>
                </div>
              </div>
            </div>

            {/* Card Info */}
            <div className="space-y-2 pl-1">
              <span className="text-champagne/60 font-sans text-[10px] tracking-[0.3em] uppercase block group-hover:text-champagne transition-colors duration-500">
                {project.category}
              </span>
              <h3 className="font-serif text-cream text-2xl md:text-3xl group-hover:text-champagne transition-colors duration-500">
                {project.title}
              </h3>
              <p className="text-muted font-sans text-sm">
                {project.location}
              </p>
            </div>

            {/* Bottom accent line */}
            <div className="mt-6 w-0 h-px bg-champagne transition-all duration-700 group-hover:w-full" />
          </div>
        ))}
      </div>
    </section>
  );
}
