"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { TestimonialItem } from "@/data/testimonials";
import { backgroundConfig } from "@/data/backgrounds";

interface TestimonialsCarouselProps {
  entries: TestimonialItem[];
  isSamplePreview?: boolean;
  previewSuffix?: string;
}

export function TestimonialsCarousel({
  entries,
  isSamplePreview = false,
  previewSuffix = "",
}: TestimonialsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  if (entries.length === 0) return null;

  function scrollByCard(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(380, Math.max(280, el.clientWidth * 0.75));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section
      aria-labelledby="journey-speaks-heading"
      className="relative overflow-hidden bg-white/70 md:bg-white bkn-section-compact border-t border-[#2D262B]/10"
    >
      {/* Subtle Left & Right Botanical Lotus Vines */}
      <div
        className="pointer-events-none select-none hidden xl:block absolute left-0 top-0 bottom-0 w-20"
        style={{ opacity: backgroundConfig.sections.testimonialsVineLeft.opacity }}
        aria-hidden="true"
      >
        <Image
          src={backgroundConfig.sections.testimonialsVineLeft.src}
          alt=""
          fill
          sizes="96px"
          className="object-cover object-left"
        />
      </div>
      <div
        className="pointer-events-none select-none hidden xl:block absolute right-0 top-0 bottom-0 w-20"
        style={{ opacity: backgroundConfig.sections.testimonialsVineRight.opacity }}
        aria-hidden="true"
      >
        <Image
          src={backgroundConfig.sections.testimonialsVineRight.src}
          alt=""
          fill
          sizes="96px"
          className="object-cover object-right"
        />
      </div>

      <div className="bkn-container relative z-10">
        {/* Header Row + Horizontal Scroll Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div>
            <p className="bkn-label mb-2.5">
              The Journey Speaks{isSamplePreview ? " · Sample Preview" : ""}
            </p>
            <h2
              id="journey-speaks-heading"
              className="bkn-section-title font-serif text-[#2D262B]"
            >
              Student Voices.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Scroll testimonials left"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#2D262B]/20 text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754] hover:bg-[#FFF2F5] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Scroll testimonials right"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#2D262B]/20 text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754] hover:bg-[#FFF2F5] transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <Link
              href={`/testimonials${previewSuffix}`}
              className="bkn-link-arrow ml-2 shrink-0"
            >
              <span>Know more</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Horizontal Scrollable Compact Cards */}
        <div
          ref={trackRef}
          role="region"
          aria-label="Student testimonials horizontal list"
          tabIndex={0}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 focus:outline-none"
        >
          {entries.map((item) => (
            <article
              key={item.id}
              className="w-[300px] sm:w-[350px] lg:w-[380px] shrink-0 snap-start rounded-[8px] border border-[#2D262B]/12 bg-[#FFF2F5]/45 p-5 flex flex-col gap-4"
            >
              {/* Top: Compact Photo + Name */}
              <div className="flex items-center gap-4">
                {item.photo && (
                  <div className="relative w-16 h-20 shrink-0 rounded-[6px] overflow-hidden bg-[#FFF2F5] border border-[#2D262B]/10">
                    <Image
                      src={item.photo.src}
                      alt={item.photo.alt}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="font-serif text-2xl text-[#2D262B] leading-tight">
                    {item.studentName}
                  </h3>
                  {(item.levelOrBatch || item.branch) && (
                    <p className="mt-1 text-xs uppercase tracking-[0.1em] text-[#B52754] font-medium">
                      {[item.levelOrBatch, item.branch]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                </div>
              </div>

              {/* Compact Review Copy */}
              <blockquote className="text-[14px] leading-relaxed text-[#574C54]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
