"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import {
  galleryCategories,
  GalleryCategory,
  galleryItems,
  GalleryMediaItem,
} from "@/data/gallery";

interface GallerySectionProps {
  /** Homepage mode shows 6-8 curated photos without filters */
  isHomeTeaser?: boolean;
  initialCategory?: string;
}

export function GallerySection({
  isHomeTeaser = false,
  initialCategory = "All",
}: GallerySectionProps) {
  const validInitial = galleryCategories.includes(
    initialCategory as GalleryCategory
  )
    ? (initialCategory as GalleryCategory)
    : "All";

  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>(validInitial);
  const [lightboxItem, setLightboxItem] = useState<GalleryMediaItem | null>(
    null
  );

  useEffect(() => {
    if (
      initialCategory &&
      galleryCategories.includes(initialCategory as GalleryCategory)
    ) {
      setActiveCategory(initialCategory as GalleryCategory);
    }
  }, [initialCategory]);

  const items = isHomeTeaser
    ? galleryItems.filter((item) => item.featuredOnHome).slice(0, 7)
    : activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxItem(null);
      if (e.key === "ArrowRight") {
        const idx = items.findIndex((i) => i.id === lightboxItem?.id);
        if (idx !== -1) setLightboxItem(items[(idx + 1) % items.length]);
      }
      if (e.key === "ArrowLeft") {
        const idx = items.findIndex((i) => i.id === lightboxItem?.id);
        if (idx !== -1)
          setLightboxItem(items[(idx - 1 + items.length) % items.length]);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem, items]);

  return (
    <section
      aria-labelledby={isHomeTeaser ? "gallery-home-heading" : undefined}
      className="bg-white bkn-section"
    >
      <div className="bkn-container">
        {isHomeTeaser && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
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
            <Link href="/gallery" className="bkn-link-arrow shrink-0">
              <span>Explore the Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        {/* Category Filters (Gallery Page Only) */}
        {!isHomeTeaser && (
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2.5 mb-12 pb-6 border-b border-[#2D262B]/12"
          >
            {galleryCategories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] px-4 py-2 rounded-[6px] text-sm font-medium transition-colors ${
                    isSelected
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

        {/* Asymmetrical Editorial Masonry Grid preserving natural proportions */}
        {items.length === 0 ? (
          <div className="py-16 border-t border-b border-[#2D262B]/12">
            <p className="font-serif text-2xl text-[#2D262B]">
              Photographs for this category are being curated.
            </p>
            <p className="mt-2 text-[#574C54]">
              Additional archival photographs and performance videos will be added
              by the institution.
            </p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {items.map((item) => (
              <figure
                key={item.id}
                className="break-inside-avoid group"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="w-full text-left block focus-visible:outline-2 focus-visible:outline-[#B52754] rounded-[8px] overflow-hidden bg-[#FFF2F5]/50"
                >
                  <div className="relative overflow-hidden rounded-[8px]">
                    {item.type === "image" ? (
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={900}
                        height={item.aspect === "portrait" ? 1200 : 620}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-auto object-contain transition-transform duration-500 ease-classical group-hover:scale-[1.025]"
                      />
                    ) : (
                      <div className="relative">
                        <Image
                          src={item.poster || "/media/classes/classroom-araimandi.jpg"}
                          alt={item.alt}
                          width={900}
                          height={600}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="w-full h-auto object-contain transition-transform duration-500 ease-classical group-hover:scale-[1.025]"
                        />
                        <div className="absolute inset-0 bg-[#2D262B]/25 flex items-center justify-center">
                          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/95 text-[#B52754]">
                            <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </button>
                <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 px-0.5">
                  <span className="text-[14px] text-[#574C54]">
                    {item.caption}
                  </span>
                  {!isHomeTeaser && (
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#746770] shrink-0">
                      {item.type === "video" ? "Video" : ""}
                    </span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          className="fixed inset-0 z-50 bg-[#2D262B]/95 text-white flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.14em] text-[#FFAA64]">
              {lightboxItem.category}
            </p>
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
                const idx = items.findIndex((i) => i.id === lightboxItem.id);
                setLightboxItem(items[(idx - 1 + items.length) % items.length]);
              }}
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-[6px] border border-white/20 text-white hover:bg-white/10 mr-4 shrink-0"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="max-h-[75vh] max-w-5xl w-full flex items-center justify-center">
              {lightboxItem.type === "image" ? (
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  width={1400}
                  height={1000}
                  className="max-h-[75vh] w-auto h-auto object-contain rounded-[6px]"
                />
              ) : (
                <video
                  src={lightboxItem.src}
                  poster={lightboxItem.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[75vh] w-auto max-w-full rounded-[6px]"
                />
              )}
            </div>

            <button
              type="button"
              aria-label="Next item"
              onClick={() => {
                const idx = items.findIndex((i) => i.id === lightboxItem.id);
                setLightboxItem(items[(idx + 1) % items.length]);
              }}
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-[6px] border border-white/20 text-white hover:bg-white/10 ml-4 shrink-0"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <p className="font-serif text-xl sm:text-2xl text-white">
              {lightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
