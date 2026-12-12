"use client";

import React from "react";
import Image from "next/image";
import { performancesIntro } from "@/data/performances";
import { SiteShell } from "@/components/layout/SiteShell";
import { UpcomingPerformancesSection } from "@/components/performances/UpcomingPerformancesSection";
import { PreviousPerformancesTimeline } from "@/components/performances/PreviousPerformancesTimeline";
import { ButtonLink } from "@/components/ui/Buttons";

export default function PerformancesPage() {
  return (
    <SiteShell>
      {(previewSample) => (
        <article>
          {/* Page Header */}
          <section className="bg-white/70 md:bg-white pt-14 pb-16 lg:pt-24 lg:pb-20 border-b border-[#2D262B]/10">
            <div className="bkn-container">
              <p className="bkn-label mb-4">BKN Stage &amp; Repertoire</p>
              <h1 className="bkn-page-title font-serif text-[#2D262B] max-w-3xl">
                {performancesIntro.heading}
              </h1>
              <p className="mt-6 text-lg text-[#574C54] max-w-2xl leading-relaxed">
                {performancesIntro.description}
              </p>
            </div>
          </section>

          {/* Full Upcoming Performances List (No cap of 3) */}
          <UpcomingPerformancesSection
            previewSample={previewSample}
            isFullPage
          />

          {/* Complete Previous Performances Timeline (Grouped by Year, No 5-item cap) */}
          <PreviousPerformancesTimeline
            showAll
            previewSample={previewSample}
          />

          {/* Annual Showcases */}
          <section className="bg-[#FFF2F5]/75 md:bg-[#FFF2F5] bkn-section border-t border-[#2D262B]/10">
            <div className="bkn-container">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-5">
                  <p className="bkn-label mb-3">Institutional Celebration</p>
                  <h2 className="bkn-section-title font-serif text-[#2D262B]">
                    {performancesIntro.annualShowcases.heading}
                  </h2>
                  <p className="mt-5 text-[#574C54] leading-relaxed">
                    {performancesIntro.annualShowcases.description}
                  </p>
                </div>
                {/* Three Images - 2 Top, 1 Bottom */}
                <div className="lg:col-span-7 grid grid-cols-2 gap-5 items-center">

                  {/* Top Left Image */}
                  <div className="overflow-hidden rounded-[8px] bg-white">
                    <Image
                      src="/media/performance/annual day.jpeg"
                      alt="BKN students performing on Annual Day stage"
                      width={900}
                      height={620}
                      className="w-full h-auto object-contain"
                    />
                  </div>

                  {/* Top Right Image */}
                  <div className="overflow-hidden rounded-[8px] bg-white">
                    <Image
                      src="/media/performance/annaul day 1.jpeg"
                      alt="BKN Annual Showcase group stage presentation"
                      width={900}
                      height={1100}
                      className="w-full h-auto object-contain"
                    />
                  </div>

                  {/* Bottom Center Image */}
                  <div className="col-span-2 flex justify-center">
                    <div className="w-1/2 overflow-hidden rounded-[8px] bg-white">
                      <Image
                        src="/media/performance/annual day 2.jpeg"
                        alt="BKN students performing during Annual Showcase"
                        width={900}
                        height={1100}
                        className="w-full h-auto object-contain"
                      />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </section>

          {/* Other Notable Performance Platforms (Plain List, No Years) */}
          <section className="bg-white/70 md:bg-white bkn-section border-b border-[#2D262B]/10">
            <div className="bkn-container">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5">
                  <p className="bkn-label mb-3">Sacred &amp; Cultural Stages</p>
                  <h2 className="bkn-section-title font-serif text-[#2D262B]">
                    {performancesIntro.otherNotablePlatformsHeading}
                  </h2>
                  <p className="mt-4 text-[#574C54] leading-relaxed">
                    {performancesIntro.otherNotablePlatformsIntro}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <ul className="divide-y divide-[#2D262B]/12 border-t border-b border-[#2D262B]/12">
                    {performancesIntro.otherNotablePlatforms.map((platform) => (
                      <li
                        key={platform}
                        className="py-4 text-[16px] text-[#2D262B] flex items-baseline gap-3"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#FF5E8E] shrink-0 translate-y-[-2px]"
                          aria-hidden="true"
                        />
                        <span>{platform}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Spreading the Joy of Art — Community Outreach */}
          <section className="bg-[#FFF2F5]/75 md:bg-[#FFF2F5] bkn-section border-b border-[#2D262B]/10">
            <div className="bkn-container">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6">
                  <p className="bkn-label mb-3">
                    {performancesIntro.communityOutreach.eyebrow}
                  </p>
                  <h2 className="bkn-section-title font-serif text-[#2D262B]">
                    {performancesIntro.communityOutreach.heading}
                  </h2>
                  <p className="mt-5 text-[17px] text-[#574C54] leading-relaxed max-w-xl">
                    {performancesIntro.communityOutreach.description}
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-[8px] bg-white max-w-md mx-auto">
                    <Image
                      src={performancesIntro.communityOutreach.image.src}
                      alt={performancesIntro.communityOutreach.image.alt}
                      width={900}
                      height={1200}
                      className="w-full h-auto max-h-[460px] object-contain mx-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Artistic Collaborations with Brands */}
          <section className="bg-white/70 md:bg-white bkn-section">
            <div className="bkn-container">
              <div className="max-w-2xl mb-12">
                <p className="bkn-label mb-3">Creative Associations</p>
                <h2 className="bkn-section-title font-serif text-[#2D262B]">
                  {performancesIntro.collaborationsHeading}
                </h2>
                <p className="mt-4 text-[#574C54] leading-relaxed">
                  {performancesIntro.collaborationsIntro}
                </p>
              </div>

              <div className="space-y-14">
                {performancesIntro.collaborations.map((collab, idx) => (
                  <div
                    key={collab.name}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[#2D262B]/10 last:border-b-0 last:pb-0"
                  >
                    <div
                      className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""
                        }`}
                    >
                      <h3 className="font-serif text-3xl sm:text-4xl text-[#2D262B]">
                        {collab.name}
                      </h3>
                      <p className="mt-4 text-[#574C54] leading-relaxed">
                        {collab.description}
                      </p>
                    </div>
                    <div
                      className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""
                        }`}
                    >
                      <div className="overflow-hidden rounded-[8px] bg-[#FFF2F5]">
                        <Image
                          src={collab.image.src}
                          alt={collab.image.alt}
                          width={1000}
                          height={700}
                          className="w-full h-auto max-h-[380px] object-contain mx-auto"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-[#2D262B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <p className="text-[#574C54] max-w-xl">
                  {performancesIntro.collaborationsOuttro}
                </p>
                <ButtonLink href="/gallery" variant="secondary">
                  Explore Performance Gallery
                </ButtonLink>
              </div>
            </div>
          </section>
        </article>
      )}
    </SiteShell>
  );
}
