import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getGalleryMedia } from "@/lib/mediaGallery";
import { GalleryPageClient } from "@/components/gallery/GalleryPageClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographic and video archive of Brundavana Kalanikethana across performances, annual day celebrations, studio classes, examinations and collaborations.",
};

export default function GalleryPage() {
  const { categories, items } = getGalleryMedia();

  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <GalleryPageClient categories={categories} items={items} />
    </Suspense>
  );
}
