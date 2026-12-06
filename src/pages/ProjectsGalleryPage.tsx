import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FolderLock,
  Info,
  Maximize2,
  X,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GalleryCategory,
  ILLUSTRATIVE_GALLERY,
} from '../data/siteData';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function ProjectsGalleryPage() {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? ILLUSTRATIVE_GALLERY
      : ILLUSTRATIVE_GALLERY.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') prevLightbox();
      else if (e.key === 'ArrowRight') nextLightbox();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, closeLightbox, prevLightbox, nextLightbox]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextLightbox();
      else prevLightbox();
    }
    touchStartX.current = null;
  };

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      <PageHeader
        kicker="Visual Reference & Portfolio Readiness"
        title="Projects and Gallery"
        description="Explore illustrative Ghanaian construction and architectural scenes across residential, commercial, foundation, and civil infrastructure categories."
        currentPageLabel="Projects and Gallery"
        ctaLabel="Discuss Your Project"
        ctaRoute="/quote"
      />

      {/* Illustrative Reference Gallery */}
      <section className="bg-[#F7F5F0] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 bg-white border border-[#D6BE9C] p-4 sm:p-5 mb-8 text-xs sm:text-sm text-[#212825]">
            <Info className="w-5 h-5 text-[#C76B39] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Illustrative Reference Gallery:</strong> The photographs displayed below are educational visual illustrations representing Ghanaian construction environments and architectural styles. They are not presented as completed LANDROCKS projects, personnel, or company-owned machinery.
            </p>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter gallery by category">
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#212825] text-white border-[#212825]'
                      : 'bg-white text-[#212825]/80 border-[#212825]/15 hover:border-[#C76B39]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Masonry-style Columns */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="break-inside-avoid bg-white border border-[#212825]/15 overflow-hidden group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative w-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C76B39]"
                  aria-label={`View full screen: ${item.title}`}
                >
                  <div className={`${item.aspectClass} overflow-hidden bg-[#212825]`}>
                    <SafeImage
                      src={item.image.src}
                      alt={item.image.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute top-3 right-3 w-9 h-9 bg-[#212825]/85 text-white flex items-center justify-center opacity-90 group-hover:bg-[#C76B39] transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-[#C76B39] font-semibold">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#212825]/60 font-medium">{item.locationContext}</span>
                  </div>
                  <h2 className="mt-2 font-[Montserrat] text-base font-bold text-[#212825]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-[#212825]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Verified Portfolio Holding Section */}
      <section className="bg-white py-14 lg:py-20 border-t border-[#212825]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#212825] text-white p-8 sm:p-12 blueprint-grid grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D6BE9C]">
                <FolderLock className="w-4 h-4 text-[#C76B39]" />
                <span>Verified Company Portfolio — Unpublished Pending Owner Assets</span>
              </div>
              <h2 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-white">
                Genuine LANDROCKS Project Portfolio Ready for Publication
              </h2>
              <p className="text-sm text-white/80 leading-relaxed max-w-2xl">
                In line with our strict no-fabrication policy, this dedicated corporate portfolio section remains intentionally unpublished until Landrocks supplies verified project photographs, client permissions, and authentic site descriptions.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => navigate('/quote')}
                className="px-6 py-3.5 text-sm font-semibold bg-[#C76B39] text-white hover:bg-[#b55e2f] transition-colors cursor-pointer whitespace-nowrap"
              >
                Submit a Project Enquiry
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Viewer */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex flex-col justify-between p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center justify-between text-white">
            <div className="text-xs text-white/75 tabular-nums">
              <span>{activeLightboxItem.category}</span>
              <span className="mx-2">·</span>
              <span>
                {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
              </span>
            </div>
            <button
              type="button"
              onClick={closeLightbox}
              className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-[#C76B39] text-white transition-colors cursor-pointer"
              aria-label="Close image viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={prevLightbox}
              className="hidden sm:flex absolute left-2 w-11 h-11 items-center justify-center bg-black/60 border border-white/20 text-white hover:bg-[#C76B39] transition-colors cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={activeLightboxItem.image.src}
              alt={activeLightboxItem.image.alt}
              referrerPolicy="no-referrer"
              className="max-h-[72vh] max-w-full object-contain border border-white/15"
            />

            <button
              type="button"
              onClick={nextLightbox}
              className="hidden sm:flex absolute right-2 w-11 h-11 items-center justify-center bg-black/60 border border-white/20 text-white hover:bg-[#C76B39] transition-colors cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="max-w-3xl mx-auto text-center text-white space-y-1">
            <h3 className="font-[Montserrat] text-base sm:text-lg font-bold">
              {activeLightboxItem.title}
            </h3>
            <p className="text-xs sm:text-sm text-white/75">
              {activeLightboxItem.description} ({activeLightboxItem.locationContext})
            </p>
            <div className="flex sm:hidden items-center justify-center gap-4 pt-3">
              <button
                type="button"
                onClick={prevLightbox}
                className="px-4 py-2 text-xs bg-white/10 text-white"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={nextLightbox}
                className="px-4 py-2 text-xs bg-white/10 text-white"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
