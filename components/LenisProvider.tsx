/**
 * LenisProvider — Buttery smooth scrolling
 * Initializes Lenis and syncs with GSAP ScrollTrigger.
 *
 * Performance tuned:
 * - Optimal lerp/duration values for responsive feel
 * - Proper GSAP ticker sync (no double-RAF)
 * - lagSmoothing(0) prevents GSAP from artificially throttling
 * - autoRaf: false ensures single RAF pipeline via GSAP ticker
 */
'use client';

import { useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from '@/lib/gsap';

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  // Stable RAF callback — syncs Lenis with GSAP's ticker (single RAF loop)
  const rafCallback = useCallback((time: number) => {
    lenisRef.current?.raf(time * 1000);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      // ── Tuned for zero-lag, premium feel ──
      lerp: 0.1,               // Faster interpolation = more responsive
      duration: 1.2,            // Smooth duration for wheel events
      smoothWheel: true,
      wheelMultiplier: 0.8,     // Slightly reduced to prevent overshoot
      touchMultiplier: 1.5,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      syncTouch: false,         // Native touch is already smooth; syncing adds overhead
      autoRaf: false,           // CRITICAL: Let GSAP ticker drive the RAF, not Lenis independently
    });

    lenisRef.current = lenis;

    // Sync with ScrollTrigger on every scroll emission
    lenis.on('scroll', ScrollTrigger.update);

    // Single RAF pipeline: GSAP ticker → Lenis update → ScrollTrigger update
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0); // Disable GSAP's built-in lag smoothing (causes stutter)

    // Delayed refresh to let DOM settle
    const rafRefresh = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafRefresh);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [rafCallback]);

  return <>{children}</>;
}
