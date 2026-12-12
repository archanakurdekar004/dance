"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { facultyData, sampleFacultyData } from "@/data/faculty";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Buttons";
import { LotusOutline } from "@/components/illustrations/BknIllustrations";
import { backgroundConfig } from "@/data/backgrounds";

export default function FacultyPage() {
  return (
    <SiteShell>
      {(previewSample) => {
        const entries =
          facultyData.length > 0
            ? facultyData
            : previewSample
              ? sampleFacultyData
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
                  Teaching Lineage
                  {previewSample && facultyData.length === 0
                    ? " · Sample Preview"
                    : ""}
                </p>
                <h1 className="bkn-page-title font-serif text-[#2D262B] max-w-3xl">
                  Our{" "}
                  <em className="italic font-normal text-[#B52754]">Faculty</em>
                </h1>
                <p className="mt-6 text-lg text-[#574C54] max-w-2xl leading-relaxed">
                  Dedicated Bharatanatyam practitioners and mentors nurturing
                  classical discipline, stage readiness and artistic expression at
                  Brundavana Kalanikethana.
                </p>
              </div>
            </section>

            {/* Faculty Profiles */}
            <section className="relative overflow-hidden bg-white/70 md:bg-white bkn-section">
              <div
                className="pointer-events-none select-none absolute right-0 bottom-0 w-56 sm:w-72 lg:w-80"
                style={{
                  opacity: backgroundConfig.sections.facultyHeritage.opacity,
                }}
                aria-hidden="true"
              >
                <Image
                  src={backgroundConfig.sections.facultyHeritage.src}
                  alt=""
                  width={520}
                  height={520}
                  className="w-full h-auto object-contain scale-x-[-1]"
                />
              </div>

              <div className="bkn-container relative z-10">
                {entries.length === 0 ? (
                  <div className="py-12 border-t border-b border-[#2D262B]/12 max-w-2xl">
                    <p className="font-serif text-2xl text-[#2D262B]">
                      Faculty profiles will be published once verified details
                      are supplied by the institution.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-6">
                      <Link href="/founder" className="bkn-link-arrow">
                        <span>Meet Vidushi Smt. Shreya Balaji</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <Link href="/about" className="bkn-link-arrow">
                        <span>About BKN</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-24">
                    {entries.map((member) => (
                      <section
                        key={member.id}
                        id={member.id}
                        className="space-y-14 pb-16 border-b border-[#2D262B]/12 last:border-b-0 last:pb-0"
                      >
                        {/* Top Portrait + Bio & Qualifications */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                          <div className="lg:col-span-5">
                            <div className="overflow-hidden rounded-[8px] bg-[#FFF2F5] max-w-md mx-auto lg:mx-0">
                              <Image
                                src={member.photo.src}
                                alt={member.photo.alt}
                                width={800}
                                height={1200}
                                priority
                                className="w-full h-auto object-contain"
                              />
                            </div>
                          </div>

                          <div className="lg:col-span-7 space-y-6">
                            <div>
                              <p className="bkn-label mb-2">{member.role}</p>
                              <h2 className="bkn-section-title font-serif text-[#2D262B]">
                                {member.name}
                              </h2>
                              {member.branch && (
                                <p className="mt-2 text-sm text-[#746770]">
                                  {member.branch}
                                </p>
                              )}
                            </div>

                            <div className="p-5 rounded-[8px] bg-[#FFF2F5] border border-[#2D262B]/10">
                              <p className="text-[11px] uppercase tracking-[0.14em] text-[#B52754] font-semibold mb-1.5">
                                Examination Qualifications
                              </p>
                              <p className="text-[15px] text-[#2D262B] leading-relaxed">
                                {member.qualifications}
                              </p>
                            </div>

                            <div className="space-y-4 text-[17px] text-[#2D262B]/90 leading-relaxed">
                              {member.fullBio.map((p, i) => (
                                <p key={i}>{p}</p>
                              ))}
                            </div>

                            {member.academicPursuits && (
                              <div className="pt-4 border-t border-[#2D262B]/10">
                                <h3 className="font-serif text-2xl text-[#2D262B] mb-2">
                                  Academic Pursuits
                                </h3>
                                <p className="text-[15px] text-[#574C54] leading-relaxed">
                                  {member.academicPursuits}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Notable Performances */}
                        {member.notablePerformances &&
                          member.notablePerformances.length > 0 && (
                            <div className="pt-8 border-t border-[#2D262B]/12">
                              <p className="bkn-label mb-2">Stage Experience</p>
                              <h3 className="font-serif text-3xl sm:text-4xl text-[#2D262B] mb-8">
                                Notable Performances
                              </h3>
                              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 border-t border-[#2D262B]/10 pt-6">
                                {member.notablePerformances.map((perf) => (
                                  <li
                                    key={perf.title}
                                    className="pb-4 border-b border-[#2D262B]/10"
                                  >
                                    <p className="font-serif text-2xl text-[#2D262B]">
                                      {perf.title}
                                    </p>
                                    <p className="mt-1 text-[15px] text-[#574C54] leading-relaxed">
                                      {perf.detail}
                                    </p>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                        {/* Media Recognition & Other Artistic Interests */}
                        {(member.mediaRecognition || member.otherInterests) && (
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
                            {member.mediaRecognition && (
                              <div className="lg:col-span-6">
                                <h3 className="font-serif text-3xl text-[#2D262B] mb-4">
                                  Media Recognition
                                </h3>
                                <ul className="space-y-3 border-t border-[#2D262B]/10 pt-4">
                                  {member.mediaRecognition.publications.map(
                                    (pub) => (
                                      <li
                                        key={pub.source}
                                        className="pl-4 border-l-2 border-[#FF5E8E] text-[15px] text-[#2D262B]/90"
                                      >
                                        <strong className="font-medium">
                                          {pub.source}:
                                        </strong>{" "}
                                        {pub.detail}
                                      </li>
                                    )
                                  )}
                                </ul>
                                {member.mediaRecognition.telecastsNote && (
                                  <p className="mt-4 text-[15px] text-[#574C54] leading-relaxed">
                                    {member.mediaRecognition.telecastsNote}
                                  </p>
                                )}
                              </div>
                            )}

                            {member.otherInterests && (
                              <div className="lg:col-span-6">
                                <h3 className="font-serif text-3xl text-[#2D262B] mb-4">
                                  Other Artistic Interests &amp; Achievements
                                </h3>
                                <p className="text-[15px] text-[#574C54] leading-relaxed border-t border-[#2D262B]/10 pt-4">
                                  {member.otherInterests}
                                </p>
                                {member.closingNote && (
                                  <p className="mt-4 font-serif italic text-xl text-[#2D262B] leading-relaxed">
                                    {member.closingNote}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </section>
                    ))}
                  </div>
                )}

                <div className="mt-14 pt-8 border-t border-[#2D262B]/12 flex flex-wrap items-center gap-4">
                  <ButtonLink href="/admissions" variant="primary">
                    Enquire for Admissions
                  </ButtonLink>
                  <ButtonLink href="/founder" variant="secondary">
                    Meet Vidushi Smt. Shreya Balaji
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
