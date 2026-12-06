"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { facultyData, sampleFacultyData } from "@/data/faculty";
import { SiteShell } from "@/components/layout/SiteShell";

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
          <article className="bg-white bkn-section">
            <div className="bkn-container">
              <p className="bkn-label mb-3">
                Teaching Lineage{" "}
                {previewSample && facultyData.length === 0
                  ? "· Sample Preview"
                  : ""}
              </p>
              <h1 className="bkn-page-title font-serif text-[#2D262B]">
                Our Faculty
              </h1>

              {entries.length === 0 ? (
                <div className="mt-10 py-12 border-t border-b border-[#2D262B]/12 max-w-2xl">
                  <p className="font-serif text-2xl text-[#2D262B]">
                    Faculty profiles will be published once verified details are
                    supplied by the institution.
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
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {entries.map((member) => (
                    <section
                      key={member.id}
                      className="border-b border-[#2D262B]/12 pb-8"
                    >
                      <div className="relative aspect-[4/5] rounded-[8px] overflow-hidden bg-[#FFF2F5] mb-5">
                        <Image
                          src={member.photo.src}
                          alt={member.photo.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover object-top"
                        />
                      </div>
                      <h2 className="font-serif text-3xl text-[#2D262B]">
                        {member.name}
                      </h2>
                      <p className="text-sm font-medium text-[#B52754] mt-1">
                        {member.role}
                      </p>
                      <p className="text-sm text-[#746770] mt-0.5">
                        {member.branch}
                      </p>
                      <p className="mt-4 text-sm text-[#2D262B]">
                        <strong>Qualifications:</strong> {member.qualifications}
                      </p>
                      <p className="mt-1.5 text-sm text-[#574C54]">
                        <strong>Teaching Focus:</strong> {member.teachingFocus}
                      </p>
                      {member.bio && (
                        <p className="mt-3 text-[15px] text-[#574C54]">
                          {member.bio}
                        </p>
                      )}
                    </section>
                  ))}
                </div>
              )}
            </div>
          </article>
        );
      }}
    </SiteShell>
  );
}
