import fs from "fs";
import path from "path";
import { GalleryMediaItem } from "@/data/gallery";

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov"]);

const IMPORTANT_GALLERY_FOLDER = "important gallery section";

function getMediaType(filename: string): "image" | "video" | null {
  const ext = path.extname(filename).toLowerCase();
  if (IMAGE_EXTS.has(ext)) return "image";
  if (VIDEO_EXTS.has(ext)) return "video";
  return null;
}

export function getSlidingMedia(): GalleryMediaItem[] {
  const slidingDir = path.join(process.cwd(), "public", "media", "Sliding");
  if (!fs.existsSync(slidingDir)) return [];

  const files = fs
    .readdirSync(slidingDir, { withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));

  const items: GalleryMediaItem[] = [];
  files.forEach((file, idx) => {
    const type = getMediaType(file);
    if (!type) return;
    items.push({
      id: `sliding-${idx}`,
      type,
      src: `/media/Sliding/${file}`,
      alt: "Brundavana Kalanikethana Bharatanatyam photograph",
      category: "Sliding",
    });
  });

  return items;
}

export function getGalleryMedia(): {
  categories: string[];
  items: GalleryMediaItem[];
} {
  const galleryDir = path.join(
    process.cwd(),
    "public",
    "media",
    IMPORTANT_GALLERY_FOLDER
  );
  if (!fs.existsSync(galleryDir)) {
    return { categories: ["All"], items: [] };
  }

  const files = fs
    .readdirSync(galleryDir, { withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) => d.name)
    .sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
    );

  const items: GalleryMediaItem[] = [];
  files.forEach((file, idx) => {
    const type = getMediaType(file);
    if (!type) return;
    items.push({
      id: `important-gallery-${idx}`,
      type,
      src: encodeURI(`/media/${IMPORTANT_GALLERY_FOLDER}/${file}`),
      alt: `Brundavana Kalanikethana gallery moment ${idx + 1}`,
      category: "All",
    });
  });

  return {
    categories: ["All"],
    items,
  };
}
