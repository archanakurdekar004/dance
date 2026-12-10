export type GalleryCategory =
  | "All"
  | "Temple Performances"
  | "Festivals & Cultural Events"
  | "Annual Day Celebrations"
  | "Stage Productions"
  | "Classroom & Rehearsal Moments"
  | "Workshops & Seminars"
  | "Brand Collaborations & Media Appearances";

export interface GalleryMediaItem {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  aspect: "landscape" | "portrait" | "square";
  featuredOnHome?: boolean;
}

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Temple Performances",
  "Festivals & Cultural Events",
  "Annual Day Celebrations",
  "Stage Productions",
  "Classroom & Rehearsal Moments",
  "Workshops & Seminars",
  "Brand Collaborations & Media Appearances",
];

export const galleryItems: GalleryMediaItem[] = [
  {
    id: "gal-1",
    type: "image",
    src: "/media/performance/Melkote.jpeg",
    alt: "BKN dancers in classical Bharatanatyam formation at Sri Cheluvanarayana Swamy Temple, Melukote",
    caption: "Sri Cheluvanarayana Swamy Temple, Melukote",
    category: "Temple Performances",
    aspect: "landscape",
    featuredOnHome: true,
  },
  {
    id: "gal-2",
    type: "image",
    src: "/media/performance/annual day 2.jpeg",
    alt: "BKN ensemble performing synchronised Bharatanatyam posture in magenta and teal costumes on stage",
    caption: "Stage formation in synchronised classical posture",
    category: "Stage Productions",
    aspect: "landscape",
    featuredOnHome: true,
  },
  {
    id: "gal-3",
    type: "image",
    src: "/media/brand-collab/angulam-steps-mudras.jpg",
    alt: "Senior BKN dancers in Angulam handloom practice sarees seated on stone steps demonstrating mudras",
    caption: "Angulam, curated by Josika — practice-saree artistic collaboration",
    category: "Brand Collaborations & Media Appearances",
    aspect: "landscape",
    featuredOnHome: true,
  },
  {
    id: "gal-4",
    type: "image",
    src: "/media/annual-day/annual-stage-green.jpg",
    alt: "Young BKN students performing together on Annual Day stage in emerald and gold costumes",
    caption: "Annual Showcase — BKN students united in Natyarambha",
    category: "Annual Day Celebrations",
    aspect: "landscape",
    featuredOnHome: true,
  },
  {
    id: "gal-5",
    type: "image",
    src: "/media/founder/shreya-full-pose.jpg",
    alt: "Vidushi Smt. Shreya Balaji in classical Bharatanatyam posture with gold and maroon costume",
    caption: "Vidushi Smt. Shreya Balaji — classical posture and Abhinaya",
    category: "Festivals & Cultural Events",
    aspect: "portrait",
    featuredOnHome: true,
  },
  {
    id: "gal-6",
    type: "image",
    src: "/media/brand-collab/alta-palms-circle.jpg",
    alt: "Circle of Bharatanatyam dancers' palms adorned with traditional red alta and gold bangles",
    caption: "Alta-adorned hands in preparation for classical presentation",
    category: "Brand Collaborations & Media Appearances",
    aspect: "portrait",
    featuredOnHome: true,
  },
  {
    id: "gal-7",
    type: "image",
    src: "/media/classes/classroom-araimandi.jpg",
    alt: "BKN students in studio practising Araimandi posture",
    caption: "Classroom foundational Araimandi practice in Bengaluru",
    category: "Classroom & Rehearsal Moments",
    aspect: "landscape",
    featuredOnHome: true,
  },
  {
    id: "gal-8",
    type: "image",
    src: "/media/performance/Udupi.jpeg",
    alt: "BKN dancers performing at Ranjangana, Sri Krishna Temple, Udupi organised by Shiroor Matha",
    caption: "Ranjangana, Sri Krishna Temple, Udupi",
    category: "Temple Performances",
    aspect: "landscape",
  },
  {
    id: "gal-9",
    type: "image",
    src: "/media/performance/Mantralayam.jpeg",
    alt: "BKN students performing at Sri Raghavendra Guru Vaibhavotsava in Mantralaya",
    caption: "Sri Raghavendra Guru Vaibhavotsava, Mantralaya",
    category: "Festivals & Cultural Events",
    aspect: "landscape",
  },
  {
    id: "gal-10",
    type: "image",
    src: "/media/performance/Hornnadu.jpeg",
    alt: "BKN ensemble performing at Sri Kshetra Annapoorneshwari Temple, Horanadu",
    caption: "Sri Kshetra Annapoorneshwari Temple, Horanadu",
    category: "Temple Performances",
    aspect: "landscape",
  },
  {
    id: "gal-11",
    type: "image",
    src: "/media/annual-day/annual-stage-row.jpg",
    alt: "BKN dancers performing in formation on stage during the Annual Showcase",
    caption: "Annual Showcase ensemble presentation",
    category: "Annual Day Celebrations",
    aspect: "portrait",
  },
  {
    id: "gal-12",
    type: "image",
    src: "/media/exams/exam-students-outdoor.jpg",
    alt: "Vidushi Shreya Balaji with students dressed in traditional sarees for board examination coaching",
    caption: "Board examination candidates with Vidushi Shreya Balaji",
    category: "Workshops & Seminars",
    aspect: "landscape",
  },
  {
    id: "gal-13",
    type: "image",
    src: "/media/classes/classroom-anjali.jpg",
    alt: "BKN students standing in Anjali mudra inside the training hall",
    caption: "Studio class opening salutation in Anjali mudra",
    category: "Classroom & Rehearsal Moments",
    aspect: "landscape",
  },
  {
    id: "gal-14",
    type: "video",
    src: "/media/classes/classroom-session.mp4",
    poster: "/media/classes/classroom-araimandi.jpg",
    alt: "Video clip of Brundavana Kalanikethana students practising Bharatanatyam adavus in class",
    caption: "Classroom rehearsal session — rhythmic adavu practice",
    category: "Classroom & Rehearsal Moments",
    aspect: "landscape",
  },
  {
    id: "gal-15",
    type: "video",
    src: "/media/brand-collab/collab-reel.mp4",
    poster: "/media/brand-collab/angulam-steps-mudras.jpg",
    alt: "Video excerpt from Brundavana Kalanikethana artistic brand collaboration",
    caption: "Artistic collaboration — movement and textile dialogue",
    category: "Brand Collaborations & Media Appearances",
    aspect: "portrait",
  },
];
