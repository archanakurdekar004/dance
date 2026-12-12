/**
 * Central configuration for background photography & decorative motifs.
 * Update any image `src` or `opacity` (0 to 1) here in one place.
 */
export const backgroundConfig = {
  /**
   * Fixed translucent portrait behind all scrolling sections on mobile (< 768px).
   */
  mobileBackdrop: {
    src: "/media/founder/transparency.jpeg",
    opacity: 0.5,
  },

  /**
   * Page-specific mobile & section background overrides.
   */
  pages: {
    about: {
      src: "/media/Natarajaaaa.jpeg",
      opacity: 0.32,
    },
    founder: {
      src: "/media/founder/transparency 2.jpeg",
      opacity: 0.7,
    },
  },

  /**
   * Decorative section background motifs on white sections.
   */
  sections: {
    rootsGopuram: {
      src: "/media/Natarajaaaa.jpeg",
      opacity: 0.28,
    },
    rootsLotusVine: {
      src: "/media/BACKGROUND/FLOWER RIGHTCORNER.png",
      opacity: 0.25,
    },
    founderLotus: {
      src: "/media/BACKGROUND/Elegant Lotus and Bharatanatyam Heritage.png",
      opacity: 0.3,
    },
    facultyHeritage: {
      src: "/media/BACKGROUND/Elegant Lotus and Bharatanatyam Heritage.png",
      opacity: 0.3,
    },
    coursesPillar: {
      src: "/media/BACKGROUND/WhatsApp Image 2026-12-11 at 5.30.34 PM (1).png",
      opacity: 0.22,
    },
    testimonialsVineLeft: {
      src: "/media/BACKGROUND/FLOWER RIGHTCORNER.png",
      opacity: 0.5,
    },
    testimonialsVineRight: {
      src: "/media/BACKGROUND/FLOWER LEFT.png",
      opacity: 0.5,
    },
    previousPerformancesGopuram: {
      src: "/media/BACKGROUND/WhatsApp Image 2026-12-11 at 5.30.34 PM (1).png",
      opacity: 0.16,
    },
    galleryVineLeft: {
      src: "/media/BACKGROUND/FLOWER RIGHTCORNER.png",
      opacity: 0.5,
    },
    galleryVineRight: {
      src: "/media/BACKGROUND/FLOWER LEFT.png",
      opacity: 0.5,
    },
    footerGopuram: {
      src: "/media/BACKGROUND/WhatsApp Image 2026-12-11 at 5.30.34 PM.png",
      opacity: 0.18,
    },
  },
} as const;
