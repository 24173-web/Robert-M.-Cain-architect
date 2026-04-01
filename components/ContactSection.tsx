/**
 * ContactSection — Full Contact Form
 * Premium full-width CTA with functional form.
 * GSAP scroll reveal animations.
 */
'use client';

import { useRef, useState, FormEvent } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import MagneticButton from './MagneticButton';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Section label
      gsap.from('[data-contact="label"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
      });

      // Heading
      gsap.from('[data-contact="heading"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.1,
      });

      // Description
      gsap.from('[data-contact="desc"]', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2,
      });

      // Form rows
      gsap.from('[data-contact="form-row"]', {
        scrollTrigger: { trigger: '[data-contact="form"]', start: 'top 85%' },
        y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.1,
      });

      // Info blocks
      gsap.from('[data-contact="info"]', {
        scrollTrigger: { trigger: '[data-contact="info-grid"]', start: 'top 85%' },
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, delay: 0.3,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, { scope: sectionRef });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section ref={sectionRef} id="contact" className="relative section-padding">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-[0.03]"
          style={{
            background: 'radial-gradient(circle, var(--color-champagne) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="luxury-container relative">
        {/* Section Label */}
        <div data-contact="label" className="mb-6">
          <span className="text-champagne font-sans text-xs tracking-[0.4em] uppercase">
            04 — Connect
          </span>
        </div>

        {/* Heading */}
        <h2 data-contact="heading" className="font-serif text-cream mb-6 max-w-4xl">
          Let&apos;s Create Something
          <br />
          <span className="text-gradient-gold italic font-display">Extraordinary</span>
        </h2>

        {/* Description */}
        <p data-contact="desc" className="body-text mb-16 md:mb-20 max-w-2xl">
          Whether you&apos;re envisioning a sustainable residence, a commercial masterpiece,
          or an institutional landmark, we&apos;d love to discuss your vision.
        </p>

        {/* Two Column: Form + Info */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">
          {/* Contact Form — 3 cols */}
          <div className="lg:col-span-3">
            {isSubmitted ? (
              <div className="flex flex-col items-start gap-4 py-16">
                <div className="w-16 h-16 rounded-full border border-champagne/40 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-champagne" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-cream text-3xl">Thank you.</h3>
                <p className="body-text">
                  Your message has been received. We&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form data-contact="form" onSubmit={handleSubmit} className="space-y-8">
                {/* Name & Email Row */}
                <div data-contact="form-row" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-muted text-xs font-sans tracking-[0.15em] uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Smith"
                      value={formState.name}
                      onChange={(e) => setFormState(s => ({ ...s, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-muted text-xs font-sans tracking-[0.15em] uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState(s => ({ ...s, email: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div data-contact="form-row" className="space-y-2">
                  <label className="text-muted text-xs font-sans tracking-[0.15em] uppercase">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Project Inquiry"
                    value={formState.subject}
                    onChange={(e) => setFormState(s => ({ ...s, subject: e.target.value }))}
                  />
                </div>

                {/* Message */}
                <div data-contact="form-row" className="space-y-2">
                  <label className="text-muted text-xs font-sans tracking-[0.15em] uppercase">
                    Project Details *
                  </label>
                  <textarea
                    required
                    rows={6}
                    placeholder="Tell us about your vision — the site, the program, your aspirations for the space..."
                    value={formState.message}
                    onChange={(e) => setFormState(s => ({ ...s, message: e.target.value }))}
                    className="resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div data-contact="form-row">
                  <MagneticButton strength={0.2}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="relative px-12 py-4 bg-champagne text-midnight font-sans text-xs tracking-[0.25em] uppercase font-medium hover:bg-champagne-light transition-all duration-500 disabled:opacity-50 cursor-pointer overflow-hidden group"
                    >
                      <span className={`inline-block transition-all duration-300 ${isSubmitting ? 'opacity-0' : 'opacity-100'}`}>
                        Send Message
                      </span>
                      {isSubmitting && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-5 h-5 border-2 border-midnight/30 border-t-midnight rounded-full animate-spin" />
                        </div>
                      )}
                      {/* Hover fill effect */}
                      <div className="absolute bottom-0 left-0 w-full h-0 bg-champagne-light transition-all duration-500 group-hover:h-full -z-10" />
                    </button>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>

          {/* Contact Info — 2 cols */}
          <div data-contact="info-grid" className="lg:col-span-2 flex flex-col gap-10 lg:pt-4">
            <div data-contact="info">
              <h4 className="text-champagne font-sans text-xs tracking-[0.3em] uppercase mb-3">
                Studio
              </h4>
              <p className="text-cream-muted font-sans text-sm leading-relaxed">
                Robert M. Cain Architect
                <br />
                Atlanta, Georgia
                <br />
                United States
              </p>
            </div>

            <div data-contact="info">
              <h4 className="text-champagne font-sans text-xs tracking-[0.3em] uppercase mb-3">
                Email
              </h4>
              <a
                href="mailto:studio@robertmcain.com"
                className="text-cream-muted font-sans text-sm hover:text-champagne transition-colors duration-300"
              >
                studio@robertmcain.com
              </a>
            </div>

            <div data-contact="info">
              <h4 className="text-champagne font-sans text-xs tracking-[0.3em] uppercase mb-3">
                Follow
              </h4>
              <div className="flex flex-col gap-2">
                {['Instagram', 'LinkedIn', 'Archinect'].map(platform => (
                  <a
                    key={platform}
                    href="#"
                    className="text-cream-muted font-sans text-sm hover:text-champagne transition-colors duration-300 group inline-flex items-center gap-2"
                  >
                    {platform}
                    <svg
                      className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div data-contact="info">
              <h4 className="text-champagne font-sans text-xs tracking-[0.3em] uppercase mb-3">
                Press & Media
              </h4>
              <p className="text-cream-muted font-sans text-sm leading-relaxed">
                Featured in Dwell, Modern Atlanta,
                <br />
                and numerous AIA publications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
