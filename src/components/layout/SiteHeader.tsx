"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { facultyData } from "@/data/faculty";
import { testimonialsData } from "@/data/testimonials";

interface SiteHeaderProps {
  previewSample?: boolean;
}

export function SiteHeader({ previewSample = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"about" | "training" | null>(
    null
  );
  const [isPastHero, setIsPastHero] = useState(false);
  const [hasScrolledTop, setHasScrolledTop] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const isHome = pathname === "/";
  const isOverDarkHero = isHome && !isPastHero;

  const showFaculty = facultyData.length > 0 || previewSample;
  const showTestimonials = testimonialsData.length > 0 || previewSample;
  const previewSuffix = previewSample ? "?preview=sample" : "";

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function handleScroll() {
      setHasScrolledTop(window.scrollY > 20);
      if (pathname !== "/") {
        setIsPastHero(true);
        return;
      }
      const heroEl = document.getElementById("home-hero");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        // Stay in dark hero theme until the hero section finishes passing under the navbar
        setIsPastHero(rect.bottom <= 88);
      } else {
        setIsPastHero(window.scrollY >= window.innerHeight - 88);
      }
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const aboutItems = [
    { label: "About BKN", href: `/about${previewSuffix}` },
    { label: "Vidushi Shreya Balaji", href: `/founder${previewSuffix}` },
    ...(showFaculty
      ? [{ label: "Our Faculty", href: `/faculty${previewSuffix}` }]
      : []),
  ];

  const trainingItems = [
    { label: "Courses & Curriculum", href: `/training/courses${previewSuffix}` },
    {
      label: "Board Examinations",
      href: `/training/examinations${previewSuffix}`,
    },
  ];

  return (
    <header
      ref={headerRef}
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0 w-full"
      } z-40 transition-all duration-300 ${
        isOverDarkHero
          ? hasScrolledTop
            ? "bg-[#0C090B]/75 backdrop-blur-sm border-b border-white/10"
            : "bg-gradient-to-b from-[#0C090B]/75 via-[#0C090B]/35 to-transparent border-b border-white/10"
          : "bg-white/95 backdrop-blur-sm border-b border-[#2D262B]/10"
      }`}
    >
      <div
        className={`bkn-container flex items-center justify-between transition-all duration-300 ${
          isOverDarkHero ? "h-24" : "h-20"
        }`}
      >
        {/* Brand Mark */}
        <Link
          href={`/${previewSuffix}`}
          className="flex items-center gap-3.5 min-h-[44px] py-1 group"
        >
          <div
            className={`relative shrink-0 overflow-hidden transition-all duration-300 ${
              isOverDarkHero ? "w-14 h-14 sm:w-16 sm:h-16" : "w-11 h-11"
            }`}
          >
            <Image
              src={
                isOverDarkHero
                  ? "/assets/bkn-logo-hero.png"
                  : "/assets/bkn-logo.png"
              }
              alt="Brundavana Kalanikethana crest"
              fill
              sizes="64px"
              className={`object-contain ${
                isOverDarkHero ? "" : "mix-blend-multiply"
              }`}
              priority
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span
              className={`font-serif text-lg sm:text-xl font-semibold tracking-tight transition-colors ${
                isOverDarkHero
                  ? "text-white group-hover:text-[#FF8DB0]"
                  : "text-[#2D262B] group-hover:text-[#B52754]"
              }`}
            >
              Brundavana Kalanikethana<sup className="text-[10px] ml-0.5">®</sup>
            </span>
            <span
              className={`text-[11px] uppercase tracking-[0.14em] transition-colors ${
                isOverDarkHero ? "text-white/75" : "text-[#746770]"
              }`}
            >
              Institute of Bharatanatyam
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          <Link
            href={`/${previewSuffix}`}
            className={`px-3 py-2 min-h-[44px] inline-flex items-center text-[15px] transition-colors ${
              pathname === "/"
                ? isOverDarkHero
                  ? "text-[#FF8DB0] font-medium"
                  : "text-[#B52754] font-medium"
                : isOverDarkHero
                  ? "text-white/90 hover:text-[#FF8DB0]"
                  : "text-[#2D262B] hover:text-[#B52754]"
            }`}
          >
            Home
          </Link>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("about")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === "about"}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown(openDropdown === "about" ? null : "about")
              }
              className={`px-3 py-2 min-h-[44px] inline-flex items-center gap-1 text-[15px] transition-colors ${
                ["/about", "/founder", "/faculty"].includes(pathname)
                  ? "text-[#B52754] font-medium"
                  : isOverDarkHero
                    ? "text-white/90 hover:text-[#FF8DB0]"
                    : "text-[#2D262B] hover:text-[#B52754]"
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === "about" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === "about" && (
              <div className="absolute left-0 top-full pt-1 w-56">
                <ul className="bg-white border border-[#2D262B]/12 rounded-[8px] py-2 shadow-sm">
                  {aboutItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block px-4 py-2.5 text-[14px] text-[#2D262B] hover:bg-[#FFF2F5] hover:text-[#B52754] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Training Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("training")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === "training"}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown(openDropdown === "training" ? null : "training")
              }
              className={`px-3 py-2 min-h-[44px] inline-flex items-center gap-1 text-[15px] transition-colors ${
                pathname.startsWith("/training")
                  ? "text-[#B52754] font-medium"
                  : isOverDarkHero
                    ? "text-white/90 hover:text-[#FF8DB0]"
                    : "text-[#2D262B] hover:text-[#B52754]"
              }`}
            >
              <span>Training</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === "training" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {openDropdown === "training" && (
              <div className="absolute left-0 top-full pt-1 w-56">
                <ul className="bg-white border border-[#2D262B]/12 rounded-[8px] py-2 shadow-sm">
                  {trainingItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block px-4 py-2.5 text-[14px] text-[#2D262B] hover:bg-[#FFF2F5] hover:text-[#B52754] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <Link
            href={`/performances${previewSuffix}`}
            className={`px-3 py-2 min-h-[44px] inline-flex items-center text-[15px] transition-colors ${
              pathname === "/performances"
                ? "text-[#B52754] font-medium"
                : isOverDarkHero
                  ? "text-white/90 hover:text-[#FF8DB0]"
                  : "text-[#2D262B] hover:text-[#B52754]"
            }`}
          >
            Performances
          </Link>

          {showTestimonials && (
            <Link
              href={`/testimonials${previewSuffix}`}
              className={`px-3 py-2 min-h-[44px] inline-flex items-center text-[15px] transition-colors ${
                pathname === "/testimonials"
                  ? "text-[#B52754] font-medium"
                  : isOverDarkHero
                    ? "text-white/90 hover:text-[#FF8DB0]"
                    : "text-[#2D262B] hover:text-[#B52754]"
              }`}
            >
              The Journey Speaks
            </Link>
          )}

          <Link
            href={`/gallery${previewSuffix}`}
            className={`px-3 py-2 min-h-[44px] inline-flex items-center text-[15px] transition-colors ${
              pathname === "/gallery"
                ? "text-[#B52754] font-medium"
                : isOverDarkHero
                  ? "text-white/90 hover:text-[#FF8DB0]"
                  : "text-[#2D262B] hover:text-[#B52754]"
            }`}
          >
            Gallery
          </Link>

          <Link
            href={`/admissions${previewSuffix}`}
            className="ml-2 px-5 py-2.5 min-h-[44px] inline-flex items-center rounded-[6px] bg-[#B52754] text-white text-[14px] font-medium hover:bg-[#991D44] transition-colors"
          >
            Branches &amp; Admissions
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] transition-colors ${
            isOverDarkHero
              ? "text-white hover:bg-white/10"
              : "text-[#2D262B] hover:bg-[#FFF2F5]"
          }`}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#2D262B]/10 bg-white px-5 py-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              href={`/${previewSuffix}`}
              className="py-3 px-2 min-h-[44px] flex items-center text-base text-[#2D262B] hover:text-[#B52754] border-b border-[#2D262B]/8"
            >
              Home
            </Link>

            <div className="py-2 border-b border-[#2D262B]/8">
              <p className="px-2 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#746770]">
                About
              </p>
              {aboutItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-2.5 px-4 min-h-[44px] flex items-center text-[15px] text-[#2D262B] hover:text-[#B52754]"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="py-2 border-b border-[#2D262B]/8">
              <p className="px-2 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#746770]">
                Training
              </p>
              {trainingItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-2.5 px-4 min-h-[44px] flex items-center text-[15px] text-[#2D262B] hover:text-[#B52754]"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href={`/performances${previewSuffix}`}
              className="py-3 px-2 min-h-[44px] flex items-center text-base text-[#2D262B] hover:text-[#B52754] border-b border-[#2D262B]/8"
            >
              Performances
            </Link>

            {showTestimonials && (
              <Link
                href={`/testimonials${previewSuffix}`}
                className="py-3 px-2 min-h-[44px] flex items-center text-base text-[#2D262B] hover:text-[#B52754] border-b border-[#2D262B]/8"
              >
                The Journey Speaks
              </Link>
            )}

            <Link
              href={`/gallery${previewSuffix}`}
              className="py-3 px-2 min-h-[44px] flex items-center text-base text-[#2D262B] hover:text-[#B52754] border-b border-[#2D262B]/8"
            >
              Gallery
            </Link>

            <Link
              href={`/admissions${previewSuffix}`}
              className="mt-4 py-3 px-5 min-h-[44px] flex items-center justify-center rounded-[6px] bg-[#B52754] text-white text-[15px] font-medium hover:bg-[#991D44]"
            >
              Branches &amp; Admissions
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
