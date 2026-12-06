import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Buttons";
import {
  LotusOutline,
  TempleGopuram,
} from "@/components/illustrations/BknIllustrations";

export const metadata: Metadata = {
  title: "About BKN",
  description:
    "Founded in 2016 by Vidushi Smt. Shreya Balaji, Brundavana Kalanikethana – Institute of Bharatanatyam, Bengaluru preserves classical dance through structured training and stage experience.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <article>
        {/* Page Header */}
        <section className="relative overflow-hidden bg-white pt-14 pb-16 lg:pt-24 lg:pb-24 border-b border-[#2D262B]/10">
          <div
            className="pointer-events-none select-none hidden md:block absolute -right-12 top-6 w-72 text-[#FF5E8E]/18"
            aria-hidden="true"
          >
            <LotusOutline className="w-full h-auto" />
          </div>

          <div className="bkn-container relative z-10">
            <p className="bkn-label mb-4">About the Institution · Est. 2016</p>
            <h1 className="bkn-page-title font-serif text-[#2D262B] max-w-3xl">
              {siteConfig.about.headingLine1}{" "}
              <em className="italic font-normal text-[#B52754]">
                {siteConfig.about.headingLine2}
              </em>
            </h1>
            <p className="mt-6 text-lg text-[#574C54] max-w-2xl leading-relaxed">
              {siteConfig.fullName} — {siteConfig.milestoneNote}.
            </p>
          </div>
        </section>

        {/* Institutional Story & Asymmetric Studio Imagery */}
        <section className="relative overflow-hidden bg-white bkn-section">
          <div
            className="pointer-events-none select-none hidden lg:block absolute -left-16 bottom-10 w-64 text-[#2D262B]/[0.06]"
            aria-hidden="true"
          >
            <TempleGopuram className="w-full h-auto" />
          </div>

          <div className="bkn-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-6 space-y-6 text-[17px] text-[#2D262B]/90 leading-relaxed">
                {siteConfig.about.fullParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                <div className="pt-6 border-t border-[#2D262B]/12 flex flex-wrap gap-6">
                  <Link href="/founder" className="bkn-link-arrow">
                    <span>Meet Vidushi Smt. Shreya Balaji</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link href="/training/courses" className="bkn-link-arrow">
                    <span>Explore Courses &amp; Curriculum</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-8">
                <div className="overflow-hidden rounded-[8px] bg-[#FFF2F5]">
                  <Image
                    src={siteConfig.about.image.src}
                    alt={siteConfig.about.image.alt}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-8 overflow-hidden rounded-[8px] bg-[#FFF2F5]">
                    <Image
                      src={siteConfig.about.secondaryImage.src}
                      alt={siteConfig.about.secondaryImage.alt}
                      width={960}
                      height={640}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <div className="sm:col-span-4 flex justify-center">
                    <Image
                      src="/assets/cutouts/mridangam.jpg"
                      alt="Traditional South Indian wooden mridangam drum"
                      width={260}
                      height={260}
                      className="w-44 h-auto mix-blend-multiply"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rhythm & Musical Heritage Strip */}
        <section className="bg-[#FFF2F5] bkn-section-compact">
          <div className="bkn-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="bkn-label mb-3">Living Classical Heritage</p>
                <h2 className="bkn-section-title font-serif text-[#2D262B]">
                  {siteConfig.tagline}
                </h2>
                <p className="mt-4 text-[#574C54] max-w-2xl leading-relaxed">
                  Across three teaching centres in Bengaluru — Thyagarajanagar
                  (Main Branch), Basaveshwaranagar and Vidyaranyapura — BKN
                  unites disciplined studio practice, Carnatic musical awareness
                  and meaningful stage opportunities.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <ButtonLink href="/admissions" variant="primary">
                    Enquire for Admissions
                  </ButtonLink>
                  <ButtonLink href="/performances" variant="secondary">
                    Performance Archive
                  </ButtonLink>
                </div>
              </div>
              <div className="lg:col-span-5 flex items-center justify-center gap-6">
                <Image
                  src="/assets/cutouts/violin.jpg"
                  alt="Traditional Carnatic violin and bow"
                  width={260}
                  height={260}
                  className="w-48 sm:w-56 h-auto mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
