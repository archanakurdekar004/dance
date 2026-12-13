export interface AwardEntry {
  year: string | null;
  title: string;
  organisation?: string;
}

export interface FounderPerformanceEntry {
  year: string | null;
  title: string;
  note?: string;
}

export const founderData = {
  name: "Vidushi Smt. Shreya Balaji",
  role: "Founder and Artistic Director",
  teaserHeadingLine:
    "Bharatanatyam Exponent | Teacher | Choreographer | Artistic Director",

  teaserHighlights: [
    "Rangapravesha at Gayana Samaja, Bengaluru, 2015.",
    "Excelled in Pre-Vidwat and Post-Vidwat examination , securing distinctions and ranks. Holds a Master’s degree (M.A.) in Bharatanatyam.",
    "Selected as a B-Grade Artist of Doordarshan, 2024.",
    "Recognised for her choreographic expertise, Shreya has choreographed performances for prestigious institutions including RV College of Engineering (RVCE), Christ University, and several reputed schools and colleges."
  ],
  teaserCtaLabel: "Discover Her Journey",
  portraits: {
    primary: {
      src: "/media/founder/pose.jpeg",
      alt: "Portrait of Vidushi Smt. Shreya Balaji holding a fresh pink lotus in traditional Bharatanatyam costume and temple jewellery",
    },
    fullPose: {
      src: "/media/founder/shreya-full-pose.jpg",
      alt: "Vidushi Smt. Shreya Balaji performing a classical Bharatanatyam posture in gold and maroon costume with salangai",
    },
    lotusSeated: {
      src: "/media/founder/bharathi.jpeg",
      alt: "Vidushi Smt. Shreya Balaji seated gracefully with a pink lotus blossom in classical Bharatanatyam attire",
    },
    abhinayaMonochrome: {
      src: "/media/founder/performance 2.jpeg",
      alt: "Expressive monochrome close-up of Vidushi Smt. Shreya Balaji demonstrating classical Bharatanatyam eye and hand mudras",
    },
    awardMentorship: {
      src: "/media/founder/award.jpeg",
      alt: "Vidushi Smt. Shreya Balaji in Bharatanatyam attire at a cultural awards ceremony",
    },
  },
  introduction: [
    "Vidushi Smt. Shreya Balaji is a Bharatanatyam exponent, teacher, choreographer and artistic director.",
    "The journey of Vidushi Shreya Balaji in Bharatanatyam began at the tender age of six. What started as an introduction to the classical art form gradually blossomed into a lifelong passion, shaped by unwavering dedication, discipline and a profound love for the art.",
  ],
  gurus: {
    heading: "Lineage & Gurus",
    text: "Her artistic foundation was nurtured under the able guidance of her revered Gurus, Karnataka Kalashri Guru Vidushi K. Brunda and Vidushi Ananya M. Their invaluable guidance and mentorship played an instrumental role in shaping her artistic sensibilities, technique and understanding of Bharatanatyam.",
  },
  learningAndExcellence: [
    "Distinction in both Junior and Senior Bharatanatyam examinations conducted by the Karnataka Secondary Education Board.",
    "Completed the Praveshika Poorna examination conducted by Akhil Bharatiya Gandharva Mahavidyalaya Mandal, Pune.",
    "Excelled in both Pre-Vidwat and Post-Vidwat examinations, securing distinctions and ranks.Holds a Master’s degree (M.A.) in Bharatanatyam",
    "Rangapravesha held at the prestigious Gayana Samaja, Bengaluru, in 2015, receiving appreciation from eminent personalities and stalwarts of the performing arts fraternity.",
    "Recognised for her choreographic expertise, Shreya has choreographed performances for prestigious institutions including RV College of Engineering (RVCE), Christ University, and several reputed schools and colleges."
  ],
  performancesAndRecognition: [
    "Shreya has participated in numerous prestigious cultural platforms and has been featured across various television networks, including Udaya TV, Suvarna TV, Chinnara Loka and Putani Power, among others.",
    "Shreya was honoured to be part of the spectacular grand opening of the Nita Mukesh Ambani Cultural Centre (NMACC) — an iconic celebration that brought together some of the biggest names from Bollywood and Hollywood, receiving admiration for its grandeur, artistry and world-class experience.",
    "In recognition of her artistic merit, she was selected as a B-Grade Artist of Doordarshan in 2024.",
  ],
  beyondDanceFloor:
    "Shreya is also an accomplished compère, having hosted numerous dance, music and drama festivals organised by reputed cultural institutions.",
  mediaFeatures: [
    "Print media and cultural publications: The Indian Express (11 May 2015), Prajavani, Natya Kusumanjali, Namma Rangaprapancha and the Tamil publication Thangai Mangai.",
    "Her performance at the Yuva Sourabha initiative, organised by the Department of Kannada and Culture to promote emerging artists, was featured in Prajavani.",
    "Appreciation from Karnataka Kalashri Vidwan Dr. Nataraj Murthy, who offered a written note of appreciation.",
  ],
  advancedTraining:
    "Specialised workshops under the guidance of Kalaguru Sri Shankar Kandaswamy, Founder of Temple of Fine Arts, Malaysia. These contributed to her growth as a performer and strengthened her understanding of choreography and creative interpretation.",
  awards: [
    {
      year: "2007",
      title: "Dr. Rajkumar Rajyotsava Award",
      organisation: "Dr. Rajkumar International Organisation",
    },
    {
      year: "2008",
      title: "Chaitrashree Award",
      organisation: "Natya Kusumanjali Academy",
    },
    {
      year: "2008",
      title: "Rajiv Gandhi Talent Award",
      organisation: "Hedge Cultural Academy, Bengaluru",
    },
    {
      year: "2008",
      title: "Talent Award",
      organisation: "Swami Vivekananda Group",
    },
    {
      year: "2010",
      title: "Kalaspoorthi Award",
      organisation: "Nehru Yuva Kendra",
    },
    {
      year: "2010",
      title: "Natya Mayuri Award",
      organisation: "Bharatha Ratna Sir M. Visvesvaraya Engineering Trust",
    },
    {
      year: "2010",
      title: "Talent Hunt Award",
      organisation: "Karnataka Higher Secondary Education Board",
    },
    {
      year: null,
      title: "Rajya Teja Award",
      organisation: "Bharatiya Lalitkala Organisation",
    },
    {
      year: "2017",
      title: "Talent Hunt Puraskar",
      organisation: "Basaveshwaranagar Brahmana Sabha",
    },
    {
      year: "2022",
      title: "International Aryabhatta Award",
      organisation:
        "In recognition of her excellence and contribution to Bharatanatyam",
    },
  ] satisfies AwardEntry[],
  selectedPerformances: [
    {
      year: "2015",
      title: "Hampi Utsavam; Kannada Sahitya Sammelana, Shravanabelagola",
    },
    {
      year: "2016",
      title: "Avismriti Music & Dance Festival",
    },
    {
      year: "2017",
      title: "Kalarṇava, organised by Gokulam School of Art",
    },
    {
      year: "2019",
      title:
        "Performance at Chidambaram, Tamil Nadu (26 January); ICCR's Friday Cultural Concert at Bharatiya Vidya Bhavan, Bengaluru (28 June)",
    },
    {
      year: "2020",
      title:
        "VRC Academy of Music and Dance Festival, Seva Sadan, Malleswaram",
    },
    {
      year: "2023",
      title:
        "Grand Opening of the Nita Mukesh Ambani Cultural Centre (NMACC), Mumbai",
      note: "Featuring approximately 25 performances before distinguished Indian and international personalities.",
    },
    {
      year: "2024",
      title: "Ananya Nruthyollasa, organised by Ananya Seva Sadan",
    },
    {
      year: "2024",
      title: "Yuva Dasara; Mysuru Dasara Palace Cultural Programme",
    },
    {
      year: "2024",
      title:
        "Performance at the Mangalavadya book release ceremony at Gandhi Bhavan",
      note: "Inaugurated by the Hon'ble Chief Minister of Karnataka, Sri Siddaramaiah, and Deputy Chief Minister Sri D. K. Shivakumar.",
    },
    {
      year: null,
      title: "Hritsamipa",
      note: "An intimate dance presentation as part of the curated dance series organised by Dr. Vidyalakshmi M. S., offering an engaging artistic experience in an exclusive audience setting.",
    },
  ] satisfies FounderPerformanceEntry[],
};
