"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { testimonialsData, sampleTestimonialsData } from "@/data/testimonials";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Buttons";
import { LotusOutline } from "@/components/illustrations/BknIllustrations";

export default function TestimonialsPage() {
  return (
    <SiteShell>
      {(previewSample) => {
        const entries =
          testimonialsData.length > 0
            ? testimonialsData
            : previewSample
              ? sampleTestimonialsData
              : [];

        return (
          <article>
            {/* Page Header */}
            <section className="relative overflow-hidden bg-[#FFF2F5]/75 md:bg-[#FFF2F5] pt-14 pb-16 lg:pt-24 lg:pb-20 border-b border-[#2D262B]/10">
              <div
                className="pointer-events-none select-none hidden md:block absolute -right-10 top-6 w-64 text-[#B52754]/15"
                aria-hidden="true"
              >
                <LotusOutline className="w-full h-auto" />
              </div>

              <div className="bkn-container relative z-10">
                <p className="bkn-label mb-4">
                  Student Reflections
                  {previewSample && testimonialsData.length === 0
                    ? " · Sample Preview"
                    : ""}
                </p>
                <h1 className="bkn-page-title font-serif text-[#2D262B] max-w-3xl">
                  The Journey{" "}
                  <em className="italic font-normal text-[#B52754]">Speaks</em>
                </h1>
                <p className="mt-6 text-lg text-[#574C54] max-w-2xl leading-relaxed">
                  Reflections from students of Brundavana Kalanikethana on
                  discipline, mentorship, shared journeys and growing on stage.
                </p>
              </div>
            </section>

            {/* Compact Editorial Card Grid */}
            <section className="bg-white/70 md:bg-white bkn-section">
              <div className="bkn-container">
                {entries.length === 0 ? (
                  <div className="py-12 border-t border-b border-[#2D262B]/12 max-w-2xl">
                    <p className="font-serif text-2xl text-[#2D262B]">
                      Student and parent reflections will be published once
                      verified testimonials are provided by the institution.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-6">
                      <Link href="/performances" className="bkn-link-arrow">
                        <span>Explore Student Performances</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <Link href="/admissions" className="bkn-link-arrow">
                        <span>Branches &amp; Admissions</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {entries.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-[8px] border border-[#2D262B]/12 bg-[#FFF2F5]/45 p-6 flex flex-col gap-5"
                      >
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
                            <h2 className="font-serif text-2xl text-[#2D262B] leading-tight">
                              {item.studentName}
                            </h2>
                            {(item.levelOrBatch || item.branch) && (
                              <p className="mt-1 text-xs uppercase tracking-[0.1em] text-[#B52754] font-medium">
                                {[item.levelOrBatch, item.branch]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </p>
                            )}
                          </div>
                        </div>

                        <blockquote className="text-[15px] leading-relaxed text-[#574C54]">
                          &ldquo;{item.quote}&rdquo;
                        </blockquote>
                      </article>
                    ))}
                  </div>
                )}

                <div className="mt-14 pt-8 border-t border-[#2D262B]/12 flex flex-wrap items-center gap-4">
                  <ButtonLink href="/admissions" variant="primary">
                    Enquire for Admissions
                  </ButtonLink>
                  <ButtonLink href="/performances" variant="secondary">
                    Explore Student Performances
                  </ButtonLink>
                </div>
              </div>
            </section>
          </article>
        );
      }}
    </SiteShell>
  );
}
