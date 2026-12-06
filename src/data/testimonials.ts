export interface TestimonialItem {
  id: string;
  quote: string;
  studentName: string;
  levelOrBatch?: string;
  branch?: string;
  photo?: {
    src: string;
    alt: string;
  };
  isSample?: boolean;
}

/**
 * Verified student testimonials for "The Journey Speaks".
 * Now populated with real BKN student reflections, enabling the homepage section,
 * navigation link, /testimonials page and sitemap entry automatically.
 */
export const testimonialsData: TestimonialItem[] = [
  {
    id: "keerthana-db",
    quote:
      "Hi, I’m Keerthana DB, and I’ve been learning Bharatanatyam here for the past 8 years! BKN is the sweetest second home ever. Our teacher, whom we call Akka, is like our own elder sister. She encourages us so much. Our practices are fun and hard work. From shows in Bengaluru to our unforgettable trips to Udupi and Horanadu, rehearsing, travelling and performing together has created the best memories!",
    studentName: "Keerthana DB",
    levelOrBatch: "8 Years at BKN",
    photo: {
      src: "/media/testimonials/keerthana.jpg",
      alt: "Portrait of BKN student Keerthana DB in traditional green and maroon Bharatanatyam costume and temple jewellery",
    },
  },
  {
    id: "harshini",
    quote:
      "Looking back, this dance class has been such a grounding part of my life, giving me a real space to grow, make mistakes and find my footing. I’m genuinely grateful to have a platform that pushes me while still feeling like home. A sincere thank you to my Guru, Shreya Balaji, for meeting every stumble with gentle care. I truly feel privileged to be your student.",
    studentName: "Harshini",
    levelOrBatch: "BKN Student",
    photo: {
      src: "/media/testimonials/harshini.jpg",
      alt: "BKN student Harshini performing a classical Bharatanatyam posture inside a carved stone temple mandapa",
    },
  },
];

export const sampleTestimonialsData: TestimonialItem[] = [];
