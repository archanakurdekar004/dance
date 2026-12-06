import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { facultyData, sampleFacultyData } from "@/data/faculty";
import { testimonialsData, sampleTestimonialsData } from "@/data/testimonials";
import { TestimonialsCarousel } from "./TestimonialsCarousel";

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

  return (
    <section
      aria-labelledby="faculty-home-heading"
      className="bg-white bkn-section border-t border-[#2D262B]/10"
    >
      <div className="bkn-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="bkn-label mb-3">
              Faculty {previewSample && facultyData.length === 0 ? "· Sample Preview" : ""}
            </p>
            <h2
              id="faculty-home-heading"
              className="bkn-section-title font-serif text-[#2D262B]"
            >
              Mentors &amp; Teachers.
            </h2>
          </div>
          <Link
            href={previewSample ? "/faculty?preview=sample" : "/faculty"}
            className="bkn-link-arrow"
          >
            <span>Know more</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {entries.map((member) => (
            <article key={member.id} className="group">
              <div className="overflow-hidden rounded-[8px] bg-[#FFF2F5] mb-4 aspect-[4/5] relative">
                <Image
                  src={member.photo.src}
                  alt={member.photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <h3 className="font-serif text-2xl text-[#2D262B]">{member.name}</h3>
              <p className="text-sm text-[#B52754] mt-0.5">{member.role}</p>
              <p className="text-sm text-[#574C54] mt-1">{member.branch}</p>
            </article>
          ))}
        </div>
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
