import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { branchesData } from "@/data/branches";
import { facultyData } from "@/data/faculty";
import { testimonialsData } from "@/data/testimonials";
import { backgroundConfig } from "@/data/backgrounds";

interface SiteFooterProps {
  previewSample?: boolean;
}

export function SiteFooter({ previewSample = false }: SiteFooterProps) {
  const showFaculty = facultyData.length > 0 || previewSample;
  const showTestimonials = testimonialsData.length > 0 || previewSample;
  const previewSuffix = previewSample ? "?preview=sample" : "";

  return (
    <footer className="relative z-10 overflow-hidden bg-white/75 md:bg-white border-t border-[#2D262B]/12 pt-16 pb-12 lg:pt-24 lg:pb-14">
      {/* Subtle Architectural Temple Gopuram Background */}
      <div
        className="pointer-events-none select-none hidden md:block absolute right-2 bottom-0 w-64 lg:w-72"
        style={{ opacity: backgroundConfig.sections.footerGopuram.opacity }}
        aria-hidden="true"
      >
        <Image
          src={backgroundConfig.sections.footerGopuram.src}
          alt=""
          width={420}
          height={640}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="bkn-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#2D262B]/12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <Link href={`/${previewSuffix}`} className="inline-flex items-center gap-3.5 mb-5">
              <div className="relative w-12 h-12 shrink-0">
                <Image
                  src="/assets/bkn-logo.png"
                  alt="Brundavana Kalanikethana logo"
                  fill
                  sizes="48px"
                  className="object-contain mix-blend-multiply"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-[#2D262B]">
                  {siteConfig.brandName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#746770]">
                  Institute of Bharatanatyam · Bengaluru
                </p>
              </div>
            </Link>
            <p className="text-[15px] text-[#574C54] leading-relaxed max-w-sm">
              {siteConfig.tagline} Established in {siteConfig.establishedYear} by{" "}
              {siteConfig.founderName}.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B52754] mb-4">
              Institution
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <Link
                  href={`/${previewSuffix}`}
                  className="text-[#2D262B] hover:text-[#B52754] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href={`/about${previewSuffix}`}
                  className="text-[#2D262B] hover:text-[#B52754] transition-colors"
                >
                  About BKN
                </Link>
              </li>
              <li>
                <Link
                  href={`/founder${previewSuffix}`}
                  className="text-[#2D262B] hover:text-[#B52754] transition-colors"
                >
                  Vidushi Shreya Balaji
                </Link>
              </li>
              {showFaculty && (
                <li>
                  <Link
                    href={`/faculty${previewSuffix}`}
                    className="text-[#2D262B] hover:text-[#B52754] transition-colors"
                  >
                    Our Faculty
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href={`/performances${previewSuffix}`}
                  className="text-[#2D262B] hover:text-[#B52754] transition-colors"
                >
                  Performances
                </Link>
              </li>
              {showTestimonials && (
                <li>
                  <Link
                    href={`/testimonials${previewSuffix}`}
                    className="text-[#2D262B] hover:text-[#B52754] transition-colors"
                  >
                    The Journey Speaks
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href={`/gallery${previewSuffix}`}
                  className="text-[#2D262B] hover:text-[#B52754] transition-colors"
                >
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Training */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B52754] mb-4">
              Training &amp; Centres
            </h2>
            <ul className="space-y-2.5 text-[15px] mb-6">
              <li>
                <Link
                  href={`/training/courses${previewSuffix}`}
                  className="text-[#2D262B] hover:text-[#B52754] transition-colors"
                >
                  Courses &amp; Curriculum
                </Link>
              </li>
              <li>
                <Link
                  href={`/training/examinations${previewSuffix}`}
                  className="text-[#2D262B] hover:text-[#B52754] transition-colors"
                >
                  Examinations (KSGHU &amp; Gandharva)
                </Link>
              </li>
              <li>
                <Link
                  href={`/admissions${previewSuffix}`}
                  className="text-[#2D262B] hover:text-[#B52754] transition-colors"
                >
                  Branches &amp; Admissions
                </Link>
              </li>
            </ul>

            <p className="text-[12px] uppercase tracking-[0.12em] text-[#746770] mb-2">
              Bengaluru Centres
            </p>
            <p className="text-[14px] text-[#574C54]">
              {branchesData
                .map((b) =>
                  b.isMainBranch ? `${b.name} (Main Branch)` : b.name
                )
                .join(" · ")}
            </p>
          </div>

          {/* Official Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#B52754] mb-4">
              Official Contact
            </h2>
            <ul className="space-y-3 text-[15px] text-[#2D262B]">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-start gap-2.5 hover:text-[#B52754] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 mt-1 shrink-0 text-[#B52754]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              {siteConfig.contact.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:+91${phone}`}
                    className="inline-flex items-center gap-2.5 hover:text-[#B52754] transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0 text-[#B52754]" aria-hidden="true" />
                    <span>+91 {phone}</span>
                  </a>
                </li>
              ))}
              {branchesData[0]?.address && (
                <li className="pt-1">
                  {branchesData[0].mapsQuery ? (
                    <a
                      href={branchesData[0].mapsQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2.5 text-[14px] text-[#574C54] hover:text-[#B52754] transition-colors"
                    >
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#B52754]" aria-hidden="true" />
                      <span>
                        Main Branch: {branchesData[0].address}
                      </span>
                    </a>
                  ) : (
                    <span className="inline-flex items-start gap-2.5 text-[14px] text-[#574C54]">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#B52754]" aria-hidden="true" />
                      <span>
                        Main Branch: {branchesData[0].address}
                      </span>
                    </span>
                  )}
                </li>
              )}
            </ul>
            {siteConfig.contact.socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {siteConfig.contact.socialLinks.map((soc) => (
                  <a
                    key={soc.url}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#2D262B] underline underline-offset-4 hover:text-[#B52754]"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#746770]">
          <p>
            © {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
          </p>
          <p>Classical Bharatanatyam · Est. {siteConfig.establishedYear}</p>
        </div>
      </div>
    </footer>
  );
}
