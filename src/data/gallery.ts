export interface GalleryMediaItem {
  id: string;
  type: "image" | "video";
  src: string;
  alt: string;
  category: string;
}
