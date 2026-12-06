export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  branch: string;
  qualifications: string;
  teachingFocus: string;
  bio?: string;
  photo: {
    src: string;
    alt: string;
  };
  isSample?: boolean;
}

/**
 * Real faculty entries. Keep empty until verified faculty data is supplied by BKN.
 * While empty, Our Faculty is hidden from the homepage, navigation and public sitemap.
 */
export const facultyData: FacultyMember[] = [];

/**
 * Development-only sample entries used exclusively when preview mode (?preview=sample) is active.
 */
export const sampleFacultyData: FacultyMember[] = [
  {
    id: "sample-faculty-1",
    name: "[Sample] Senior Faculty Member",
    role: "Senior Bharatanatyam Instructor",
    branch: "Thyagarajanagar (Main Branch)",
    qualifications: "[Sample qualification — awaiting BKN confirmation]",
    teachingFocus: "Foundational Adavus, KSEEB Junior & Senior preparation",
    bio: "Development preview entry illustrating the faculty card layout and profile structure.",
    photo: {
      src: "/media/founder/shreya-full-pose.jpg",
      alt: "Sample faculty portrait placeholder",
    },
    isSample: true,
  },
];
