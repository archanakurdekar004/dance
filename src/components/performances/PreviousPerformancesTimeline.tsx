"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { performancesData, PerformanceItem } from "@/data/performances";
import { formatPerformanceDate, splitPerformances } from "@/lib/performances";
import { LotusBudMark } from "@/components/illustrations/BknIllustrations";
import { backgroundConfig } from "@/data/backgrounds";

interface PreviousPerformancesTimelineProps {
  /** On homepage: initialCount=5 with "Explore More Performances" incremental reveal */
  initialCount?: number;
  /** On /performances page: show all grouped by year with year jump links */
  showAll?: boolean;
  previewSample?: boolean;
}

export function PreviousPerformancesTimeline({
  initialCount = 5,
  showAll = false,
  previewSample = false,
}: PreviousPerformancesTimelineProps) {
  const [previous, setPrevious] = useState<PerformanceItem[]>(() =>
    splitPerformances(performancesData, { includePlaceholders: previewSample }).previous
  );
  const [visibleCount, setVisibleCount] = useState<number>(
    showAll ? performancesData.length : initialCount
  );
  const [announcement, setAnnouncement] = useState<string>("");
  const [lastRevealedIndex, setLastRevealedIndex] = useState<number | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const entryRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const result = splitPerformances(performancesData, {
      includePlaceholders: previewSample,
      referenceDate: new Date(),
    });
    setPrevious(result.previous);
    if (showAll) {
      setVisibleCount(result.previous.length);
    }
  }, [previewSample, showAll]);

  if (previous.length === 0) {
    return null;
  }

  // On the homepage, display the 5 highlighted programmes first, then reveal the rest on "Explore More"
  const orderedList = showAll
    ? previous
    : [
        ...previous.filter((item) => item.featuredOnHome),
        ...previous.filter((item) => !item.featuredOnHome),
      ];

  const displayed = showAll ? orderedList : orderedList.slice(0, visibleCount);
  const remaining = Math.max(0, orderedList.length - displayed.length);
  const allVisible = displayed.length >= orderedList.length;
  const distinctYears = Array.from(
    new Set(orderedList.map((item) => item.date.slice(0, 4)))
  );

  function handleShowMore() {
    const prevCount = displayed.length;
    const nextCount = Math.min(orderedList.length, prevCount + 5);
    const added = nextCount - prevCount;
    setVisibleCount(nextCount);
    setLastRevealedIndex(prevCount);
    setAnnouncement(`${added} more ${added === 1 ? "performance" : "performances"} shown.`);

    requestAnimationFrame(() => {
      const target = entryRefs.current[prevCount];
      if (target) {
        target.focus();
      }
    });
  }

  function handleShowFewer() {
    setVisibleCount(initialCount);
    setLastRevealedIndex(null);
    setAnnouncement(`Showing the ${initialCount} most recent performances.`);
    requestAnimationFrame(() => {
      headingRef.current?.focus();
    });
  }

  return (
    <section
      id="previous-performances"
      aria-labelledby="previous-performances-heading"
      className="relative overflow-hidden bg-white/70 md:bg-white bkn-section"
    >
      {/* Subtle Temple Mandapa Gopuram Backdrop */}
      <div
        className="pointer-events-none select-none hidden xl:block absolute right-0 bottom-6 w-72 xl:w-80"
        style={{
          opacity: backgroundConfig.sections.previousPerformancesGopuram.opacity,
        }}
        aria-hidden="true"
      >
        <Image
          src={backgroundConfig.sections.previousPerformancesGopuram.src}
          alt=""
          width={520}
          height={520}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="bkn-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-14">
          <div className="max-w-2xl">
            <p className="bkn-label mb-3">Performance Archive</p>
            <h2
              ref={headingRef}
              tabIndex={-1}
              id="previous-performances-heading"
              className="bkn-section-title font-serif text-[#2D262B] focus:outline-none"
            >
              Performances Through the Years.
            </h2>
          </div>
          {!showAll && (
            <Link href="/performances" className="bkn-link-arrow shrink-0">
              <span>View the full archive</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Year Jump Links (Full Performances Page Only) */}
        {showAll && distinctYears.length > 1 && (
          <nav
            aria-label="Jump to performance year"
            className="mb-12 flex flex-wrap items-center gap-3 pb-6 border-b border-[#2D262B]/12"
          >
            <span className="text-[12px] uppercase tracking-[0.14em] text-[#746770] mr-2">
              Jump to year
            </span>
            {distinctYears.map((yr) => (
              <a
                key={yr}
                href={`#year-${yr}`}
                className="min-h-[44px] inline-flex items-center px-3.5 py-2 rounded-[6px] border border-[#2D262B]/15 text-sm font-medium text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754] hover:bg-[#FFF2F5] transition-colors"
              >
                {yr}
              </a>
            ))}
          </nav>
        )}

        {/* Screen reader live region */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </p>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Decorative Vertical Line — Desktop offset at 28%, Mobile along left edge */}
          <div
            className="pointer-events-none absolute top-2 bottom-2 left-3 md:left-[26%] w-px bg-[#2D262B]/18"
            aria-hidden="true"
          />

          <ol className="space-y-10 lg:space-y-12">
            {displayed.map((item, idx) => {
              const year = item.date.slice(0, 4);
              const prevYear = idx > 0 ? displayed[idx - 1].date.slice(0, 4) : null;
              const isNewYear = year !== prevYear;
              const formatted = formatPerformanceDate(item.date);
              const isNewlyRevealed =
                lastRevealedIndex !== null && idx >= lastRevealedIndex;

              return (
                <li
                  key={item.id}
                  id={isNewYear && showAll ? `year-${year}` : undefined}
                  ref={(el) => {
                    entryRefs.current[idx] = el;
                  }}
                  tabIndex={-1}
                  className={`relative pl-10 md:pl-0 focus:outline-none ${
                    isNewlyRevealed ? "bkn-stagger-item" : ""
                  }`}
                  style={
                    isNewlyRevealed
                      ? {
                          animationDelay: `${Math.min(
                            400,
                            (idx - (lastRevealedIndex ?? 0)) * 90
                          )}ms`,
                        }
                      : undefined
                  }
                >
                  {/* Year Marker when year changes */}
                  {isNewYear && (
                    <div className="mb-6 md:grid md:grid-cols-12 md:gap-8 items-center">
                      <div className="md:col-span-3 md:text-right md:pr-8">
                        <span className="font-serif text-3xl sm:text-4xl text-[#B52754] font-medium">
                          {year}
                        </span>
                      </div>
                      <div className="hidden md:block md:col-span-9" aria-hidden="true">
                        <div className="h-px bg-[#2D262B]/10 w-24" />
                      </div>
                    </div>
                  )}

                  {/* Timeline Marker (Lotus Bud) */}
                  <div
                    className="absolute left-0 md:left-[26%] md:-translate-x-1/2 top-1 w-6 h-6 bg-white flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <LotusBudMark className="w-5 h-5" />
                  </div>

                  {/* Asymmetric Desktop Entry */}
                  <div className="md:grid md:grid-cols-12 md:gap-8 items-start">
                    {/* Left of line: Date */}
                    <div className="md:col-span-3 md:text-right md:pr-10 mb-1 md:mb-0">
                      <time
                        dateTime={item.date}
                        className="font-serif text-lg sm:text-xl text-[#574C54]"
                      >
                        {formatted.primary}
                      </time>
                    </div>

                    {/* Right of line: Details + Offset Image */}
                    <div className="md:col-span-9 md:pl-8">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div
                          className={
                            item.image ? "lg:col-span-7" : "lg:col-span-10"
                          }
                        >
                          <p className="text-[12px] uppercase tracking-[0.12em] text-[#746770] mb-1">
                            {item.category}
                          </p>
                          <h3 className="font-serif text-2xl sm:text-[28px] text-[#2D262B] leading-snug">
                            {item.title}
                          </h3>
                          {(item.venue && item.venue !== item.title) || item.location ? (
                            <p className="mt-1.5 text-[15px] text-[#574C54]">
                              {[
                                item.venue && item.venue !== item.title
                                  ? item.venue
                                  : null,
                                item.location,
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          ) : null}

                          {item.featuredNote && (
                            <p className="mt-3 pl-4 border-l-2 border-[#FF5E8E] text-[15px] text-[#2D262B] italic font-serif text-lg leading-relaxed">
                              {item.featuredNote}
                            </p>
                          )}

                          {item.description && (
                            <p className="mt-2.5 text-[15px] text-[#574C54]">
                              {item.description}
                            </p>
                          )}

                          <div className="mt-3">
                            <Link
                              href={`/gallery?category=${encodeURIComponent(
                                item.galleryCategory || item.category
                              )}`}
                              className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#B52754] hover:text-[#991D44] transition-colors"
                            >
                              <span>View photographs</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>

                        {item.image && (
                          <div className="lg:col-span-5">
                            <div className="overflow-hidden rounded-[8px] bg-[#FFF2F5]/60">
                              <Image
                                src={item.image.src}
                                alt={item.image.alt}
                                width={640}
                                height={480}
                                className="w-full h-auto max-h-[320px] object-contain mx-auto transition-transform duration-500 ease-classical hover:scale-[1.02]"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Incremental Reveal Controls (Homepage only, hidden if <= 5) */}
        {!showAll && orderedList.length > initialCount && (
          <div className="mt-12 md:pl-[calc(26%+2rem)] flex flex-wrap items-center gap-4">
            {!allVisible ? (
              <button
                type="button"
                onClick={handleShowMore}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-[6px] border border-[#2D262B]/30 bg-white text-[15px] font-medium text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754] hover:bg-[#FFF2F5] transition-colors"
              >
                <span>
                  Explore More Performances ({remaining} more)
                </span>
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleShowFewer}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-[6px] border border-[#2D262B]/30 bg-white text-[15px] font-medium text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754] hover:bg-[#FFF2F5] transition-colors"
              >
                <span>Show fewer</span>
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            <noscript>
              <Link
                href="/performances#previous-performances"
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-[6px] border border-[#2D262B]/30 text-[15px] font-medium text-[#2D262B]"
              >
                <span>Explore Full Performance Archive</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </noscript>
          </div>
        )}
      </div>
    </section>
  );
}
