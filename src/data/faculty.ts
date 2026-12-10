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
      "KSGHU Junior & Senior Bharatanatyam; Distinction in Praveshika Poorna (Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Pune)",
    shortBio:
      "Began Bharatanatyam at age five and trained under Vidushi Smt. Shreya Balaji, combining disciplined classical foundations with extensive temple and festival stage experience.",
    fullBio: [
      "Tejaswini P began her journey in Bharatanatyam at the age of five. Her dedication, discipline and deep appreciation for the classical art form have shaped her into a committed practitioner of Indian classical dance. With a growing passion for the art, she has continued to pursue its learning and practice with sincerity and perseverance under Vidushi Smt. Shreya Balaji.",
      "She has successfully completed both the Junior and Senior Bharatanatyam examinations conducted by the Karnataka Secondary Education Board. She has also secured Distinction in the Praveshika Poorna examination conducted by Akhil Bharatiya Gandharva Mahavidyalaya Mandal (A.B.G.M.V.), Pune.",
    ],
    notablePerformances: [
      {
        title: "Mysore Dasara",
        detail:
          "Performed at Jayamahal Palace as part of the Mysore Dasara celebrations.",
      },
      {
        title: "Srivari Pallavotsava",
        detail:
          "Performed at the holy shrine of Tirumala for Srivari Pallavotsava, organised by the Government of Karnataka.",
      },
      {
        title: "Tarangam World Record Event",
        detail:
          "Participated in Tarangam, a world-record programme organised by Noopura Fine Arts Company, earning recognition as one of the world-record holders.",
      },
      {
        title: "100th-Year Brahmotsavam",
        detail:
          "Performed during the 100th-year Brahmotsavam celebrations at Srinivasa Temple, Hindupur.",
      },
      {
        title: "Hari Dasa Manjari",
        detail: "Performed at the renowned Narasimha Temple, Vajrakshetra.",
      },
      {
        title: "Devagiri",
        detail:
          "Performed as part of the cultural series organised by the Devagiri committee.",
      },
      {
        title: "Christ University",
        detail: "Performed for the inauguration of the Success Edge programme.",
      },
      {
        title: "Aryabhatta International Festival",
        detail: "Featured as a performing artist at the festival.",
      },
      {
        title: "Ragigudda Prasanna Anjaneya Temple",
        detail: "Presented a Bharatanatyam performance at the temple.",
      },
      {
        title: "Banashankari Devi Temple",
        detail: "Performed as part of the temple’s weekly performance series.",
      },
      {
        title: "Jal Vayu Vihar",
        detail: "Performed for Karnataka Rajyotsava celebrations.",
      },
      {
        title: "Nrityarpana",
        detail: "Performed at Kannada Bhavana / Nayana Sabhangana.",
      },
      {
        title: "Kukke Subramanya Swamy Temple",
        detail: "Presented a classical dance performance at the temple.",
      },
    ],
    mediaRecognition: {
      publications: [
        {
          source: "Deccan Herald",
          detail: "Featured an article covering her dance performance.",
        },
        {
          source: "Kannada Prabha",
          detail:
            "Published an article on her performance at Jayamahal Palace during Mysore Dasara.",
        },
        {
          source: "Telugu Newspaper",
          detail: "Featured her performance at Mantralaya Mahotsava.",
        },
      ],
      telecastsNote:
        "Her performances have also been telecast through digital platforms such as Mantralaya Vani, Sri Kshetra Hornadu and Vajrakshetra, among others. She has also performed on numerous cultural platforms across Bengaluru, collaborating with fellow artists and contributing to various artistic and cultural celebrations.",
    },
    otherInterests:
      "Beyond Bharatanatyam, Tejaswini is a multifaceted artist with an interest in portrait sketching and Tanjore painting. She has participated in and won competitions organised by reputed organisations and academic institutions. She has also explored creative collaborations with brands, including IVAL, through artistic video projects.",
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
