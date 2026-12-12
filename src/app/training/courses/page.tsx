import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trainingData } from "@/data/training";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Buttons";
import { GeometricDancer } from "@/components/illustrations/BknIllustrations";
import { backgroundConfig } from "@/data/backgrounds";

export const metadata: Metadata = {
  title: "Courses & Curriculum",
  description:
    "Progressive Bharatanatyam training at Brundavana Kalanikethana across Beginner, Intermediate and Advanced levels, exploring Nritta, Nritya, Natya, Abhinaya and Tala.",
};

export default function CoursesPage() {
  return (
    <SiteShell>
      <article>
        {/* Header */}
        <section className="bg-white/70 md:bg-white pt-14 pb-16 lg:pt-24 lg:pb-20 border-b-2 border-[#2D262B]/30">
          <div className="bkn-container">
            <p className="bkn-label mb-4">Training · Structured Progression</p>
            <h1 className="bkn-page-title font-serif text-[#2D262B] max-w-3xl">
              Courses &amp;{" "}
              <em className="italic font-normal text-[#B52754]">Curriculum</em>
            </h1>
            <p className="mt-6 text-lg text-[#574C54] max-w-2xl leading-relaxed">
              {trainingData.teaserDescription}
            </p>
          </div>
        </section>

        {/* Progressive Three-Level Sequence */}
        <section className="relative overflow-hidden bg-white/70 md:bg-white bkn-section">
          <div
            className="pointer-events-none select-none absolute right-0 bottom-0 w-60 sm:w-80 lg:w-96"
            style={{ opacity: backgroundConfig.sections.coursesPillar.opacity }}
            aria-hidden="true"
          >
            {/* <Image
              src={backgroundConfig.sections.coursesPillar.src}
              alt=""
              width={520}
              height={520}
              className="w-full h-auto object-contain"
            /> */}
          </div>

          <div className="bkn-container relative z-10 space-y-20 lg:space-y-28">
            {trainingData.levels.map((level, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={level.id}
                  id={level.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-16 border-b-2 border-[#2D262B]/20 last:border-b-0 last:pb-0"
                >
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"
                      }`}
                  >
                    <div className="flex items-baseline gap-4 mb-3">
                      <span className="font-serif text-4xl text-[#B52754]">
                        {level.number}
                      </span>
                      <span className="bkn-label">Training Level</span>
                    </div>
                    <h2 className="bkn-section-title font-serif text-[#2D262B]">
                      {level.title}
                    </h2>
                    <p className="mt-4 text-[17px] text-[#574C54] leading-relaxed">
                      {level.overview}
                    </p>

                    <h3 className="mt-7 font-sans text-xs uppercase tracking-[0.14em] text-[#746770] font-semibold">
                      Key Learning Outcomes
                    </h3>
                    <ul className="mt-3 divide-y divide-[#2D262B]/10 border-t border-b border-[#2D262B]/10">
                      {level.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="py-3 text-[#2D262B] flex items-baseline gap-3"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#FF5E8E] shrink-0 translate-y-[-2px]"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>


                  </div>

                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-1" : "lg:order-2"
                      }`}
                  >
                    <div className="overflow-hidden rounded-[8px] bg-[#FFF2F5]">
                      <Image
                        src={level.image.src}
                        alt={level.image.alt}
                        width={1200}
                        height={850}
                        className="w-full h-auto object-contain"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Five Pillars of Curriculum: Nritta, Nritya, Natya, Abhinaya, Tala */}
        <section className="bg-[#FFF2F5]/75 md:bg-[#FFF2F5] bkn-section">
          <div className="bkn-container">
            <div className="max-w-2xl mb-14">
              <p className="bkn-label mb-3">Artistic Pillars</p>
              <h2 className="bkn-section-title font-serif text-[#2D262B]">
                Core Elements of Bharatanatyam
              </h2>
              <p className="mt-4 text-[#574C54]">
                Every stage of learning at BKN integrates rhythmic precision,
                expressive depth and musical literacy.
              </p>
            </div>

            <div className="divide-y divide-[#2D262B]/12 border-t border-b border-[#2D262B]/12">
              {trainingData.curriculumConcepts.map((concept) => (
                <div
                  key={concept.id}
                  className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  {/* <div className="md:col-span-2 flex justify-start md:justify-center">

                  </div> */}
                  <div className="md:col-span-4">
                    <h3 className="font-serif text-3xl text-[#2D262B]">
                      {concept.title}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#B52754] mt-1">
                      {concept.sanskritTerm}
                    </p>
                  </div>
                  <p className="md:col-span-6 text-[#574C54] leading-relaxed">
                    {concept.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <ButtonLink href="/admissions" variant="primary">
                Enquire for Admissions
              </ButtonLink>
              <Link href="/training/examinations" className="bkn-link-arrow">
                <span>Explore Examinations</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
