import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { admissionsData, branchesData } from "@/data/branches";
import { backgroundConfig } from "@/data/backgrounds";
import { siteConfig } from "@/data/site";
import { SiteShell } from "@/components/layout/SiteShell";
import { AdmissionForm } from "@/components/admissions/AdmissionForm";
import { GeometricDancer } from "@/components/illustrations/BknIllustrations";

export const metadata: Metadata = {
  title: "Branches & Admissions",
  description:
    "Join Bharatanatyam classes at Brundavana Kalanikethana across Thyagarajanagar (Main Branch), Basaveshwaranagar and Vidyaranyapura in Bengaluru.",
};

export default function AdmissionsPage() {
  return (
    <SiteShell>
      <article>
        {/* Header */}
        <section className="relative overflow-hidden bg-white/70 md:bg-white pt-14 pb-16 lg:pt-24 lg:pb-20 border-b border-[#2D262B]/10">
          <div
            className="pointer-events-none select-none hidden xl:block absolute right-0 bottom-6 w-72 xl:w-80"
            style={{
              opacity: 1,
            }}
            aria-hidden="true"
          >
            <Image
              src="/media/instruments.png"
              alt=""
              width={520}
              height={520}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="bkn-container relative z-10">
            <p className="bkn-label mb-4">Bengaluru Centres &amp; Enrolment</p>
            <h1 className="bkn-page-title font-serif text-[#2D262B] max-w-3xl">
              {admissionsData.headingLine1}{" "}
              <em className="italic font-normal text-[#B52754]">
                {admissionsData.headingLine2}
              </em>
            </h1>
            <p className="mt-6 text-lg text-[#574C54] max-w-2xl leading-relaxed">
              {admissionsData.intro}
            </p>
          </div>
        </section>

        {/* Three Bengaluru Teaching Centres */}
        <section className="bg-white/70 md:bg-white bkn-section border-b border-[#2D262B]/10">
          <div className="bkn-container relative z-10">
            <div className="max-w-2xl mb-12">
              <p className="bkn-label mb-3">Teaching Centres</p>
              <h2 className="bkn-section-title font-serif text-[#2D262B]">
                Three Locations Across Bengaluru
              </h2>
            </div>

            <div className="divide-y divide-[#2D262B]/15 border-t border-b border-[#2D262B]/15">
              {branchesData.map((branch, idx) => (
                <div
                  key={branch.id}
                  className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                >
                  <div className="lg:col-span-4">
                    <span className="font-serif text-xl text-[#B52754]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 font-serif text-3xl text-[#2D262B]">
                      {branch.name}, {branch.city}
                    </h3>
                    {branch.isMainBranch && (
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#B52754] font-medium">
                        Main Branch
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-5 space-y-3 text-[15px] text-[#574C54]">
                    {branch.address && (
                      <p className="text-[#2D262B]">
                        <strong className="font-medium">Address:</strong>{" "}
                        {branch.address}
                      </p>
                    )}
                    {branch.classTimings && (
                      <p>
                        <strong className="font-medium text-[#2D262B]">
                          Class Timings:
                        </strong>{" "}
                        {branch.classTimings}
                      </p>
                    )}
                    {branch.contactPerson && (
                      <p>
                        <strong className="font-medium text-[#2D262B]">
                          Branch Contact:
                        </strong>{" "}
                        {branch.contactPerson}
                      </p>
                    )}
                    <p>
                      <strong className="font-medium text-[#2D262B]">
                        Enquiries:
                      </strong>{" "}
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="underline underline-offset-4 hover:text-[#B52754]"
                      >
                        {siteConfig.contact.email}
                      </a>{" "}
                      ·{" "}
                      {siteConfig.contact.phones.map((phone, pIdx) => (
                        <span key={phone}>
                          <a
                            href={`tel:+91${phone}`}
                            className="hover:text-[#B52754]"
                          >
                            +91 {phone}
                          </a>
                          {pIdx < siteConfig.contact.phones.length - 1
                            ? " / "
                            : ""}
                        </span>
                      ))}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-4">
                    {branch.mapsQuery && (
                      <a
                        href={branch.mapsQuery}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] border border-[#2D262B]/25 text-sm font-medium text-[#2D262B] hover:border-[#B52754] hover:text-[#B52754]"
                      >
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                        <span>Google Maps</span>
                      </a>
                    )}
                    <a
                      href="#admission-enquiry-form"
                      className="inline-flex items-center min-h-[44px] text-sm font-medium text-[#B52754] underline underline-offset-4 hover:text-[#991D44]"
                    >
                      Enquire for this branch
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Admission Steps & Enquiry Form */}
        <section
          id="admission-enquiry-form"
          className="bg-[#FFF2F5]/75 md:bg-[#FFF2F5] bkn-section"
        >
          <div className="bkn-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="bkn-label mb-3">Admission Process</p>
                <h2 className="bkn-section-title font-serif text-[#2D262B]">
                  Three Steps to Begin
                </h2>
                <p className="mt-4 text-[#574C54] leading-relaxed">
                  {admissionsData.closingNote}
                </p>

                <ol className="mt-8 space-y-6 border-t border-[#2D262B]/12 pt-7">
                  {admissionsData.steps.map((s) => (
                    <li key={s.step} className="flex items-baseline gap-4">
                      <span className="font-serif text-2xl text-[#B52754] shrink-0">
                        {s.step}
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl text-[#2D262B]">
                          {s.title}
                        </h3>
                        <p className="mt-1 text-[15px] text-[#574C54]">
                          {s.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                {/* Official Direct Contact */}
                <div className="mt-10 pt-7 border-t border-[#2D262B]/12 space-y-3">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#746770] font-semibold">
                    Official Institution Contact
                  </p>
                  <p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="inline-flex items-center gap-2.5 text-[15px] text-[#2D262B] hover:text-[#B52754]"
                    >
                      <Mail className="w-4 h-4 text-[#B52754]" aria-hidden="true" />
                      <span>{siteConfig.contact.email}</span>
                    </a>
                  </p>
                  {siteConfig.contact.phones.map((p) => (
                    <p key={p}>
                      <a
                        href={`tel:+91${p}`}
                        className="inline-flex items-center gap-2.5 text-[15px] text-[#2D262B] hover:text-[#B52754]"
                      >
                        <Phone className="w-4 h-4 text-[#B52754]" aria-hidden="true" />
                        <span>+91 {p}</span>
                      </a>
                    </p>
                  ))}
                </div>


              </div>

              <div className="lg:col-span-7">
                <AdmissionForm />
              </div>
            </div>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
