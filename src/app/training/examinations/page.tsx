import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trainingData } from "@/data/training";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Buttons";

export const metadata: Metadata = {
  title: "Examinations",
  description:
    "Formal Bharatanatyam examination preparation at Brundavana Kalanikethana for Karnataka State Board (KSGHU) and Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Pune.",
};

export default function ExaminationsPage() {
  const { examinations } = trainingData;

  return (
    <SiteShell>
      <article>
        {/* Header */}
        <section className="bg-white/70 md:bg-white pt-14 pb-16 lg:pt-24 lg:pb-20 border-b border-[#2D262B]/10">
          <div className="bkn-container">
            <p className="bkn-label mb-4">Academic Progression</p>
            <h1 className="bkn-page-title font-serif text-[#2D262B] max-w-3xl">

              <em className="italic font-normal text-[#B52754]">Examinations</em>
            </h1>
            <p className="mt-6 text-lg text-[#574C54] max-w-2xl leading-relaxed">
              {examinations.intro}
            </p>
          </div>
        </section>

        {/* Two Recognised Boards */}
        <section className="bg-[#FFF2F5]/75 md:bg-[#FFF2F5] bkn-section">
          <div className="bkn-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="bkn-label mb-3">Recognised Syllabi</p>
                <h2 className="bkn-section-title font-serif text-[#2D262B]">
                  State &amp; National Examination Boards
                </h2>
              </div>
              <div className="lg:col-span-7 divide-y divide-[#2D262B]/15 border-t border-b border-[#2D262B]/15">
                {examinations.boards.map((board) => (
                  <div key={board.name} className="py-7">
                    <h3 className="font-serif text-3xl text-[#2D262B]">
                      {board.name}
                    </h3>
                    <p className="mt-2.5 text-[#574C54] leading-relaxed">
                      {board.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Preparation Pillars & Exam Photos */}
        <section className="bg-white/70 md:bg-white bkn-section">
          <div className="bkn-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-6">
                <p className="bkn-label mb-3">How Students Prepare</p>
                <h2 className="bkn-section-title font-serif text-[#2D262B] mb-8">
                  Structured Academic &amp; Practical Coaching
                </h2>

                <ol className="divide-y divide-[#2D262B]/12 border-t border-b border-[#2D262B]/12">
                  {examinations.pillars.map((pillar, idx) => (
                    <li key={pillar.title} className="py-6">
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-2xl text-[#B52754]">
                          0{idx + 1}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl text-[#2D262B]">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-[#574C54] leading-relaxed">
                        {pillar.description}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <ButtonLink href="/admissions" variant="primary">
                    Enquire for Examination Batches
                  </ButtonLink>
                  <Link href="/training/courses" className="bkn-link-arrow">
                    <span>Courses &amp; Curriculum</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                {examinations.images.map((img) => (
                  <div
                    key={img.src}
                    className="overflow-hidden rounded-[8px] bg-[#FFF2F5]"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={1200}
                      height={850}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
