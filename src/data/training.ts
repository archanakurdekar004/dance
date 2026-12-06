export interface TrainingLevel {
  number: string;
  id: "beginner" | "intermediate" | "advanced";
  title: string;
  teaserLine: string;
  overview: string;
  outcomes: string[];
  image: {
    src: string;
    alt: string;
  };
  cutout: {
    src: string;
    alt: string;
  };
}

export interface CurriculumConcept {
  id: "nritta" | "nritya" | "natya" | "abhinaya" | "tala";
  title: string;
  sanskritTerm: string;
  description: string;
}

export const trainingData = {
  teaserHeading: "A Progressive Path in Classical Dance.",
  teaserDescription:
    "Three levels of training — Beginner, Intermediate and Advanced — with examination-oriented coaching for KSEEB and Gandharva Mahavidyalaya.",
  levels: [
    {
      number: "01",
      id: "beginner",
      title: "Beginner",
      teaserLine:
        "Foundational Araimandi posture, basic Adavus, rhythm awareness, beginner Shlokas and Mudras.",
      overview:
        "Introducing young learners and new practitioners to the structural foundations, alignment, rhythmic discipline and devotional vocabulary of Bharatanatyam.",
      outcomes: [
        "Araimandi (foundational half-seated posture)",
        "Basic Adavus (fundamental rhythmic step units)",
        "Rhythm awareness and Tala alignment",
        "Beginner Shlokas and Hasta Mudras",
      ],
      image: {
        src: "/media/classes/classroom-araimandi.jpg",
        alt: "Beginner Bharatanatyam students learning foundational Araimandi posture in studio",
      },
      cutout: {
        src: "/assets/cutouts/salangai.jpg",
        alt: "Traditional brass Bharatanatyam salangai ankle bells",
      },
    },
    {
      number: "02",
      id: "intermediate",
      title: "Intermediate",
      teaserLine:
        "Complex Adavu combinations, Jatis, Alarippu, Jatiswaram, Shabdam and core theoretical concepts.",
      overview:
        "Bridging pure rhythmic technique with early expressive repertoire while building theoretical literacy in classical dance texts and rhythmic patterns.",
      outcomes: [
        "Complex Adavu combinations and transitions",
        "Jatis (structured rhythmic sequences)",
        "Alarippu, Jatiswaram and Shabdam repertoire",
        "Theoretical concepts and Abhinaya foundations",
      ],
      image: {
        src: "/media/exams/exam-group-corridor.jpg",
        alt: "Intermediate students dressed in classical practice sarees for examination preparation",
      },
      cutout: {
        src: "/assets/cutouts/mridangam.jpg",
        alt: "Traditional Carnatic wooden mridangam percussion drum",
      },
    },
    {
      number: "03",
      id: "advanced",
      title: "Advanced",
      teaserLine:
        "Full Margam repertoire (Varnam, Padam, Javali, Tillana), choreography, Nattuvangam basics and stage readiness.",
      overview:
        "Cultivating mature artistry, interpretive depth and solo or ensemble stage command across the complete traditional Bharatanatyam Margam.",
      outcomes: [
        "Full Margam repertoire",
        "Varnam, Padam, Javali and Tillana",
        "Choreography and creative composition",
        "Nattuvangam basics and Tala conducting",
        "Stage readiness and concert presentation",
      ],
      image: {
        src: "/media/performance/stage-ensemble-magenta.jpg",
        alt: "Advanced BKN ensemble performing synchronized Bharatanatyam choreography on stage",
      },
      cutout: {
        src: "/assets/cutouts/nattuvangam.jpg",
        alt: "Brass Bharatanatyam nattuvangam cymbals with red woven cords",
      },
    },
  ] satisfies TrainingLevel[],
  curriculumConcepts: [
    {
      id: "nritta",
      title: "Nritta",
      sanskritTerm: "Pure Rhythmic Movement",
      description:
        "Abstract, sculptural movement governed by geometry, Adavus and rhythmic precision without narrative intent.",
    },
    {
      id: "nritya",
      title: "Nritya",
      sanskritTerm: "Expressive Dance",
      description:
        "Rhythmic choreography interwoven with Hasta Mudras and facial expression to convey poetic meaning.",
    },
    {
      id: "natya",
      title: "Natya",
      sanskritTerm: "Dramatic Storytelling",
      description:
        "Characterisation and dramatic enactment bringing classical episodes and layered narratives to life on stage.",
    },
    {
      id: "abhinaya",
      title: "Abhinaya",
      sanskritTerm: "The Art of Expression",
      description:
        "Subtle emotional communication through Angika (body), Vachika (voice/poetry), Aharya (costume) and Sattvika (inner feeling).",
    },
    {
      id: "tala",
      title: "Tala",
      sanskritTerm: "Rhythmic Architecture",
      description:
        "Mastery of Carnatic rhythmic cycles, Laya (tempo), Jatis and Solkattu foundational to Bharatanatyam.",
    },
  ] satisfies CurriculumConcept[],
  examinations: {
    teaserHeading: "Formal Examination Training",
    teaserLine:
      "Structured coaching for Karnataka State Board (KSEEB) and Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Pune examinations.",
    intro:
      "Brundavana Kalanikethana prepares students for recognised state and national classical dance board examinations through disciplined practical coaching, structured theory notes and mock assessments.",
    boards: [
      {
        name: "Karnataka State Board (KSEEB)",
        detail:
          "Structured examination preparation across the Karnataka Secondary Education Examination Board classical dance syllabus, supporting steady academic progression from Junior through Vidwat levels.",
      },
      {
        name: "Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Pune",
        detail:
          "Examination-oriented training following the Gandharva Mahavidyalaya classical curriculum, including Praveshika and higher levels.",
      },
    ],
    pillars: [
      {
        title: "Practical Coaching",
        description:
          "Dedicated studio sessions refining Adavus, repertoire pieces, Tala recitation and stage poise to meet board standards.",
      },
      {
        title: "Theory Notes",
        description:
          "Clear, structured written study material covering classical terminology, Mudras, Lakshanas and syllabus theory.",
      },
      {
        title: "Mock Assessments",
        description:
          "Simulated practical and oral evaluations that build student confidence and examination readiness ahead of official assessments.",
      },
      {
        title: "Junior to Vidwat Progression",
        description:
          "Guided multi-year academic progression mapped carefully to each student's readiness from Junior examinations toward Vidwat.",
      },
    ],
    images: [
      {
        src: "/media/exams/exam-students-outdoor.jpg",
        alt: "Vidushi Shreya Balaji with BKN students in traditional practice sarees ahead of board examinations",
      },
      {
        src: "/media/exams/exam-group-corridor.jpg",
        alt: "BKN senior examination candidates dressed in colourful classical practice sarees",
      },
    ],
  },
};
