"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CalendarPlus, ExternalLink, MapPin, ArrowRight } from "lucide-react";
import { performancesData, performancesIntro, PerformanceItem } from "@/data/performances";
import {
  buildPerformanceIcsDataUri,
  formatPerformanceDate,
  splitPerformances,
} from "@/lib/performances";
import { LotusOutline } from "@/components/illustrations/BknIllustrations";

interface UpcomingPerformancesSectionProps {
  maxItems?: number;
  previewSample?: boolean;
  isFullPage?: boolean;
}

export function UpcomingPerformancesSection({
  maxItems,
  previewSample = false,
  isFullPage = false,
}: UpcomingPerformancesSectionProps) {
  const [upcoming, setUpcoming] = useState<PerformanceItem[]>(() =>
    splitPerformances(performancesData, { includePlaceholders: previewSample }).upcoming
  );

  // Re-evaluate against current IST time on the client so static pages never go stale
  useEffect(() => {
    const result = splitPerformances(performancesData, {
      includePlaceholders: previewSample,
      referenceDate: new Date(),
    });
    setUpcoming(result.upcoming);
  }, [previewSample]);

  const displayed = maxItems ? upcoming.slice(0, maxItems) : upcoming;
  const hasMore = Boolean(maxItems && upcoming.length > maxItems);

  const verifiedEvents = displayed.filter((item) => !item.isPlaceholder && item.venue);

  return (
    <section
      id="upcoming-performances"
      aria-labelledby="upcoming-performances-heading"
      className="relative overflow-hidden bg-[#FFF2F5]/75 md:bg-[#FFF2F5] bkn-section"
    >
      {/* Decorative Temple Jewellery Cutout or Lotus at Edge (never touches dates or text) */}
      <div
        className="pointer-events-none select-none hidden xl:block absolute -right-12 top-12 w-56 opacity-90"
        aria-hidden="true"
      >

      </div>
      <div
        className="pointer-events-none select-none hidden md:block xl:hidden absolute -right-16 bottom-6 w-56 text-[#B52754]/15"
        aria-hidden="true"
      >
        <LotusOutline className="w-full h-auto" />
      </div>

      {/* Schema.org Event Structured Data for verified upcoming performances only */}
      {verifiedEvents.map((event) => {
        const jsonLd = {
          "@context": "https://schema.org",
          "@type": "Event",
          name: event.title,
          startDate: event.date,
          ...(event.endDate ? { endDate: event.endDate } : {}),
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: {
            "@type": "Place",
            name: event.venue,
            address: {
              "@type": "PostalAddress",
              addressLocality: event.location || "Bengaluru",
              addressCountry: "IN",
            },
          },
          organizer: {
            "@type": "Organization",
            name: "Brundavana Kalanikethana – Institute of Bharatanatyam, Bengaluru",
          },
          ...(event.description ? { description: event.description } : {}),
        };
        return (
          <script
            key={`jsonld-${event.id}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        );
      })}

      <div className="bkn-container relative z-10 xl:pr-56">
        <div className="max-w-2xl mb-10 lg:mb-14">
          <p className="bkn-label mb-3">Upcoming Schedule</p>
          <h2
            id="upcoming-performances-heading"
            className="bkn-section-title font-serif text-[#2D262B]"
          >
            Next on Stage.
          </h2>
          <p className="mt-4 text-[#574C54]">
            Upcoming Bharatanatyam presentations, festival appearances.
          </p>
        </div>

        {displayed.length === 0 ? (
          <div className="border-t border-b border-[#2D262B]/15 py-12 lg:py-16">
            <p className="font-serif text-2xl sm:text-3xl text-[#2D262B]">
              {performancesIntro.upcomingEmptyMessage}
            </p>
            <p className="mt-3 text-[#574C54] max-w-xl">
              Explore photographs from recent temple presentations and annual
              showcases, or revisit our performance timeline below.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link href="/gallery" className="bkn-link-arrow">
                <span>Explore the Gallery</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={isFullPage ? "#previous-performances" : "/performances#previous-performances"}
                className="bkn-link-arrow"
              >
                <span>View Previous Performances</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <>
            <ol className="divide-y divide-[#2D262B]/15 border-t border-b border-[#2D262B]/15">
              {displayed.map((item, idx) => {
                const formatted = formatPerformanceDate(item.date);
                const icsUri = buildPerformanceIcsDataUri(item);
                const isLead = idx === 0;

                const posterList =
                  item.images && item.images.length > 0
                    ? item.images
                    : item.image
                      ? [item.image]
                      : [];

                if (item.posterOnly && posterList.length > 0) {
                  return (
                    <li key={item.id} className="py-6 lg:py-8">
                      <h3 className="sr-only">{item.title}</h3>
                      <time dateTime={item.date} className="sr-only">
                        {formatted.primary}
                      </time>
                      {posterList.length === 1 ? (
                        <div className="max-w-[240px] sm:max-w-[280px] overflow-hidden rounded-[8px] border border-[#2D262B]/12 bg-white">
                          <Image
                            src={posterList[0].src}
                            alt={posterList[0].alt}
                            width={posterList[0].width ?? 1024}
                            height={posterList[0].height ?? 1536}
                            className="w-full h-auto object-contain"
                          />
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:gap-6">
                          {posterList.map((poster) => (
                            <div
                              key={poster.src}
                              className="w-full sm:w-auto max-w-[460px] sm:max-w-none overflow-hidden rounded-[8px] border border-[#2D262B]/12 bg-white"
                            >
                              <Image
                                src={poster.src}
                                alt={poster.alt}
                                width={poster.width ?? 1200}
                                height={poster.height ?? 1400}
                                className="w-full sm:w-auto h-auto sm:h-[260px] md:h-[300px] lg:h-[320px] object-contain"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                }

                return (
                  <li
                    key={item.id}
                    className={isLead ? "py-10 lg:py-12" : "py-8"}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                      {/* Date Column */}
                      <div className="lg:col-span-4">
                        {isLead && (
                          <p className="text-[12px] uppercase tracking-[0.14em] text-[#B52754] font-medium mb-2">
                            Next Presentation
                            {item.isPlaceholder ? " · Sample entry" : ""}
                          </p>
                        )}
                        {!isLead && item.isPlaceholder && (
                          <p className="text-[12px] uppercase tracking-[0.14em] text-[#746770] mb-1">
                            Sample entry
                          </p>
                        )}
                        <time
                          dateTime={item.date}
                          className={`block font-serif text-[#2D262B] ${isLead
                              ? "text-4xl sm:text-5xl leading-none"
                              : "text-3xl leading-tight"
                            }`}
                        >
                          {formatted.primary}
                        </time>
                        {item.time && (
                          <p className="mt-2 text-sm text-[#574C54]">
                            {item.time}
                          </p>
                        )}
                      </div>

                      {/* Event Details */}
                      <div className="lg:col-span-8">
                        <p className="text-[12px] uppercase tracking-[0.12em] text-[#746770] mb-1.5">
                          {item.category}
                        </p>
                        <h3
                          className={`font-serif text-[#2D262B] ${isLead ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
                            }`}
                        >
                          {item.title}
                        </h3>
                        {(item.venue || item.location) && (
                          <p className="mt-2 text-[16px] text-[#2D262B]/85">
                            {[item.venue, item.location].filter(Boolean).join(" · ")}
                          </p>
                        )}
                        {item.description && (
                          <p className="mt-3 text-[#574C54] max-w-2xl">
                            {item.description}
                          </p>
                        )}

                        {isLead && item.image && (
                          <div className="mt-6 max-w-md overflow-hidden rounded-[8px]">
                            <Image
                              src={item.image.src}
                              alt={item.image.alt}
                              width={640}
                              height={420}
                              className="w-full h-auto object-contain"
                            />
                          </div>
                        )}

                        {/* Optional Verified Actions */}
                        {(item.directionsUrl || icsUri || item.externalUrl) && (
                          <div className="mt-5 flex flex-wrap gap-4">
                            {item.directionsUrl && (
                              <a
                                href={item.directionsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#B52754] hover:text-[#991D44] underline underline-offset-4"
                              >
                                <MapPin className="w-4 h-4" aria-hidden="true" />
                                <span>Get Directions</span>
                              </a>
                            )}
                            {icsUri && (
                              <a
                                href={icsUri}
                                download={`${item.id}.ics`}
                                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#2D262B] hover:text-[#B52754] underline underline-offset-4"
                              >
                                <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                                <span>Add to Calendar</span>
                              </a>
                            )}
                            {item.externalUrl && (
                              <a
                                href={item.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#2D262B] hover:text-[#B52754] underline underline-offset-4"
                              >
                                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                                <span>Event Details</span>
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            {hasMore && (
              <div className="mt-8">
                <Link href="/performances#upcoming-performances" className="bkn-link-arrow">
                  <span>View full upcoming schedule</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
