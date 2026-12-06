"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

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
      <SiteHeader previewSample={previewSample} />
      {previewSample && (
        <div
          role="note"
          className="bg-[#FFF2F5] border-b border-[#B52754]/20 py-2 px-4 text-center text-xs text-[#2D262B]"
        >
          <strong>Development Sample Preview Active:</strong> Displaying clearly
          labelled placeholder entries for sections awaiting institutional data.
        </div>
      )}
      <main id="main-content" className="flex-1">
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
          <SiteHeader previewSample={false} />
          <main id="main-content" className="flex-1">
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
