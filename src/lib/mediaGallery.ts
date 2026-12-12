import fs from "fs";
import path from "path";
import { GalleryMediaItem } from "@/data/gallery";

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov"]);

const EXCLUDED_GALLERY_FOLDERS = new Set([
  "sliding",
  "faculty",
  "founder",
  "testimonials",
  "background",
]);

const PREFERRED_FOLDER_ORDER = [
  "performance",
  "annual-day",
  "brand-collab",
  "classes",
  "exams",
  "upcoming",
];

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
  const mediaRoot = path.join(process.cwd(), "public", "media");
  if (!fs.existsSync(mediaRoot)) {
    return { categories: ["All"], items: [] };
  }

  const dirs = fs
    .readdirSync(mediaRoot, { withFileTypes: true })
    .filter(
      (d) =>
        d.isDirectory() &&
        !EXCLUDED_GALLERY_FOLDERS.has(d.name.toLowerCase())
    )
    .map((d) => d.name)
    .sort((a, b) => {
      const ia = PREFERRED_FOLDER_ORDER.indexOf(a);
      const ib = PREFERRED_FOLDER_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });

  const items: GalleryMediaItem[] = [];
  const activeFolders: string[] = [];

  for (const folder of dirs) {
    const folderPath = path.join(mediaRoot, folder);
    const files = fs
      .readdirSync(folderPath, { withFileTypes: true })
      .filter((d) => d.isFile())
      .map((d) => d.name)
      .sort((a, b) => a.localeCompare(b));

    let folderHasMedia = false;
    files.forEach((file, idx) => {
      const type = getMediaType(file);
      if (!type) return;
      folderHasMedia = true;
      items.push({
        id: `${folder}-${idx}`,
        type,
        src: `/media/${folder}/${file}`,
        alt: `Brundavana Kalanikethana — ${folder}`,
        category: folder,
      });
    });

    if (folderHasMedia) {
      activeFolders.push(folder);
    }
  }

  return {
    categories: ["All", ...activeFolders],
    items,
  };
}
