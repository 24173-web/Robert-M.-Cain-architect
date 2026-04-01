/**
 * SplineHero — 3D Background (Non-Interactive)
 * 
 * Strategy:
 * 1. CSS gradient orbs visible INSTANTLY
 * 2. After 2s, lazy-loads Spline
 * 3. Invisible overlay blocks ALL mouse interaction
 * 4. If Spline fails → graceful fallback to CSS orbs
 */
'use client';

import { useState, useCallback, useEffect } from 'react';

interface SplineHeroProps {
  onSceneLoad?: () => void;
}

export default function SplineHero({ onSceneLoad }: SplineHeroProps) {
  const [shouldLoadSpline, setShouldLoadSpline] = useState(false);
  const [isSplineReady, setIsSplineReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [SplineComponent, setSplineComponent] = useState<React.ComponentType<{
    scene: string;
    onLoad?: () => void;
    style?: React.CSSProperties;
  }> | null>(null);

  // Suppress WebGL console noise
  useEffect(() => {
    const origError = console.error;
    const origWarn = console.warn;
    console.error = (...args: unknown[]) => {
      const msg = String(args[0] || '');
      if (msg.includes('THREE') || msg.includes('WebGL') || msg.includes('spline') || msg.includes('Spline') || msg.includes('division by zero')) return;
      origError.apply(console, args);
    };
    console.warn = (...args: unknown[]) => {
      const msg = String(args[0] || '');
      if (msg.includes('THREE') || msg.includes('WebGL') || msg.includes('spline') || msg.includes('Spline')) return;
      origWarn.apply(console, args);
    };
    return () => { console.error = origError; console.warn = origWarn; };
  }, []);

  // Catch ANY WebGL runtime error before it reaches Next.js error overlay
  useEffect(() => {
    const handleError = (e: ErrorEvent) => {
      if (e.message?.includes('WebGL') || e.message?.includes('webgl')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setLoadFailed(true);
        return false;
      }
    };
    const handleRejection = (e: PromiseRejectionEvent) => {
      const msg = String(e.reason?.message || e.reason || '');
      if (msg.includes('WebGL') || msg.includes('webgl')) {
        e.preventDefault();
        setLoadFailed(true);
      }
    };
    window.addEventListener('error', handleError, true); // capture phase
    window.addEventListener('unhandledrejection', handleRejection, true);
    return () => {
      window.removeEventListener('error', handleError, true);
      window.removeEventListener('unhandledrejection', handleRejection, true);
    };
  }, []);

  // Fire hero animations immediately
  useEffect(() => {
    const raf = requestAnimationFrame(() => onSceneLoad?.());
    return () => cancelAnimationFrame(raf);
  }, [onSceneLoad]);

  // Delay Spline load by 2s
  useEffect(() => {
    const timer = setTimeout(() => setShouldLoadSpline(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Dynamically import Spline (avoids SSR and catches import errors)
  useEffect(() => {
    if (!shouldLoadSpline || loadFailed) return;
    let cancelled = false;

    import('@splinetool/react-spline')
      .then((mod) => {
        if (!cancelled) setSplineComponent(() => mod.default);
      })
      .catch(() => {
        if (!cancelled) setLoadFailed(true);
      });

    return () => { cancelled = true; };
  }, [shouldLoadSpline, loadFailed]);

  // Give up after 15s
  useEffect(() => {
    if (!shouldLoadSpline) return;
    const t = setTimeout(() => { if (!isSplineReady) setLoadFailed(true); }, 15000);
    return () => clearTimeout(t);
  }, [shouldLoadSpline, isSplineReady]);

  const handleSplineLoad = useCallback(() => setIsSplineReady(true), []);

  return (
    <div className="absolute inset-0 w-full h-full" id="spline-hero-container">
      {/* Layer 1: CSS gradient orbs — ALWAYS visible */}
      <div className="absolute inset-0 w-full h-full bg-midnight overflow-hidden">
        <div className="hero-orb hero-orb-primary" />
        <div className="hero-orb hero-orb-secondary" />
        <div className="hero-orb hero-orb-tertiary" />
        <div className="hero-noise" />
      </div>

      {/* Layer 2: Spline 3D */}
      {SplineComponent && !loadFailed && (
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            opacity: isSplineReady ? 1 : 0,
            transition: 'opacity 1.5s ease-in-out',
            transform: 'translateZ(0)',
          }}
        >
          <SplineComponent
            scene="https://prod.spline.design/QNPxphKpjnHUk8lI/scene.splinecode"
            onLoad={handleSplineLoad}
            style={{
              width: '100%',
              height: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
            }}
          />
          {/* Invisible overlay — blocks ALL mouse interaction */}
          <div className="absolute inset-0 z-[2]" />
        </div>
      )}

      {/* Gradient overlay for text readability */}
      <div
        className="absolute inset-0 pointer-events-none z-[3]"
        style={{
          background: `linear-gradient(to bottom, 
            rgba(10, 10, 10, 0.4) 0%, 
            rgba(10, 10, 10, 0.15) 40%,
            rgba(10, 10, 10, 0.25) 60%,
            rgba(10, 10, 10, 0.9) 100%
          )`,
        }}
      />

      {/* Side vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-[3]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(10, 10, 10, 0.6) 100%)',
        }}
      />
    </div>
  );
}
