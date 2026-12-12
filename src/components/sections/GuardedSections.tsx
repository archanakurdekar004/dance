import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { facultyData, sampleFacultyData } from "@/data/faculty";
import { testimonialsData, sampleTestimonialsData } from "@/data/testimonials";
import { TestimonialsCarousel } from "./TestimonialsCarousel";
import { backgroundConfig } from "@/data/backgrounds";

export function FacultyHomeTeaser({
  previewSample = false,
}: {
  previewSample?: boolean;
}) {
  const entries =
    facultyData.length > 0
      ? facultyData
      : previewSample
        ? sampleFacultyData
        : [];

  if (entries.length === 0) return null;

  const isSingle = entries.length === 1;
  const href = previewSample ? "/faculty?preview=sample" : "/faculty";

  return (
    <section
      aria-labelledby="faculty-home-heading"
      className="relative overflow-hidden bg-white/70 md:bg-white bkn-section border-t border-[#2D262B]/10"
    >
      {/* Lotus Background (visible on mobile and desktop) */}
      <div
        className="pointer-events-none select-none absolute right-0 bottom-0 w-52 sm:w-64 xl:w-80"
        style={{ opacity: backgroundConfig.sections.facultyHeritage.opacity }}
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="bkn-label mb-3">
              Faculty{" "}
              {previewSample && facultyData.length === 0
                ? "· Sample Preview"
                : ""}
            </p>
            <h2
              id="faculty-home-heading"
              className="bkn-section-title font-serif text-[#2D262B]"
            >
              Our Faculty.
            </h2>
          </div>
          <Link href={href} className="bkn-link-arrow shrink-0">
            <span>Know more</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {isSingle ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-[#2D262B]/10 pt-8">
            <div className="md:col-span-4 lg:col-span-3">
              <div className="overflow-hidden rounded-[8px] bg-[#FFF2F5] max-w-xs">
                <Image
                  src={entries[0].photo.src}
                  alt={entries[0].photo.alt}
                  width={640}
                  height={960}
                  sizes="(max-width: 768px) 80vw, 25vw"
                  className="w-full h-auto max-h-[380px] object-contain mx-auto"
                />
              </div>
            </div>
            <div className="md:col-span-8 lg:col-span-9 max-w-2xl">
              <h3 className="font-serif text-3xl sm:text-4xl text-[#2D262B]">
                {entries[0].name}
              </h3>
              <p className="mt-1 text-sm uppercase tracking-[0.12em] text-[#B52754] font-medium">
                {entries[0].role}
                {entries[0].branch ? ` · ${entries[0].branch}` : ""}
              </p>
              <p className="mt-4 text-[15px] text-[#2D262B]/85">
                <strong className="font-medium">Qualifications:</strong>{" "}
                {entries[0].qualifications}
              </p>
              <p className="mt-3 text-[#574C54] leading-relaxed">
                {entries[0].shortBio}
              </p>
              <div className="mt-5">
                <Link href={href} className="bkn-link-arrow">
                  <span>View full faculty profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {entries.map((member) => (
              <article key={member.id} className="group">
                <div className="overflow-hidden rounded-[8px] bg-[#FFF2F5] mb-4">
                  <Image
                    src={member.photo.src}
                    alt={member.photo.alt}
                    width={640}
                    height={900}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-auto max-h-[360px] object-contain mx-auto"
                  />
                </div>
                <h3 className="font-serif text-2xl text-[#2D262B]">
                  {member.name}
                </h3>
                <p className="text-sm text-[#B52754] mt-0.5">{member.role}</p>
                {member.branch && (
                  <p className="text-sm text-[#574C54] mt-1">{member.branch}</p>
                )}
                <p className="text-sm text-[#574C54] mt-2 line-clamp-2">
                  {member.qualifications}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function TestimonialsHomeTeaser({
  previewSample = false,
}: {
  previewSample?: boolean;
}) {
  const entries =
    testimonialsData.length > 0
      ? testimonialsData
      : previewSample
        ? sampleTestimonialsData
        : [];

  if (entries.length === 0) return null;

  return (
    <TestimonialsCarousel
      entries={entries}
      isSamplePreview={previewSample && testimonialsData.length === 0}
      previewSuffix={previewSample ? "?preview=sample" : ""}
    />
  );
}
