export const siteConfig = {
  fullName: "Brundavana Kalanikethana – Institute of Bharatanatyam, Bengaluru",
  brandName: "Brundavana Kalanikethana®",
  shortName: "BKN",
  establishedYear: 2016,
  milestoneNote: "Now completing a decade",
  founderName: "Vidushi Smt. Shreya Balaji",
  founderTitle: "Founder and Artistic Director",
  artForm: "Bharatanatyam",
  examBoardsSummary:
    "Karnataka State Board (KSGHU) and Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Pune",
  tagline:
    "Celebrating Tradition. Creating Experiences. Building Artistic Legacies.",
  hero: {
    eyebrow: "EST. 2016 · BENGALURU",
    headlineStart: "Where Tradition Finds",
    headlineAccent1: "Expression",
    headlineMiddle: ", and Art Finds Its",
    headlineAccent2: "Legacy",
    description:
      "Brundavana Kalanikethana – Institute of Bharatanatyam, Bengaluru: nurturing classical grace, artistic discipline and stage expression across three Bengaluru centres.",
    primaryCta: {
      label: "Explore Courses",
      href: "/training/courses",
    },
    secondaryCta: {
      label: "Enquire for Admissions",
      href: "/admissions",
    },
    image: {
      src: "/media/hero-image.png",
      alt: "Classical Bharatanatyam dancer performing expressive Abhinaya mudras on stage in traditional red and green costume",
    },
  },
  highlights: [

    {
      label: "Bengaluru Location",
      value: "Three Branches",
      detail: "Thyagarajanagar, Basaveshwaranagar & Vidyaranyapura",
    },
    {
      label: "Examinations",
      value: "KSGHU & Gandharva",
      detail: "Comprehensive training tailored to meet the requirements of examination boards",
    }
  ],
  atAGlance: [
    {
      value: "10+",
      label: "Experience",
    },
    {
      value: "200+",
      label: "Shows",
    },
    {
      value: "150+",
      label: "Students",
    },
  ],
  about: {
    headingLine1: "Rooted in Tradition.",
    headingLine2: "Growing Through Art.",
    teaser:
      "Smt Shreya Balaji founded Brundavana Kalanikethana – Institute of Bharatanatyam, Bengaluru, in 2016, to preserve, propagate and share the richness of Bharatanatyam. Now completing a decade, the institution offers structured training, performance opportunities and examination-oriented coaching.",
    fullParagraphs: [
      "Driven by a vision to preserve, propagate and share the richness of Bharatanatyam, Shreya founded Brundavana Kalanikethana – Institute of Bharatanatyam, Bengaluru, in 2016.",
      "Now completing a decade of its artistic journey, the institution stands as a reflection of her dedication to imparting the art form with authenticity, discipline and devotion. Through structured training, performance opportunities and examination-oriented coaching, she strives to nurture young dancers into confident, knowledgeable and committed practitioners of Bharatanatyam.",
      "For Shreya, teaching extends beyond imparting movements and technique; it is about cultivating an appreciation for tradition, developing artistic individuality and instilling the values that make classical dance a way of life.",
      "At Brundavana Kalanikethana, performance is an integral part of a dancer's learning journey. The institution believes that every student deserves the opportunity to experience the stage, develop confidence and discover their individuality as a performer.",
    ],
    image: {
      src: "/media/classes/circle.jpeg",
      alt: "Brundavana Kalanikethana students practising foundational Bharatanatyam posture in a sunlit Bengaluru dance studio",
    },
    secondaryImage: {
      src: "/media/classes/classroom-anjali.jpg",
      alt: "Brundavana Kalanikethana students standing in Anjali mudra during classical dance class",
    },
    videoSrc: "/media/classes/classroom-session.mp4",
  },
  contact: {
    email: "shreyabalaji01@gmail.com",
    phones: ["9739763242", "9448354319"],
    /**
     * Leave empty until the institution confirms which phone number is on WhatsApp.
     * Example once confirmed: "919739763242"
     */
    whatsappNumber: "",
    socialLinks: [
      {
        label: "Instagram (@brundavan.dance)",
        url: "https://www.instagram.com/brundavan.dance?avpt=em02am4yemtjc2I4",
      },
    ] as { label: string; url: string }[],
  },
} as const;
