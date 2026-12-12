"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { founderData } from "@/data/founder";
import { trainingData } from "@/data/training";
import { admissionsData, branchesData } from "@/data/branches";
import { SiteShell } from "@/components/layout/SiteShell";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Buttons";
import {
  GeometricDancer,
  LotusOutline,
  TempleGopuram,
} from "@/components/illustrations/BknIllustrations";
import {
  FacultyHomeTeaser,
  TestimonialsHomeTeaser,
} from "@/components/sections/GuardedSections";
import { UpcomingPerformancesSection } from "@/components/performances/UpcomingPerformancesSection";
import { PreviousPerformancesTimeline } from "@/components/performances/PreviousPerformancesTimeline";
import { GallerySection } from "@/components/gallery/GallerySection";
import { GalleryMediaItem } from "@/data/gallery";
import { backgroundConfig } from "@/data/backgrounds";

export function HomePageContent({
  slidingMedia = [],
}: {
  slidingMedia?: GalleryMediaItem[];
}) {
  return (
    <SiteShell>
      {(previewSample) => (
        <>
          {/* SECTION 01 — FULL-BLEED DARK STAGE HERO WITH OVERLAID NAVBAR */}
          <section
            id="home-hero"
            className="relative z-10 min-h-[100svh] flex items-center overflow-hidden bg-[#0C090B] text-white pt-32 pb-16 lg:pt-36 lg:pb-24"
          >
            {/* Full-Screen Stage Photograph */}
            <Image
              src={siteConfig.hero.image.src}
              alt={siteConfig.hero.image.alt}
              fill
              priority
              quality={95}
              sizes="(max-width: 768px) 220vw, 100vw"
              className="object-cover object-[76%_center] md:object-right"
            />

            {/* Editorial Dark Gradient Scrims for Legible Typography without obscuring dancer */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C090B]/88 via-[#0C090B]/35 lg:via-[#0C090B]/60 via-55% to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C090B]/70 via-transparent to-[#0C090B]/25 lg:from-[#0C090B]/55 lg:to-transparent"
              aria-hidden="true"
            />



            <div className="bkn-container relative z-10 w-full">
              <div className="max-w-xl lg:max-w-2xl">
                <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-[#FF9AB8] mb-5">
                  {siteConfig.hero.eyebrow}
                </p>
                <h1 className="bkn-hero-title font-serif text-white text-3xl md:text-4xl lg:text-5xl">
                  {siteConfig.hero.headlineStart}{" "}
                  <em className="italic text-[#FF7CA5] font-normal">
                    {siteConfig.hero.headlineAccent1}
                  </em>
                  {siteConfig.hero.headlineMiddle}{" "}
                  <em className="italic text-[#D6336C] font-normal">
                    {siteConfig.hero.headlineAccent2}
                  </em>
                </h1>
                <p className="mt-6 text-[17px] sm:text-[18px] text-white/85 max-w-lg leading-relaxed">
                  {siteConfig.hero.description}
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <ButtonLink
                    href={siteConfig.hero.primaryCta.href}
                    variant="primary"
                  >
                    {siteConfig.hero.primaryCta.label}
                  </ButtonLink>
                  <Link
                    href={siteConfig.hero.secondaryCta.href}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-[6px] border border-white/40 bg-transparent text-[15px] font-medium text-white hover:bg-white/10 hover:border-white transition-all duration-300 ease-classical"
                  >
                    {siteConfig.hero.secondaryCta.label}
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 02 — INSTITUTIONAL HIGHLIGHTS STRIP */}
          <section
            aria-label="Institutional highlights"
            className="bg-white/70 md:bg-white border-t border-b border-[#2D262B]/12 py-8 lg:py-10"
          >
            <div className="bkn-container">
              <dl
                className={`grid grid-cols-1 ${siteConfig.highlights.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-3"
                  } divide-y md:divide-y-0 md:divide-x divide-[#2D262B]/12`}
              >
                {siteConfig.highlights.map((item, idx) => (
                  <div
                    key={`${item.label}-${idx}`}
                    className="py-5 md:py-0 md:px-10 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0"
                  >
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#B52754] font-medium">
                      {item.label}
                    </dt>
                    <dd className="mt-1 font-serif text-2xl sm:text-3xl text-[#2D262B]">
                      {item.value}
                    </dd>
                    <p className="mt-1 text-sm text-[#574C54]">{item.detail}</p>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* OVERVIEW / AT A GLANCE — 2+1 ON MOBILE, SINGLE ROW ON LAPTOP */}
          <section
            aria-label="Institution at a glance"
            className="bg-[#FFF2F5]/75 md:bg-[#FFF2F5]/65 border-b border-[#2D262B]/10 py-8 lg:py-10"
          >
            <div className="bkn-container">
              <div className="max-w-md md:max-w-3xl mx-auto">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#B52754] font-medium mb-3 md:text-center">
                  Overview
                </p>
                <div className="border-t border-[#FFAA64]/80">
                  <dl className="grid grid-cols-2 md:grid-cols-3">
                    {siteConfig.atAGlance.map((stat, idx) => {
                      const labelColor =
                        idx === 0
                          ? "text-[#2D262B]"
                          : idx === 1
                            ? "text-[#B52754]"
                            : "text-[#8A4A16]";
                      const cellBorder =
                        idx === 0
                          ? "border-r border-[#2D262B]/12"
                          : idx === 1
                            ? "md:border-r md:border-[#2D262B]/12"
                            : "col-span-2 border-t border-[#2D262B]/12 md:col-span-1 md:border-t-0";
                      return (
                        <div
                          key={stat.label}
                          className={`py-4 md:py-5 px-4 text-center flex flex-col items-center justify-center ${cellBorder}`}
                        >
                          <dd className="font-serif text-3xl sm:text-4xl text-[#2D262B] font-normal leading-none">
                            {stat.value}
                          </dd>
                          <dt
                            className={`mt-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold ${labelColor}`}
                          >
                            {stat.label}
                          </dt>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 03 — OUR ROOTS AND PHILOSOPHY (Teaser) */}
          <section
            aria-labelledby="roots-heading"
            className="relative overflow-hidden bg-white/70 md:bg-white bkn-section"
          >
            {/* Subtle Nataraja & Lotus Vine in background */}
            <div
              className="pointer-events-none select-none hidden lg:block absolute right-6 bottom-0 w-72 xl:w-80"
              style={{ opacity: backgroundConfig.sections.rootsGopuram.opacity }}
              aria-hidden="true"
            >
              <Image
                src={backgroundConfig.sections.rootsGopuram.src}
                alt=""
                width={500}
                height={620}
                className="w-full h-auto object-contain mix-blend-multiply"
              />
            </div>
            <div
              className="pointer-events-none select-none hidden xl:block absolute left-0 top-0 bottom-0 w-24"
              style={{ opacity: backgroundConfig.sections.rootsLotusVine.opacity }}
              aria-hidden="true"
            >
              <Image
                src={backgroundConfig.sections.rootsLotusVine.src}
                alt=""
                fill
                sizes="96px"
                className="object-cover object-left"
              />
            </div>


            <div className="bkn-container relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <Reveal className="lg:col-span-5 lg:order-2">
                  <p className="bkn-label mb-3">OUR ROOTS AND PHILOSOPHY</p>
                  <h2
                    id="roots-heading"
                    className="bkn-section-title font-serif text-[#2D262B]"
                  >
                    {siteConfig.about.headingLine1}
                    <br />
                    <em className="italic font-normal text-[#B52754]">
                      {siteConfig.about.headingLine2}
                    </em>
                  </h2>
                  <p className="mt-5 text-[#574C54] leading-relaxed">
                    {siteConfig.about.teaser}
                  </p>
                  <div className="mt-6">
                    <Link href="/about" className="bkn-link-arrow">
                      <span>Know more</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>

                <Reveal className="lg:col-span-7 lg:order-1" delayMs={100}>
                  <div className="overflow-hidden rounded-[8px] bg-[#FFF2F5]">
                    <Image
                      src={siteConfig.about.image.src}
                      alt={siteConfig.about.image.alt}
                      width={1200}
                      height={800}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="w-full h-auto object-contain transition-transform duration-700 ease-classical hover:scale-[1.02]"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* SECTION 04 — MEET THE FOUNDER (Teaser) */}
          <section
            aria-labelledby="founder-heading"
            className="relative overflow-hidden bg-white/70 md:bg-white bkn-section border-t border-[#2D262B]/10"
          >
            {/* Subtle Blooming Lotus Corner Accent */}
            <div
              className="pointer-events-none select-none hidden lg:block absolute left-0 bottom-0 w-72 xl:w-80"
              style={{ opacity: backgroundConfig.sections.founderLotus.opacity }}
              aria-hidden="true"
            >
              <Image
                src={backgroundConfig.sections.founderLotus.src}
                alt=""
                width={520}
                height={520}
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="bkn-container relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                {/* Portrait */}
                <Reveal className="lg:col-span-5">
                  <div className="bkn-arch-frame bg-[#FFF2F5] max-w-md mx-auto lg:mx-0">
                    <Image
                      src={founderData.portraits.primary.src}
                      alt={founderData.portraits.primary.alt}
                      width={900}
                      height={1200}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </Reveal>

                {/* Founder Intro & 4 Highlights */}
                <Reveal className="lg:col-span-7" delayMs={100}>
                  <p className="bkn-label mb-3">Founder &amp; Artistic Director</p>
                  <h2
                    id="founder-heading"
                    className="bkn-section-title font-serif text-[#2D262B]"
                  >
                    {founderData.name}
                  </h2>
                  <p className="mt-2 text-sm uppercase tracking-[0.1em] text-[#746770]">
                    {founderData.teaserHeadingLine}
                  </p>


                  <ul className="mt-7 divide-y divide-[#2D262B]/10 border-t border-b border-[#2D262B]/10">
                    {founderData.teaserHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="py-3.5 text-[15px] sm:text-base text-[#2D262B] flex items-baseline gap-3"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#FF5E8E] shrink-0 translate-y-[-2px]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Link href="/founder" className="bkn-link-arrow">
                      <span>{founderData.teaserCtaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* SECTION 06 — FACULTY (Placed right after Founder, before Structured Training) */}
          <FacultyHomeTeaser previewSample={previewSample} />

          {/* SECTION 05 & 07 — COURSES & EXAMINATIONS (Teaser) */}
          <section
            aria-labelledby="courses-heading"
            className="relative overflow-hidden bg-white/70 md:bg-white bkn-section border-t border-[#2D262B]/10"
          >
            {/* Temple Gopuram Background (visible on mobile and desktop) */}
            <div
              className="pointer-events-none select-none absolute right-0 bottom-0 w-56 sm:w-72 lg:w-80"
              style={{ opacity: backgroundConfig.sections.coursesPillar.opacity }}
              aria-hidden="true"
            >
              <Image
                src={backgroundConfig.sections.coursesPillar.src}
                alt=""
                width={520}
                height={520}
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="bkn-container relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Left Column: Heading + Illustration */}
                <div className="lg:col-span-4">
                  <p className="bkn-label mb-3">Structured Training</p>
                  <h2
                    id="courses-heading"
                    className="bkn-section-title font-serif text-[#2D262B]"
                  >
                    {trainingData.teaserHeading}
                  </h2>
                  <p className="mt-4 text-[#574C54]">
                    {trainingData.teaserDescription}
                  </p>



                  <div className="mt-6">
                    <Link href="/training/courses" className="bkn-link-arrow">
                      <span>Know more</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Right Column: Progressive 3-Level Sequence + Examinations Compact Strip */}
                <div className="lg:col-span-8">
                  <ol className="divide-y divide-[#2D262B]/12 border-t border-b border-[#2D262B]/12">
                    {trainingData.levels.map((level) => (
                      <li
                        key={level.id}
                        className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                      >
                        <div className="sm:col-span-4 flex items-baseline gap-4">
                          <span className="font-serif text-2xl text-[#B52754]">
                            {level.number}
                          </span>
                          <h3 className="font-serif text-3xl text-[#2D262B]">
                            {level.title}
                          </h3>
                        </div>
                        <p className="sm:col-span-8 text-[#574C54] leading-relaxed">
                          {level.teaserLine}
                        </p>
                      </li>
                    ))}
                  </ol>

                  {/* Compact Examinations Strip under Courses (Prompt §08 Section 07) */}
                  <div className="mt-8 p-6 sm:p-8 rounded-[8px] bg-[#FFF2F5] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                      <p className="bkn-label mb-1.5">Academic Progression</p>
                      <h3 className="font-serif text-2xl sm:text-[28px] text-[#2D262B]">
                        {trainingData.examinations.teaserHeading}
                      </h3>
                      <p className="mt-1.5 text-[15px] text-[#574C54] max-w-xl">
                        {trainingData.examinations.teaserLine}
                      </p>
                    </div>
                    <Link
                      href="/training/examinations"
                      className="bkn-link-arrow shrink-0"
                    >
                      <span>Know more</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 08 — THE JOURNEY SPEAKS */}
          <TestimonialsHomeTeaser previewSample={previewSample} />

          {/* SECTION 09 — UPCOMING PERFORMANCES (#FFF2F5) */}
          <UpcomingPerformancesSection maxItems={3} previewSample={previewSample} />

          {/* SECTION 10 — PREVIOUS PERFORMANCES (#FFFFFF, 5 initial + incremental reveal) */}
          <PreviousPerformancesTimeline
            initialCount={5}
            previewSample={previewSample}
          />

          {/* SECTION 11 — GALLERY TEASER (Sliding folder, constant-height horizontal carousel) */}
          <div className="border-t border-[#2D262B]/10">
            <GallerySection items={slidingMedia} isHomeTeaser />
          </div>

          {/* SECTION 12 & 13 — BRANCHES & ADMISSIONS TEASER (#FFF2F5) */}
          <section
            aria-labelledby="admissions-home-heading"
            className="relative overflow-hidden bg-[#FFF2F5]/75 md:bg-[#FFF2F5] bkn-section"
          >
            <div className="bkn-container relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7">
                  <p className="bkn-label mb-3">Bengaluru Centres &amp; Admissions</p>
                  <h2
                    id="admissions-home-heading"
                    className="bkn-section-title font-serif text-[#2D262B]"
                  >
                    {admissionsData.headingLine1}
                    <br />
                    <em className="italic font-normal text-[#B52754]">
                      {admissionsData.headingLine2}
                    </em>
                  </h2>

                  {/* Three Bengaluru Branches */}
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-[#2D262B]">
                    <span className="font-medium">Three Bengaluru Centres:</span>
                    {branchesData.map((branch, idx) => (
                      <React.Fragment key={branch.id}>
                        <span>
                          {branch.name}
                          {branch.isMainBranch ? " (Main Branch)" : ""}
                        </span>
                        {idx < branchesData.length - 1 && (
                          <span className="text-[#B52754]" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Three Admission Steps */}
                  <ol className="mt-8 space-y-5 border-t border-[#2D262B]/12 pt-7">
                    {admissionsData.steps.map((s) => (
                      <li key={s.step} className="flex items-baseline gap-4">
                        <span className="font-serif text-2xl text-[#B52754] shrink-0">
                          {s.step}
                        </span>
                        <div>
                          <h3 className="font-serif text-xl sm:text-2xl text-[#2D262B]">
                            {s.title}
                          </h3>
                          <p className="mt-1 text-[15px] text-[#574C54]">
                            {s.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <ButtonLink href="/admissions" variant="primary">
                      Enquire for Admissions
                    </ButtonLink>
                    {siteConfig.contact.whatsappNumber && (
                      <a
                        href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-[6px] border border-[#2D262B]/30 text-[15px] font-medium text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754]"
                      >
                        WhatsApp Enquiry
                      </a>
                    )}
                    <Link href="/admissions" className="bkn-link-arrow ml-1">
                      <span>Know more</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Decorative Composition: Geometric Dancer + Lotus + Salangai Cutout */}
                {/* <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
                  <div className="relative w-full max-w-sm flex items-center justify-center py-6">
                    <LotusOutline
                      className="absolute inset-0 w-full h-auto text-[#FF5E8E]/20"
                    />
                    <GeometricDancer
                      variant="araimandi"
                      className="relative z-10 w-56 sm:w-64 h-auto text-[#2D262B]"
                    />
                  </div>
                  <div
                    className="mt-2 flex items-center gap-4"
                    aria-hidden="true"
                  >
                    <Image
                      src="/assets/cutouts/salangai.jpg"
                      alt=""
                      width={120}
                      height={120}
                      className="w-24 h-auto mix-blend-multiply"
                    />
                  </div>
                </div> */}
              </div>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
