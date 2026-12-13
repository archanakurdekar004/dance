import type { Metadata } from "next";
import Image from "next/image";
import { founderData } from "@/data/founder";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Buttons";
import { backgroundConfig } from "@/data/backgrounds";

export const metadata: Metadata = {
  title: "Vidushi Smt. Shreya Balaji",
  description:
    "Founder and Artistic Director of Brundavana Kalanikethana. Bharatanatyam exponent, teacher, choreographer, Doordarshan B-Grade Artist and Post-Vidwat Second Rank holder.",
};

export default function FounderPage() {
  return (
    <SiteShell>
      <article>
        {/* Hero Profile */}
        <section className="relative overflow-hidden bg-white/70 md:bg-white pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#2D262B]/10">
          <div
            className="pointer-events-none select-none hidden lg:block absolute left-0 top-0 bottom-0 w-96 overflow-hidden"
            style={{ opacity: 0.14 }}
            aria-hidden="true"
          >
            <Image
              src={backgroundConfig.pages.founder.src}
              alt=""
              fill
              sizes="384px"
              className="object-cover object-left"
            />
          </div>

          <div className="bkn-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="bkn-label mb-3">{founderData.role}</p>
                <h1 className="bkn-page-title font-serif text-[#2D262B]">
                  {founderData.name}
                </h1>
                <p className="mt-3 text-sm uppercase tracking-[0.12em] text-[#746770]">
                  {founderData.teaserHeadingLine}
                </p>
                <div className="mt-6 space-y-4 text-[17px] text-[#2D262B]/90 leading-relaxed max-w-2xl">
                  {founderData.introduction.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="bkn-arch-frame bg-[#FFF2F5] max-w-md mx-auto">
                  <Image
                    src={founderData.portraits.primary.src}
                    alt={founderData.portraits.primary.alt}
                    width={900}
                    height={1200}
                    priority
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gurus & Academic Excellence */}
        <section className="bg-[#FFF2F5]/75 md:bg-[#FFF2F5] bkn-section">
          <div className="bkn-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="bkn-label mb-3">{founderData.gurus.heading}</p>
                <h2 className="bkn-section-title font-serif text-[#2D262B]">
                  Mentorship &amp; Lineage
                </h2>
                <p className="mt-5 text-[#2D262B]/90 leading-relaxed">
                  {founderData.gurus.text}
                </p>

                <div className="mt-8 overflow-hidden rounded-[8px] bg-white">
                  <Image
                    src={founderData.portraits.fullPose.src}
                    alt={founderData.portraits.fullPose.alt}
                    width={900}
                    height={1280}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-12">
                <div>
                  <p className="bkn-label mb-3">Qualifications &amp; Milestones</p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#2D262B] mb-6">
                    A Journey of Learning and Excellence
                  </h2>
                  <ul className="divide-y divide-[#2D262B]/12 border-t border-b border-[#2D262B]/12">
                    {founderData.learningAndExcellence.map((item) => (
                      <li
                        key={item}
                        className="py-4 text-[#2D262B] flex items-baseline gap-3 leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#B52754] shrink-0 translate-y-[-2px]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#2D262B] mb-4">
                    Performances and Recognition
                  </h2>
                  <div className="space-y-4 text-[#574C54] leading-relaxed">
                    {founderData.performancesAndRecognition.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-[#2D262B]/12">
                  <div>
                    <h3 className="font-serif text-2xl text-[#2D262B] mb-2">
                      Beyond the Dance Floor
                    </h3>
                    <p className="text-[15px] text-[#574C54] leading-relaxed">
                      {founderData.beyondDanceFloor}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-[#2D262B] mb-2">
                      Advanced Training &amp; Choreography
                    </h3>
                    <p className="text-[15px] text-[#574C54] leading-relaxed">
                      {founderData.advancedTraining}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Media Features & Appreciation */}
        <section className="bg-white/70 md:bg-white bkn-section border-b border-[#2D262B]/10">
          <div className="bkn-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="bkn-label mb-3">Press &amp; Critical Appreciation</p>
                <h2 className="bkn-section-title font-serif text-[#2D262B] mb-6">
                  Media Features and Artistic Appreciation
                </h2>
                <ul className="space-y-4 text-[#2D262B]/90 leading-relaxed">
                  {founderData.mediaFeatures.map((m) => (
                    <li
                      key={m}
                      className="pl-4 border-l-2 border-[#FF5E8E]"
                    >
                      {m}
                    </li>
                  ))}
                </ul>
              </div>


              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">

                {/* Image 1 */}
                <div className="flex flex-col overflow-hidden rounded-[8px] border border-[#2D262B]/10 bg-[#FFF2F5]">
                  <Image
                    src={founderData.portraits.lotusSeated.src}
                    alt={founderData.portraits.lotusSeated.alt}
                    width={700}
                    height={980}
                    className="w-full h-auto object-contain"
                  />
                  <p className="p-3 text-sm leading-relaxed text-[#574C54]">
                    A cherished moment at the prestigious Aryabhatta ceremony.
                  </p>
                </div>

                {/* Image 2 */}
                <div className="flex flex-col overflow-hidden rounded-[8px] border border-[#2D262B]/10 bg-[#FFF2F5]">
                  <Image
                    src={founderData.portraits.abhinayaMonochrome.src}
                    alt={founderData.portraits.abhinayaMonochrome.alt}
                    width={700}
                    height={980}
                    className="w-full h-auto object-contain"
                  />
                  <p className="p-3 text-sm leading-relaxed text-[#574C54]">
                    A memorable moment with the Hon’ble former and present Chief Ministers of Karnataka at the Mangalavadya book release ceremony.
                  </p>
                </div>

                {/* Image 3 */}
                <div className="flex flex-col overflow-hidden rounded-[8px] border border-[#2D262B]/10 bg-[#FFF2F5]">
                  <Image
                    src="/media/founder/papercutting.jpeg"
                    alt="Bharatanatyam Arangetram newspaper feature"
                    width={700}
                    height={980}
                    className="w-full h-auto object-contain"
                  />
                  <p className="p-3 text-sm leading-relaxed text-[#574C54]">
                    Shreya presented her Bharatanatyam Arangetram at the prestigious Gayana Samaja, Bengaluru, in 2015. The occasion was featured in Deccan Herald.
                  </p>
                </div>

                {/* Image 4 */}
                <div className="flex flex-col overflow-hidden rounded-[8px] border border-[#2D262B]/10 bg-[#FFF2F5]">
                  <Image
                    src="/media/founder/media 2.jpeg"
                    alt="Bharatanatyam performance at Bharatiya Vidya Bhavan"
                    width={700}
                    height={980}
                    className="w-full h-auto object-contain"
                  />
                  <p className="p-3 text-sm leading-relaxed text-[#574C54]">
                    Shreya’s Bharatanatyam performance at Bharatiya Vidya Bhavan, presented under the aegis of ICCR (Indian Council for Cultural Relations).
                  </p>
                </div>

              </div>


            </div>
          </div>
        </section>

        {/* Awards & Accolades */}
        <section className="bg-white/70 md:bg-white bkn-section border-b border-[#2D262B]/10">
          <div className="bkn-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4">
                <p className="bkn-label mb-3">Honours</p>
                <h2 className="bkn-section-title font-serif text-[#2D262B]">
                  Awards and Accolades
                </h2>
                <div className="mt-8 overflow-hidden rounded-[8px] bg-[#FFF2F5]">
                  <Image
                    src={founderData.portraits.awardMentorship.src}
                    alt={founderData.portraits.awardMentorship.alt}
                    width={800}
                    height={600}
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-8">
                <ol className="divide-y divide-[#2D262B]/12 border-t border-b border-[#2D262B]/12">
                  {founderData.awards.map((award, i) => (
                    <li
                      key={`${award.title}-${i}`}
                      className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                    >
                      <span className="sm:col-span-2 font-serif text-xl text-[#B52754]">
                        {award.year ?? "—"}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="font-serif text-2xl text-[#2D262B]">
                          {award.title}
                        </h3>
                        {award.organisation && (
                          <p className="text-sm text-[#574C54] mt-0.5">
                            {award.organisation}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Performances & Prestigious Platforms (Founder) */}
        <section className="bg-[#FFF2F5]/75 md:bg-[#FFF2F5] bkn-section">
          <div className="bkn-container">
            <div className="max-w-2xl mb-10">
              <p className="bkn-label mb-3">Stage Milestones</p>
              <h2 className="bkn-section-title font-serif text-[#2D262B]">
                Selected Performances &amp; Prestigious Platforms
              </h2>
              <p className="mt-4 text-[#574C54]">
                Vidushi Shreya Balaji has performed at several distinguished
                cultural festivals, sabhas and prestigious institutional platforms
                across India.
              </p>
            </div>

            <ol className="divide-y divide-[#2D262B]/12 border-t border-b border-[#2D262B]/12">
              {founderData.selectedPerformances.map((perf, i) => (
                <li
                  key={`${perf.title}-${i}`}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-8 items-baseline"
                >
                  <span className="sm:col-span-2 font-serif text-2xl text-[#B52754]">
                    {perf.year ?? "Curated"}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-2xl text-[#2D262B]">
                      {perf.title}
                    </h3>
                    {perf.note && (
                      <p className="mt-1.5 text-[15px] text-[#574C54]">
                        {perf.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/admissions" variant="primary">
                Enquire for Admissions
              </ButtonLink>
              <ButtonLink href="/performances" variant="secondary">
                Student Performances
              </ButtonLink>
            </div>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
