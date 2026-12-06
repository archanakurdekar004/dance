export interface BranchInfo {
  id: string;
  name: string;
  city: string;
  isMainBranch: boolean;
  address: string | null;
  pinCode: string | null;
  classTimings: string | null;
  contactPerson: string | null;
  mapsQuery: string;
}

export const branchesData: BranchInfo[] = [
  {
    id: "thyagarajanagar",
    name: "Thyagarajanagar",
    city: "Bengaluru",
    isMainBranch: true,
    address:
      "#153/5 (New No. 37), 6th A Main, Thyagaraja Nagar, Bengaluru. Behind Vajrakshetra Temple.",
    pinCode: null,
    classTimings: null,
    contactPerson: null,
    mapsQuery:
      "https://www.google.com/maps/search/?api=1&query=%23153%2F5+6th+A+Main+Thyagaraja+Nagar+Behind+Vajrakshetra+Temple+Bengaluru",
  },
  {
    id: "basaveshwaranagar",
    name: "Basaveshwaranagar",
    city: "Bengaluru",
    isMainBranch: false,
    address: null,
    pinCode: null,
    classTimings: null,
    contactPerson: null,
    mapsQuery:
      "https://www.google.com/maps/search/?api=1&query=Basaveshwaranagar+Bengaluru",
  },
  {
    id: "vidyaranyapura",
    name: "Vidyaranyapura",
    city: "Bengaluru",
    isMainBranch: false,
    address: null,
    pinCode: null,
    classTimings: null,
    contactPerson: null,
    mapsQuery:
      "https://www.google.com/maps/search/?api=1&query=Vidyaranyapura+Bengaluru",
  },
];

export const admissionsData = {
  headingLine1: "Every Artistic Journey",
  headingLine2: "Begins with a Step.",
  intro:
    "Bringing the Grace of Bharatanatyam Closer to You. Brundavana Kalanikethana conducts Bharatanatyam classes across three locations in Bengaluru, making structured classical dance training accessible to aspiring students across the city.",
  steps: [
    {
      step: "01",
      title: "Submit an enquiry",
      description:
        "Share your interest, preferred Bengaluru branch and student details using the enquiry form or official phone and email contacts.",
    },
    {
      step: "02",
      title: "Visit the preferred branch",
      description:
        "Attend an introductory interaction or trial class at your chosen centre to experience the teaching approach.",
    },
    {
      step: "03",
      title: "Complete registration",
      description:
        "Finalise enrolment and join the batch suited to the student's age, readiness and prior experience.",
    },
  ],
  closingNote:
    "Begin your journey into the beautiful world of Bharatanatyam with Brundavana Kalanikethana. We look forward to welcoming you to the Brundavana Kalanikethana family!",
  proposedAgeNote:
    "Minimum admission age (proposed 5+ years; subject to final confirmation by the institution).",
};
