export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  branch?: string;
  qualifications: string;
  teachingFocus?: string;
  shortBio: string;
  fullBio: string[];
  notablePerformances?: { title: string; detail: string }[];
  mediaRecognition?: {
    publications: { source: string; detail: string }[];
    telecastsNote?: string;
  };
  otherInterests?: string;
  academicPursuits?: string;
  closingNote?: string;
  photo: {
    src: string;
    alt: string;
  };
  isSample?: boolean;
}

/**
 * Verified faculty entries.
 * Now populated with Tejaswini P, enabling the homepage Faculty teaser,
 * Our Faculty navigation link, /faculty page and sitemap entry automatically.
 */
export const facultyData: FacultyMember[] = [
  {
    id: "tejaswini-p",
    name: "Tejaswini P",
    role: "Bharatanatyam Artist & Performing Faculty",
    qualifications:
      "KSEEB Junior & Senior Bharatanatyam; Distinction in Praveshika Poorna (Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Pune)",
    shortBio:
      "Began Bharatanatyam at age five and trained under Vidushi Smt. Shreya Balaji, combining disciplined classical foundations with extensive temple and festival stage experience.",
    fullBio: [
      "Tejaswini P began her journey in Bharatanatyam at the age of five. Her dedication, discipline and deep appreciation for the classical art form have shaped her into a committed practitioner of Indian classical dance. With a growing passion for the art, she has continued to pursue its learning and practice with sincerity and perseverance under Vidushi Smt. Shreya Balaji.",
      "Her artistic journey and performances have received recognition in various media publications, including Deccan Herald, which featured an article covering her dance performance; Kannada Prabha, which published an article on her performance at Jayamahal Palace during Mysore Dasara; and a Telugu newspaper, which featured her performance at Mantralaya Mahotsava.",
      "She has successfully completed both the Junior and Senior Bharatanatyam examinations conducted by the Karnataka Secondary Education Board. She has also secured Distinction in the Praveshika Poorna examination conducted by Akhil Bharatiya Gandharva Mahavidyalaya Mandal (A.B.G.M.V.), Pune."
    ],


    academicPursuits:
      "Alongside her artistic pursuits, Tejaswini is currently pursuing her Master’s degree in Clinical and Forensic Psychology at RV University. Her diverse interests reflect her commitment to continuous learning, creativity and personal development.",
    closingNote:
      "With a strong foundation in classical dance, extensive stage experience and a passion for artistic expression, Tejaswini continues to contribute to the field of Bharatanatyam while inspiring an appreciation for India’s rich cultural heritage.",
    photo: {
      src: "/media/faculty/tejaswini-p.jpeg",
      alt: "Portrait of Tejaswini P, Bharatanatyam Artist and Performing Faculty at Brundavana Kalanikethana, seated in classical maroon and chartreuse costume with mudra",
    },
  },
];

export const sampleFacultyData: FacultyMember[] = [];
