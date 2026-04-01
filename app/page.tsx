/**
 * Homepage — Robert M. Cain Architect
 * Award-winning luxury scrollytelling experience.
 * Cinematic loader → Hero → About → Philosophy → Stats →
 * Portfolio (Horizontal) → Testimonials → Contact → CTA → Footer
 */
'use client';

import { useState, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import PageLoader from '@/components/PageLoader';
import SplineHero from '@/components/SplineHero';
import HeroContent from '@/components/HeroContent';
import AboutSection from '@/components/AboutSection';
import PhilosophySection from '@/components/PhilosophySection';
import StatsCounter from '@/components/StatsCounter';
import FeaturedProperties from '@/components/FeaturedProperties';
import TestimonialMarquee from '@/components/TestimonialMarquee';
import ContactSection from '@/components/ContactSection';
import CTABand from '@/components/CTABand';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [isSceneLoaded, setIsSceneLoaded] = useState(false);
  const [isLoaderDone, setIsLoaderDone] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setIsLoaderDone(true);
  }, []);

  return (
    <>
      {/* ═══ Cinematic Page Loader ═══ */}
      <PageLoader onComplete={handleLoaderComplete} />

      <main className="relative" style={{ zIndex: 1 }}>
        {/* ═══ Navigation ═══ */}
        <Navbar />

        {/* ═══ Hero Section — Full Viewport ═══ */}
        <section className="relative h-screen w-full overflow-hidden" id="hero" style={{ zIndex: 0, backgroundColor: '#0A0A0A' }}>
          <SplineHero onSceneLoad={() => setIsSceneLoaded(true)} />
          <HeroContent isSceneLoaded={isSceneLoaded || isLoaderDone} />
        </section>

        {/* ═══ About Section — Brand Story ═══ */}
        <AboutSection />

        {/* ═══ Philosophy — Design Process ═══ */}
        <PhilosophySection />

        {/* ═══ Stats Counter — Achievements ═══ */}
        <StatsCounter />

        {/* ═══ Featured Properties — Horizontal Scroll Portfolio ═══ */}
        <FeaturedProperties />

        {/* ═══ Testimonial Marquee — Social Proof ═══ */}
        <TestimonialMarquee />

        {/* ═══ Contact Section — Full Form ═══ */}
        <ContactSection />

        {/* ═══ CTA Band — Pre-Footer ═══ */}
        <CTABand />

        {/* ═══ Footer — Editorial Multi-Column ═══ */}
        <Footer />
      </main>
    </>
  );
}
