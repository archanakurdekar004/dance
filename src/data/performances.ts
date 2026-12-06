export type PerformanceCategory =
  | "Temple Performances"
  | "Festivals & Cultural Events"
  | "Annual Showcase"
  | "Stage Productions"
  | "Workshops & Seminars"
  | "Brand Collaborations & Media Appearances";

export interface PerformanceItem {
  id: string;
  title: string;
  /** ISO 8601 string: "2025", "2025-11", or "2025-11-14". Only known precision is displayed. */
  date: string;
  endDate?: string;
  time?: string;
  venue?: string;
  location?: string;
  category: PerformanceCategory;
  description?: string;
  featuredNote?: string;
  image?: {
    src: string;
    alt: string;
  };
  galleryCategory?: string;
  directionsUrl?: string;
  externalUrl?: string;
  isPlaceholder?: boolean;
}

export const performancesIntro = {
  heading: "Taking Tradition Beyond the Classroom.",
  description:
    "At Brundavana Kalanikethana, performance is an integral part of a dancer's learning journey. Through annual showcases, temple presentations, cultural festivals and collaborative productions, BKN continues to create meaningful platforms for its students to celebrate and share the art of Bharatanatyam.",
  upcomingEmptyMessage: "New performances will be announced soon.",
  annualShowcases: {
    heading: "Annual Showcases",
    description:
      "The annual showcase of Brundavana Kalanikethana is a much-awaited celebration of the institution's artistic journey. Bringing together students across all levels of training, the showcase provides every child an opportunity to perform on stage, gain valuable performance experience and present their learning before an audience. It is a celebration of dedication, progress, teamwork and the collective spirit of the BKN family.",
  },
  otherNotablePlatformsHeading: "Other Notable Performance Platforms",
  otherNotablePlatformsIntro:
    "These platforms have provided BKN students with enriching opportunities to perform in spiritually and culturally significant settings, strengthening their connection with the artistic and devotional dimensions of Bharatanatyam.",
  otherNotablePlatforms: [
    "Jayam – Arivo Pro Academy event",
    "Haridasa Manjari – Vajrakshetra, Bengaluru",
    "Sri Raghavendra Swamy Aradhana Mahotsava, Jigani",
    "Ragigudda Sri Prasanna Anjaneya Temple, Bengaluru",
    "Sri Rama Mandira, Bengaluru – Rama Navami celebrations",
    "Kalkunte Agrahara – Sri Ramanujacharya Thirunakshatra celebrations",
    "Ranjangana, Sri Krishna Temple, Udupi, organised by Shiroor Matha",
    "Poornaprajna Vidyapeetha Samsthe, Bengaluru",
  ],
  collaborationsHeading: "Artistic Collaborations with Brands",
  collaborationsIntro:
    "Beyond conventional performance platforms, BKN actively explores creative collaborations that bring classical dance into dialogue with contemporary artistic expressions.",
  collaborationsOuttro:
    "Through such associations, BKN continues to explore innovative ways of presenting classical dance while remaining rooted in its cultural identity.",
  collaborations: [
    {
      name: "Ivalin Mabia",
      description:
        "An artistic collaboration featuring the young dancers of BKN, celebrating the grace, vibrancy and expressive beauty of Bharatanatyam. A special collaborative presentation featuring the senior dancers further showcased the artistic maturity and versatility of its performers.",
      image: {
        src: "/media/brand-collab/alta-palms-circle.jpg",
        alt: "BKN dancers displaying traditional red alta-adorned palms during a collaborative shoot",
      },
    },
    {
      name: "Angulam, curated by Josika",
      description:
        "A creative collaboration with Angulam, a practice-saree brand curated by Josika, featuring the senior dancers of BKN. It brought together the elegance of traditional Indian textiles and the timeless aesthetics of Bharatanatyam.",
      image: {
        src: "/media/brand-collab/angulam-steps-mudras.jpg",
        alt: "Senior BKN dancers in Angulam handloom practice sarees seated on carved stone steps in classical mudras",
      },
    },
    {
      name: "Kalakar",
      description:
        "A creative promotional feature in which BKN presented a short advertisement showcasing Kalakar's dupatta collection.",
      image: {
        src: "/media/brand-collab/angulam-steps-ensemble.jpg",
        alt: "BKN senior dancers presenting expressive classical postures in traditional handloom attire",
      },
    },
  ],
};

/**
 * Single editable performances dataset.
 * Upcoming vs. Previous is computed automatically in IST (Asia/Kolkata).
 * Entries with year-only ("2026") or year-month ("2026-12") dates are always treated as Previous.
 */
export const performancesData: PerformanceItem[] = [
  {
    id: "dev-sample-upcoming",
    title: "[Placeholder] Performance Title",
    date: "2027-02-14",
    time: "6:00 PM IST",
    venue: "[Venue to be confirmed]",
    location: "Bengaluru",
    category: "Annual Showcase",
    description:
      "Sample entry for development preview of the upcoming schedule layout, directions and calendar export.",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Bengaluru",
    isPlaceholder: true,
  },
  {
    id: "2026-melukote-cheluvanarayana",
    title: "Sri Cheluvanarayana Swamy Temple",
    date: "2026",
    venue: "Sri Cheluvanarayana Swamy Temple",
    location: "Melukote",
    category: "Temple Performances",
    image: {
      src: "/media/performance/temple-pillars-ensemble.jpg",
      alt: "BKN dancers seated on carved temple mandapa steps in royal blue and crimson Bharatanatyam costumes",
    },
    galleryCategory: "Temple Performances",
  },
  {
    id: "2026-kannika-parameshwari",
    title: "Kannika Parameshwari Temple",
    date: "2026",
    venue: "Kannika Parameshwari Temple",
    location: "Bengaluru",
    category: "Temple Performances",
    galleryCategory: "Temple Performances",
  },
  {
    id: "2025-mantralaya-vaibhavotsava",
    title: "Sri Raghavendra Guru Vaibhavotsava",
    date: "2025",
    venue: "Sri Raghavendra Guru Vaibhavotsava",
    location: "Mantralaya",
    category: "Festivals & Cultural Events",
    image: {
      src: "/media/performance/stage-ensemble-magenta.jpg",
      alt: "BKN ensemble performing synchronised Bharatanatyam choreography on stage in magenta and teal costumes",
    },
    galleryCategory: "Festivals & Cultural Events",
  },
  {
    id: "2025-mysuru-inner-wheel",
    title: "International Inner Wheel Club event",
    date: "2025",
    venue: "International Inner Wheel Club event",
    location: "Mysuru",
    category: "Festivals & Cultural Events",
    galleryCategory: "Festivals & Cultural Events",
  },
  {
    id: "2025-nupura-naada",
    title: "Nupura Naada Dance Festival",
    date: "2025",
    venue: "Organised by Sanjeevini Kala Samsthe",
    category: "Festivals & Cultural Events",
    image: {
      src: "/media/performance/multi-arm-formation.jpg",
      alt: "BKN dancers performing a dramatic multi-arm Devi formation on stage",
    },
    galleryCategory: "Festivals & Cultural Events",
  },
  {
    id: "2025-tirumala-pallavotsava",
    title: "Annual Srivari Pallavotsava",
    date: "2025",
    venue: "Annual Srivari Pallavotsava",
    location: "Tirumala",
    category: "Festivals & Cultural Events",
    featuredNote:
      "Performed in the esteemed presence of Yaduveer Krishnadatta Chamaraja Wadiyar and Pramoda Devi Wadiyar, a memorable milestone in BKN's journey.",
    image: {
      src: "/media/performance/ensemble-orange-purple.jpg",
      alt: "Vidushi Shreya Balaji with BKN senior performers in orange and purple Bharatanatyam costumes",
    },
    galleryCategory: "Festivals & Cultural Events",
  },
  {
    id: "2023-horanadu-annapoorneshwari",
    title: "Sri Kshetra Annapoorneshwari Temple",
    date: "2023",
    venue: "Sri Kshetra Annapoorneshwari Temple",
    location: "Horanadu",
    category: "Temple Performances",
    image: {
      src: "/media/performance/outdoor-courtyard-group.jpg",
      alt: "BKN dancers in traditional practice sarees performing a classical mudra formation in a temple courtyard",
    },
    galleryCategory: "Temple Performances",
  },
  {
    id: "2023-kukke-subramanya",
    title: "Kukke Subramanya Temple",
    date: "2023",
    venue: "Kukke Subramanya Temple",
    category: "Temple Performances",
    galleryCategory: "Temple Performances",
  },
  {
    id: "2023-maheshwari-temple",
    title: "Maheshwari Temple",
    date: "2023",
    venue: "Maheshwari Temple",
    location: "Bengaluru",
    category: "Temple Performances",
    image: {
      src: "/media/performance/evening-temple-group.jpg",
      alt: "Vidushi Shreya Balaji with BKN dancers following an evening temple presentation in Bengaluru",
    },
    galleryCategory: "Temple Performances",
  },
];
