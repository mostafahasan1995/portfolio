export interface Education {
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
}

/** Newest first; mirrors the EDUCATION section of the official CV. */
export const education: Education[] = [
  {
    degree: "Master's Degree in Informatics Engineering",
    institution: "Aleppo University",
    location: "Syria",
    graduationYear: "2024",
  },
  {
    degree: "Bachelor's Degree in Informatics Engineering",
    institution: "Aleppo University",
    location: "Syria",
    graduationYear: "2019",
  },
];
