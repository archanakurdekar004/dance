"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { backgroundConfig } from "@/data/backgrounds";

function MobileTranslucentBackdrop() {
  const pathname = usePathname();
  const isAbout = pathname === "/about";
  const isFounder = pathname === "/founder";

  const src = isAbout
    ? backgroundConfig.pages.about.src
    : isFounder
      ? backgroundConfig.pages.founder.src
      : backgroundConfig.mobileBackdrop.src;

  const opacity = isAbout
    ? backgroundConfig.pages.about.opacity
    : isFounder
      ? backgroundConfig.pages.founder.opacity
      : backgroundConfig.mobileBackdrop.opacity;

  return (
    <div
      className="md:hidden fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-white"
      aria-hidden="true"
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        className={
          isAbout
            ? "object-contain object-center scale-110 mix-blend-multiply"
            : "object-cover object-center"
        }
        style={{ opacity }}
      />
    </div>
  );
}

function ShellInner({
  children,
}: {
  children: (previewSample: boolean) => React.ReactNode;
}) {
  const searchParams = useSearchParams();
  const isEnvPreview = process.env.NEXT_PUBLIC_SHOW_SAMPLE_SECTIONS === "true";
  const previewSample = isEnvPreview || searchParams.get("preview") === "sample";

  return (
    <>
      <MobileTranslucentBackdrop />
      <SiteHeader previewSample={previewSample} />
      {previewSample && (
        <div
          role="note"
          className="relative z-10 bg-[#FFF2F5] border-b border-[#B52754]/20 py-2 px-4 text-center text-xs text-[#2D262B]"
        >
          <strong>Development Sample Preview Active:</strong> Displaying clearly
          labelled placeholder entries for sections awaiting institutional data.
        </div>
      )}
      <main id="main-content" className="flex-1 relative z-10">
        {children(previewSample)}
      </main>
      <SiteFooter previewSample={previewSample} />
    </>
  );
}

export function SiteShell({
  children,
}: {
  children: React.ReactNode | ((previewSample: boolean) => React.ReactNode);
}) {
  const renderChildren =
    typeof children === "function" ? children : () => children;

  return (
    <Suspense
      fallback={
        <>
          <MobileTranslucentBackdrop />
          <SiteHeader previewSample={false} />
          <main id="main-content" className="flex-1 relative z-10">
            {renderChildren(false)}
          </main>
          <SiteFooter previewSample={false} />
        </>
      }
    >
      <ShellInner>{renderChildren}</ShellInner>
    </Suspense>
  );
}
