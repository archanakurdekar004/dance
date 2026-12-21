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
    width?: number;
    height?: number;
  };
  images?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  }[];
  galleryCategory?: string;
  directionsUrl?: string;
  externalUrl?: string;
  posterOnly?: boolean;
  featuredOnHome?: boolean;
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
    "Poornaprajna Vidyapeetha Samsthe, Bengaluru",
  ],
  communityOutreach: {
    eyebrow: "Community Outreach",
    heading: "Spreading the Joy of Art",
    description:
      "Shreya Balaji shares the beauty of Bharatanatyam with the children of Belaku Shishu Kendra (orphanage home), nurturing creativity, confidence and love for the art form through dance.",
    image: {
      src: "/media/performance/Belaku Shishu Kendra.jpeg",
      alt: "Vidushi Shreya Balaji with the children of Belaku Shishu Kendra during Bharatanatyam outreach sessions",
    },
  },
  collaborationsHeading: "Artistic Collaborations with Brands",
  collaborationsIntro:
    "Beyond conventional performance platforms, BKN actively explores creative collaborations that bring classical dance into dialogue with contemporary artistic expressions.",
  collaborationsOuttro:
    "Through such associations, BKN continues to explore innovative ways of presenting classical dance while remaining rooted in its cultural identity.",
  collaborations: [
    {
      name: "Ival In Mabia",
      description:
        "An artistic collaboration featuring the young dancers of BKN, celebrating the grace, vibrancy and expressive beauty of Bharatanatyam. A special collaborative presentation featuring the senior dancers further showcased the artistic maturity and versatility of its performers.",
      image: {
        src: "/media/performance/ival.jpeg",
        alt: "BKN dancers displaying traditional red alta-adorned palms during a collaborative shoot",
      },
    },
    {
      name: "Angulam, curated by Josika & Mayakriya Silver",
      description:
        "Brundavana Kalanikethana (BKN) collaborated with Angulam, a practice-saree brand curated by Josika, and Mayakriya Silver, a 925 sterling silver jewellery brand, in a creative celebration of tradition and artistry. The collaboration beautifully brought together the elegance of Indian textiles and the charm of silver jewellery, showcased through the grace and timeless aesthetics of Bharatanatyam.",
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
        src: "/media/performance/Kalakar.jpeg",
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
    id: "2026-medai-margazhi-samanvaya",
    title: "Medai Margazhi — Samanvaya",
    date: "2026-12-25",
    time: "5:00 PM to 6:00 PM IST",
    venue: "MEDAI Bengaluru",
    location: "Richmond Town, Bengaluru",
    category: "Festivals & Cultural Events",
    posterOnly: true,
    images: [
      {
        src: "/media/upcoming/samanvaya-landscape.jpg",
        alt: "Medai Margazhi — Samanvaya by Vid. Smt. Shreya Balaji on 25 December 2026 at 5:00 PM at MEDAI Bengaluru",
        width: 1192,
        height: 647,
      },
      {
        src: "/media/upcoming/samanvaya-portrait.jpg",
        alt: "Samanvaya — Sacred union of Movement and Meaning, Medai Margazhi presents Vid. Smt. Shreya Balaji on Friday, 25 December, 5 PM to 6 PM at Richmond Town, Bengaluru (Tickets on kynhood.com)",
        width: 1087,
        height: 1425,
      },
    ],
  },
  {
    id: "2026-swanaadam-festival",
    title: "Swanaadam — Festival of Arts",
    date: "2026-12-20",
    venue: "Dr Rajkumar Indoor Stadium",
    location: "Mahalakshmi Layout, Bengaluru",
    category: "Festivals & Cultural Events",
    posterOnly: true,
    image: {
      src: "/media/upcoming/swanaadam.jpg",
      alt: "Swanaadam Festival of Arts — An evening of Bharatanatyam presented by Brundavana Kalanikethana on Sunday, 20 December 2026 at Dr Rajkumar Indoor Stadium, Mahalakshmi Layout, Bengaluru",
    },
  },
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
  // 2026
  {
    id: "2026-tirumala-pallavotsava",
    title: "Tirumala Tirupathi Devasthanam Srivari Pallavotsava",
    date: "2026",
    venue: "Annual Srivari Pallavotsava",
    location: "Tirumala",
    category: "Festivals & Cultural Events",
    featuredOnHome: true,
    featuredNote:
      "Performed in the esteemed presence of Yaduveer Krishnadatta Chamaraja Wadiyar and Pramoda Devi Wadiyar – a memorable milestone in BKN’s journey.",
    image: {
      src: "/media/performance/Tirupati.jpeg",
      alt: "BKN dancers performing at the Annual Srivari Pallavotsava in Tirumala",
    },
    galleryCategory: "performance",
  },
  {
    id: "2026-udupi-ranjangana",
    title: "Rajangana, Sri Krishna Temple",
    date: "2026",
    venue: "Organised by Shiroor Matha",
    location: "Udupi",
    category: "Temple Performances",
    featuredOnHome: true,
    image: {
      src: "/media/performance/Udupi.jpeg",
      alt: "BKN ensemble performing at Ranjangana, Sri Krishna Temple, Udupi organised by Shiroor Matha",
    },
    galleryCategory: "performance",
  },
  {
    id: "2026-melukote-cheluvanarayana",
    title: "Sri Cheluvanarayana Swamy Temple",
    date: "2026",
    venue: "Sri Cheluvanarayana Swamy Temple",
    location: "Melukote",
    category: "Temple Performances",
    image: {
      src: "/media/performance/Melkote.jpeg",
      alt: "BKN dancers in classical Bharatanatyam formation at Sri Cheluvanarayana Swamy Temple, Melukote",
    },
    galleryCategory: "performance",
  },
  {
    id: "2026-kannika-parameshwari",
    title: "Kannika Parameshwari Temple",
    date: "2026",
    venue: "Kannika Parameshwari Temple",
    location: "Bengaluru",
    category: "Temple Performances",
    image: {
      src: "/media/performance/Kanika parameshwari.jpeg",
      alt: "Vidushi Shreya Balaji with BKN performers at Kannika Parameshwari Temple, Bengaluru",
    },
    galleryCategory: "performance",
  },
  // 2025
  {
    id: "2025-mantralaya-vaibhavotsava",
    title: "Sri Raghavendra Guru Vaibhavotsava",
    date: "2025",
    venue: "Sri Raghavendra Guru Vaibhavotsava",
    location: "Mantralaya",
    category: "Festivals & Cultural Events",
    featuredOnHome: true,
    image: {
      src: "/media/performance/Mantralayam.jpeg",
      alt: "BKN students performing at Sri Raghavendra Guru Vaibhavotsava in Mantralaya",
    },
    galleryCategory: "performance",
  },
  {
    id: "2025-mysuru-inner-wheel",
    title: "International Inner Wheel Club event",
    date: "2025",
    venue: "International Inner Wheel Club event",
    location: "Mysuru",
    category: "Festivals & Cultural Events",
    image: {
      src: "/media/performance/inner wheel district.jpeg",
      alt: "BKN dancers performing a Devi formation at the International Inner Wheel Club event in Mysuru",
    },
    galleryCategory: "performance",
  },
  // 2024
  {
    id: "2024-nupura-naada",
    title: "Nupura Naada Dance Festival",
    date: "2024",
    venue: "Organised by Sanjeevini Kala Samsthe",
    category: "Festivals & Cultural Events",
    featuredOnHome: true,
    image: {
      src: "/media/performance/nupuranada.jpeg",
      alt: "Vidushi Shreya Balaji with BKN dancers at Nupura Naada Dance Festival",
    },
    galleryCategory: "performance",
  },
  // 2023
  {
    id: "2023-horanadu-annapoorneshwari",
    title: "Sri Kshetra Annapoorneshwari Temple",
    date: "2023",
    venue: "Sri Kshetra Annapoorneshwari Temple",
    location: "Horanadu",
    category: "Temple Performances",
    featuredOnHome: true,
    image: {
      src: "/media/performance/Hornnadu.jpeg",
      alt: "BKN ensemble performing on stage at Sri Kshetra Annapoorneshwari Temple, Horanadu",
    },
    galleryCategory: "performance",
  },
  {
    id: "2023-kukke-subramanya",
    title: "Kukke Subramanya Temple",
    date: "2023",
    venue: "Kukke Subramanya Temple",
    category: "Temple Performances",
    image: {
      src: "/media/performance/kukke.jpeg",
      alt: "Vidushi Shreya Balaji with BKN dancers for Kukke Subramanya Temple presentation",
    },
    galleryCategory: "performance",
  },
  {
    id: "2023-maheshwari-temple",
    title: "Maheshwari Temple",
    date: "2023",
    venue: "Maheshwari Temple",
    location: "Bengaluru",
    category: "Temple Performances",
    image: {
      src: "/media/performance/Maheshwari .jpeg",
      alt: "BKN dancers performing in synchronised classical posture at Maheshwari Temple, Bengaluru",
    },
    galleryCategory: "performance",
  },
];
