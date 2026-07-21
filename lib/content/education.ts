export type EducationEntry = {
  period: string;
  title: string;
  institution: string;
  description: string;
  href?: string;
};

export const EDUCATION_DEGREES: EducationEntry[] = [
  {
    period: "Sep 2022 – Present",
    title: "BE in Computer Engineering",
    institution: "Lebanese American University (LAU)",
    description: "Bachelor of Engineering in Computer Engineering — in progress.",
  },
];

/** Internship moved to Experience Wall (`lib/content/experience.ts`). */
export const EDUCATION_INTERNSHIPS: EducationEntry[] = [];

/** Certificates displayed on the Bookshelf panel. */
export const EDUCATION_CERTIFICATES: EducationEntry[] = [
  {
    period: "Certificate",
    title: "DataCamp Prompt Engineering",
    institution: "DataCamp",
    description: "Professional certification in prompt engineering.",
    href: "/certificates/Data_Camp_Promt_Engineering_Certificate.pdf",
  },
];

/** @deprecated Use EDUCATION_DEGREES or EDUCATION_INTERNSHIPS */
export const EDUCATION: EducationEntry[] = [
  ...EDUCATION_DEGREES,
  ...EDUCATION_INTERNSHIPS,
  ...EDUCATION_CERTIFICATES,
];
