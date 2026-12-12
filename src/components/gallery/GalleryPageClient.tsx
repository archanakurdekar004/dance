"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { GallerySection } from "@/components/gallery/GallerySection";
import { LotusOutline } from "@/components/illustrations/BknIllustrations";
import { GalleryMediaItem } from "@/data/gallery";

export function GalleryPageClient({
  categories,
  items,
}: {
  categories: string[];
  items: GalleryMediaItem[];
}) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  return (
    <SiteShell>
      <article>
        <section className="relative overflow-hidden bg-[#FFF2F5]/75 md:bg-[#FFF2F5] pt-14 pb-16 lg:pt-24 lg:pb-20 border-b border-[#2D262B]/10">
          <div
            className="pointer-events-none select-none hidden md:block absolute -right-10 top-6 w-64 text-[#B52754]/15"
            aria-hidden="true"
          >
            <LotusOutline className="w-full h-auto" />
          </div>
          <div className="bkn-container relative z-10">
            <p className="bkn-label mb-4">Photographic &amp; Video Exhibition</p>
            <h1 className="bkn-page-title font-serif text-[#2D262B] max-w-3xl">
              Gallery &amp;{" "}
              <em className="italic font-normal text-[#B52754]">Archives</em>
            </h1>
            <p className="mt-6 text-lg text-[#574C54] max-w-2xl leading-relaxed">
              Curated moments from Brundavana Kalanikethana&apos;s temple
              presentations, cultural festivals, annual showcases, studio
              classes and artistic collaborations.
            </p>
          </div>
        </section>

        <GallerySection
          items={items}
          categories={categories}
          initialCategory={initialCategory}
        />
      </article>
    </SiteShell>
  );
}
