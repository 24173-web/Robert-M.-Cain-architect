/**
 * PageLoader — Cinematic Branded Preloader
 * Full-screen black overlay with wordmark reveal.
 * Fades out after a short duration to reveal the hero.
 * Ties into Spline lazy-load timing so the user never sees a blank bg.
 */
'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

interface PageLoaderProps {
  onComplete: () => void;
}

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setIsDone(true);
        onComplete();
      },
    });

    // 1. Fade in the wordmark
    tl.fromTo('[data-loader="line"]',
      { scaleX: 0 },
      { scaleX: 1, duration: 0.8, ease: 'power3.inOut' },
      0.3
    )
    .fromTo('[data-loader="name"]',
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
      0.5
    )
    .fromTo('[data-loader="title"]',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
      0.8
    )
    // 2. Hold for a beat
    .to({}, { duration: 0.6 })
    // 3. Fade everything out and slide the curtain up
    .to('[data-loader="content"]', {
      y: -30,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.in',
    })
    .to(loaderRef.current, {
      yPercent: -100,
      duration: 0.8,
      ease: 'power4.inOut',
    }, '-=0.2');

    return () => { tl.kill(); };
  }, [onComplete]);

  if (isDone) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[99999] flex items-center justify-center"
      style={{ backgroundColor: '#050505' }}
    >
      <div data-loader="content" className="flex flex-col items-center gap-4">
        {/* Top line */}
        <div
          data-loader="line"
          className="w-12 h-px origin-center"
          style={{ background: 'var(--color-champagne)' }}
        />

        {/* Wordmark */}
        <h2
          data-loader="name"
          className="font-serif text-cream text-3xl md:text-5xl tracking-wide"
          style={{ opacity: 0 }}
        >
          Robert M. Cain
        </h2>

        {/* Title */}
        <span
          data-loader="title"
          className="text-champagne font-sans text-[10px] md:text-xs tracking-[0.5em] uppercase"
          style={{ opacity: 0 }}
        >
          Architect
        </span>
      </div>
    </div>
  );
}
