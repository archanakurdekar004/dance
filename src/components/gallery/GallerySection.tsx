"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from "lucide-react";
import { GalleryMediaItem } from "@/data/gallery";
import { backgroundConfig } from "@/data/backgrounds";

interface GallerySectionProps {
  items: GalleryMediaItem[];
  categories?: string[];
  /** Homepage mode shows a uniform-height horizontal sliding carousel without filters */
  isHomeTeaser?: boolean;
  initialCategory?: string;
}

export function GallerySection({
  items,
  categories = ["All"],
  isHomeTeaser = false,
  initialCategory = "All",
}: GallerySectionProps) {
  const resolvedInitial =
    categories.find(
      (c) => c.toLowerCase() === initialCategory.toLowerCase()
    ) ?? "All";

  const [activeCategory, setActiveCategory] = useState<string>(resolvedInitial);
  const [lightboxItem, setLightboxItem] = useState<GalleryMediaItem | null>(
    null
  );
  const trackRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const match = categories.find(
      (c) => c.toLowerCase() === initialCategory.toLowerCase()
    );
    if (match) {
      setActiveCategory(match);
    }
  }, [initialCategory, categories]);

  const displayedItems = isHomeTeaser
    ? items
    : activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  // Subtle automatic horizontal slide on homepage (respects reduced motion & hover/focus pause)
  useEffect(() => {
    if (!isHomeTeaser || displayedItems.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      const el = trackRef.current;
      if (!el || isPausedRef.current) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 340, behavior: "smooth" });
      }
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isHomeTeaser, displayedItems.length]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxItem) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxItem(null);
      if (e.key === "ArrowRight") {
        const idx = displayedItems.findIndex((i) => i.id === lightboxItem?.id);
        if (idx !== -1)
          setLightboxItem(displayedItems[(idx + 1) % displayedItems.length]);
      }
      if (e.key === "ArrowLeft") {
        const idx = displayedItems.findIndex((i) => i.id === lightboxItem?.id);
        if (idx !== -1)
          setLightboxItem(
            displayedItems[
            (idx - 1 + displayedItems.length) % displayedItems.length
            ]
          );
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem, displayedItems]);

  function scrollCarousel(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(380, Math.max(280, el.clientWidth * 0.75));
    if (direction === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  }

  return (
    <section
      aria-labelledby={isHomeTeaser ? "gallery-home-heading" : undefined}
      className="relative overflow-hidden bg-white/70 md:bg-white bkn-section"
    >
      {/* Subtle Left & Right Botanical Lotus Vines
      <div
        className="pointer-events-none select-none hidden xl:block absolute left-0 top-0 bottom-0 w-20"
        style={{ opacity: backgroundConfig.sections.galleryVineLeft.opacity }}
        aria-hidden="true"
      >
        <Image
          src={backgroundConfig.sections.galleryVineLeft.src}
          alt=""
          fill
          sizes="96px"
          className="object-cover object-left"
        />
      </div>
      <div
        className="pointer-events-none select-none hidden xl:block absolute right-0 top-0 bottom-0 w-20"
        style={{ opacity: backgroundConfig.sections.galleryVineRight.opacity }}
        aria-hidden="true"
      >
        <Image
          src={backgroundConfig.sections.galleryVineRight.src}
          alt=""
          fill
          sizes="96px"
          className="object-cover object-right"
        />
      </div> */}

      <div className="bkn-container relative z-10">
        {isHomeTeaser && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="bkn-label mb-3">Visual Archive</p>
              <h2
                id="gallery-home-heading"
                className="bkn-section-title font-serif text-[#2D262B]"
              >
                Moments in Motion &amp; Stillness.
              </h2>
              <p className="mt-4 text-[#574C54]">
                Selected glimpses from temple presentations, annual showcases,
                studio practice and artistic collaborations.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  aria-label="Slide gallery left"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#2D262B]/20 text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754] hover:bg-[#FFF2F5] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  aria-label="Slide gallery right"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#2D262B]/20 text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754] hover:bg-[#FFF2F5] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <Link href="/gallery" className="bkn-link-arrow ml-2 shrink-0">
                <span>Explore the Gallery</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* Folder Category Filters (Gallery Page Only, hidden when only one view exists) */}
        {!isHomeTeaser && categories.length > 1 && (
          <div
            role="tablist"
            aria-label="Filter gallery by folder"
            className="flex flex-wrap gap-2.5 mb-12 pb-6 border-b border-[#2D262B]/12"
          >
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] px-4 py-2 rounded-[6px] text-sm font-medium transition-colors ${isSelected
                    ? "bg-[#B52754] text-white"
                    : "border border-[#2D262B]/18 text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754] hover:bg-[#FFF2F5]"
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* HOMEPAGE: Uniform-height Horizontal Sliding Carousel (No text descriptions) */}
        {isHomeTeaser ? (
          displayedItems.length === 0 ? null : (
            <div
              ref={trackRef}
              role="region"
              aria-label="Gallery sliding photographs"
              tabIndex={0}
              onMouseEnter={() => {
                isPausedRef.current = true;
              }}
              onMouseLeave={() => {
                isPausedRef.current = false;
              }}
              onFocus={() => {
                isPausedRef.current = true;
              }}
              onBlur={() => {
                isPausedRef.current = false;
              }}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 focus:outline-none"
            >
              {displayedItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label="Open photograph in fullscreen view"
                  className="group relative h-[280px] sm:h-[340px] w-[280px] sm:w-[340px] shrink-0 snap-start overflow-hidden rounded-[8px] bg-[#FFF2F5]/60 border border-[#2D262B]/10 focus-visible:outline-2 focus-visible:outline-[#B52754]"
                >
                  {item.type === "image" ? (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 280px, 340px"
                      className="object-cover object-top transition-transform duration-500 ease-classical group-hover:scale-[1.03]"
                    />
                  ) : (
                    <video
                      src={item.src}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          )
        ) : /* GALLERY PAGE: All photos & videos by folder (Zero text captions) */
          displayedItems.length === 0 ? (
            <div className="py-16 border-t border-b border-[#2D262B]/12">
              <p className="font-serif text-2xl text-[#2D262B]">
                No media found in this folder.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedItems.map((item) => (
                <div key={item.id} className="group">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={
                      item.type === "video"
                        ? "Play video in fullscreen view"
                        : "Open photograph in fullscreen view"
                    }
                    className="relative w-full aspect-square block focus-visible:outline-2 focus-visible:outline-[#B52754] rounded-[8px] overflow-hidden bg-[#FFF2F5]/50 border border-[#2D262B]/8"
                  >
                    {item.type === "image" ? (
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 ease-classical group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="relative w-full h-full bg-[#1A1518]">
                        <video
                          src={item.src}
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-[#2D262B]/25 flex items-center justify-center">
                          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/95 text-[#B52754]">
                            <Play
                              className="w-6 h-6 ml-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
      </div>

      {/* Accessible Fullscreen Lightbox (No text descriptions) */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery media viewer"
          className="fixed inset-0 z-50 bg-[#2D262B]/95 text-white flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-white/25 text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              aria-label="Previous item"
              onClick={() => {
                const idx = displayedItems.findIndex(
                  (i) => i.id === lightboxItem.id
                );
                setLightboxItem(
                  displayedItems[
                  (idx - 1 + displayedItems.length) % displayedItems.length
                  ]
                );
              }}
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-[6px] border border-white/20 text-white hover:bg-white/10 mr-4 shrink-0"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="max-h-[82vh] max-w-5xl w-full flex items-center justify-center">
              {lightboxItem.type === "image" ? (
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  width={1400}
                  height={1000}
                  className="max-h-[82vh] w-auto h-auto object-contain rounded-[6px]"
                />
              ) : (
                <video
                  src={lightboxItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[82vh] w-auto max-w-full rounded-[6px]"
                />
              )}
            </div>

            <button
              type="button"
              aria-label="Next item"
              onClick={() => {
                const idx = displayedItems.findIndex(
                  (i) => i.id === lightboxItem.id
                );
                setLightboxItem(
                  displayedItems[(idx + 1) % displayedItems.length]
                );
              }}
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-[6px] border border-white/20 text-white hover:bg-white/10 ml-4 shrink-0"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="h-2" aria-hidden="true" />
        </div>
      )}
    </section>
  );
}
