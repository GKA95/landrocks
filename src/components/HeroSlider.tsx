import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Phone, Play } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { HERO_SLIDES } from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { SafeImage } from './SafeImage';

export function HeroSlider() {
  const { navigate } = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReduced) return;

    const timer = window.setInterval(nextSlide, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative w-full min-h-[540px] lg:min-h-[640px] bg-[#212825] overflow-hidden select-none"
      aria-roledescription="carousel"
      aria-label="LANDROCKS Construction Highlights"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          aria-hidden={idx !== activeIndex}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === activeIndex ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
          }`}
        >
          <SafeImage
            src={slide.image.src}
            alt={slide.image.alt}
            loading={idx === 0 ? 'eager' : 'lazy'}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#212825]/92 via-[#212825]/72 to-[#212825]/35" />
          <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />
        </div>
      ))}

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:py-24 min-h-[540px] lg:min-h-[640px] flex flex-col justify-between">
        {/* Top Context Strip inside Hero */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 text-xs text-white/85">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#D6BE9C]">{currentSlide.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>{COMPANY_CONFIG.listedAddress}, Accra</span>
          </div>
          <a
            href={COMPANY_CONFIG.telephoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#D6BE9C] transition-colors tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#C76B39]" />
            {COMPANY_CONFIG.telephoneDisplay}
          </a>
        </div>

        {/* Main Hero Copy & CTAs */}
        <div className="my-auto py-8 max-w-3xl">
          <div className="w-16 h-0.5 bg-[#C76B39] mb-6 animate-blueprint-line" />
          <h1 className="font-[Montserrat] text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.1] tracking-tight">
            {currentSlide.headline}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/88 max-w-2xl leading-relaxed">
            {currentSlide.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate('/quote')}
              className="px-6 py-3.5 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer whitespace-nowrap"
            >
              Request a Quotation
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-6 py-3.5 text-sm font-semibold bg-white text-[#212825] hover:bg-[#F7F5F0] transition-colors cursor-pointer whitespace-nowrap"
            >
              Discuss Your Project
            </button>

            <button
              type="button"
              onClick={() => navigate('/services')}
              className="px-6 py-3.5 text-sm font-semibold border border-white/40 text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              Explore Our Services
            </button>
          </div>

          <p className="mt-5 text-xs text-[#D6BE9C]/90">
            Illustrative Ghanaian construction photography · Demonstration preview for {COMPANY_CONFIG.brandName}
          </p>
        </div>

        {/* Bottom Slider Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/15">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose hero slide">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Slide ${idx + 1}: ${slide.headline}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-10 bg-[#C76B39]'
                    : 'w-4 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
            <span className="ml-2 text-xs font-medium text-white/75 tabular-nums">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex items-center justify-center w-10 h-10 border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={isPaused ? 'Play hero slider' : 'Pause hero slider'}
              title={isPaused ? 'Play slideshow' : 'Pause slideshow'}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={prevSlide}
              className="inline-flex items-center justify-center w-10 h-10 border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="inline-flex items-center justify-center w-10 h-10 border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
