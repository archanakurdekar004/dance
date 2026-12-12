import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Instagram } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Buttons";
import { LotusOutline } from "@/components/illustrations/BknIllustrations";
import { backgroundConfig } from "@/data/backgrounds";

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
        <section className="relative overflow-hidden bg-white/70 md:bg-white pt-14 pb-16 lg:pt-24 lg:pb-24 border-b border-[#2D262B]/10">
          <div className="bkn-container relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              <div className="md:col-span-8">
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

              <div className="md:col-span-4 flex justify-center md:justify-end">
                <Image
                  src="/media/nataraja.png"
                  alt="Traditional bronze Nataraja sculpture"
                  width={540}
                  height={760}
                  priority
                  className="w-48 sm:w-56 lg:w-64 h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Institutional Story & Asymmetric Studio Imagery */}
        <section className="relative overflow-hidden bg-white/70 md:bg-white bkn-section">
          <div
            className="pointer-events-none select-none hidden lg:block absolute left-4 bottom-4 w-96 xl:w-[460px]"
            style={{ opacity: backgroundConfig.pages.about.opacity }}
            aria-hidden="true"
          >
            <Image
              src={backgroundConfig.pages.about.src}
              alt=""
              width={500}
              height={620}
              className="w-full h-auto object-contain mix-blend-multiply"
            />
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

              <div className="lg:col-span-6 flex flex-col gap-5 items-center lg:items-end">
                {/* Top Image */}
                <div className="w-full max-w-md h-[250px] overflow-hidden rounded-[8px] bg-[#FFF2F5]">
                  <Image
                    src={siteConfig.about.image.src}
                    alt={siteConfig.about.image.alt}
                    width={800}
                    height={550}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full max-w-md overflow-hidden rounded-[8px] bg-[#FFF2F5]">
                  <Image
                    src={siteConfig.about.secondaryImage.src}
                    alt={siteConfig.about.secondaryImage.alt}
                    width={800}
                    height={550}
                    className="w-full h-auto max-h-[250px] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Compact Instagram Spotlight */}
        <section className="bg-white/70 md:bg-white py-10 lg:py-12 border-t border-[#2D262B]/10">
          <div className="bkn-container">
            <div className="relative overflow-hidden rounded-[12px] border border-[#B52754]/20 bg-gradient-to-r from-[#FFF2F5] via-[#FFF7F2] to-[#FFF2F5] px-6 py-8 sm:px-10 sm:py-9">
              <div
                className="pointer-events-none select-none hidden sm:block absolute -right-10 -bottom-8 w-44 text-[#FF5E8E]/20"
                aria-hidden="true"
              >
                <LotusOutline className="w-full h-auto" />
              </div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#B52754] mb-2">
                    <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>@brundavan.dance</span>
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#2D262B]">
                    Glimpses Beyond the Stage.
                  </h2>
                  <p className="mt-2 font-serif italic text-lg sm:text-xl text-[#574C54]">
                    &ldquo;Where daily adavus, quiet rehearsals and stage moments come alive.&rdquo;
                  </p>
                </div>

                <a
                  href="https://www.instagram.com/brundavan.dance?avpt=em02am4yemtjc2I4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 rounded-[6px] bg-[#B52754] text-white text-[15px] font-medium hover:bg-[#991D44] transition-colors shrink-0 border-b-2 border-[#FFAA64]"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>Follow us on Instagram</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Rhythm & Musical Heritage Strip */}
        <section className="bg-[#FFF2F5]/75 md:bg-[#FFF2F5] bkn-section-compact">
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
                  src="/media/instruments.png"
                  alt="Traditional Carnatic violin and bow"
                  width={500}
                  height={500}
                  className="w-80 sm:w-80 h-auto mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </section>
      </article>
    </SiteShell >
  );
}
