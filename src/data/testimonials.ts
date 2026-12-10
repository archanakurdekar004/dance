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
 */
export const testimonialsData: TestimonialItem[] = [
  {
    id: "archana-sk",
    quote:
      "I am Archana S. K, and being a part of this institution for the past eight years has been an unforgettable experience. Under Shreya Akka’s guidance, I have gained valuable knowledge, cherished beautiful memories and grown in confidence as a performer. I am grateful for her constant support, encouragement and for making this journey so special.",
    studentName: "Archana S K",
    levelOrBatch: "BKN Student",
    photo: {
      src: "/media/testimonials/archana-sk.jpg",
      alt: "BKN student Archana S K performing a kneeling Bharatanatyam stage pose in pink and teal costume",
    },
  },
  {

    id: "keerthana-db",
    quote:
      "Hi, I’m Keerthana DB, and I’ve been learning Bharatanatyam here for the past 8 years! BKN is the sweetest second home ever. Our teacher, whom we call Akka, is like our own elder sister. She encourages us so much. Our practices are fun and hard work. From shows in Bengaluru to our unforgettable trips to Udupi and Horanadu, rehearsing, travelling and performing together has the best memories!",
    studentName: "Keerthana DB",
    levelOrBatch: "BKN Student",
    photo: {
      src: "/media/testimonials/keerthana-db.jpg",
      alt: "Portrait of BKN student Keerthana DB in traditional green and maroon Bharatanatyam costume and temple jewellery",
    },
  },

  {
    id: "disha-raj",
    quote:
      "I’m Disha Raj. My journey with Brundavana Kalanikethana began in the sixth standard, and ever since, it has been my second home. For over a decade, Bharatanatyam has been my love, and this place has turned that love into my world. Forever grateful to my Guru, Shreya Akka, for making learning so warm, joyful and effortless, and to my seniors for being my constant support. Every step, every lesson and every memory here will always hold a special place in my heart.",
    studentName: "Disha Raj",
    levelOrBatch: "BKN Student",
    photo: {
      src: "/media/testimonials/disha-raj.jpg",
      alt: "Portrait of BKN student Disha Raj in deep purple and crimson Bharatanatyam costume with classic mudra",
    },
  },
  {
    id: "manya",
    quote:
      "Hello, I am Manya, a senior student of BKN. My journey at Brundavana Kalanikethana began when I was just 11, starting from scratch and growing with every step. Today, I am grateful for the wonderful opportunities this institution gives me. BKN is not just a dance school to me; it’s my comfort zone and a second home.",
    studentName: "Manya",
    levelOrBatch: "Senior Student",
    photo: {
      src: "/media/testimonials/manya.jpg",
      alt: "BKN senior student Manya performing expressive Abhinaya and mudras on stage in teal Bharatanatyam attire",
    },
  },

  {
    id: "harshini",
    quote:
      "I’m Harshini. Looking back, this dance class has been such a grounding part of my life, giving me a real space to grow, make mistakes and find my footing. I’m genuinely grateful to have a platform that pushes me while still feeling like home. A sincere thank you to my Guru, Shreya Balaji, for meeting every stumble with gentle care. I truly feel privileged to be your student.",
    studentName: "Harshini",
    levelOrBatch: "BKN Student",
    photo: {
      src: "/media/testimonials/harshini.jpg",
      alt: "BKN student Harshini performing a classical Bharatanatyam posture inside a carved stone temple mandapa",
    },
  },
  {
    id: "soujanya",
    quote:
      "I’m Soujanya. Brundavana Kalanikethana is so much more than just a dance class; it’s a place I genuinely love being a part of. Shreya Akka’s patience, kindness and constant encouragement make every learning experience special. Every class feels like a little home filled with happiness, friendship and a love for dance. Truly grateful to be a part of BKN.",
    studentName: "Soujanya",
    levelOrBatch: "BKN Student",
    photo: {
      src: "/media/testimonials/soujanya.jpg",
      alt: "Portrait of BKN student Soujanya smiling in royal blue and red Bharatanatyam attire with mudra",
    },
  },
  {
    id: "yashaswini-p",
    quote:
      "I am Yashaswini P., and learning under Shreya Akka’s guidance for over ten years has been a wonderful journey. This institution has become my second home, filled with encouragement, freedom and creativity. I am truly grateful for the opportunities to learn, grow, perform on prestigious platforms and become a confident, disciplined artist under her invaluable guidance.",
    studentName: "Yashaswini P",
    levelOrBatch: "BKN Student",
    photo: {
      src: "/media/testimonials/yashaswini-p.jpg",
      alt: "BKN student Yashaswini P seated on stage in teal and magenta Bharatanatyam costume demonstrating Pataka mudra",
    },
  },




];

export const sampleTestimonialsData: TestimonialItem[] = [];
