import { getProfessionalSummary } from "@/lib/experience";

export const personal = {
  name: "Mostafa Ali Hasan",
  title: "Senior Software Engineer & Team Lead",
  headline: "Full Stack & Backend (Node.js, NestJS, Go, React)",
  location: "Syria (UTC+3)",
  availability: "Open to relocation and remote work · Available immediately",
  email: "mostafa1995hasan@gmail.com",
  phone: {
    primary: "+963 930 066 629",
    /** Same number without spaces, for tel: links. */
    tel: "+963930066629",
  },
  whatsapp: "https://wa.me/963930066629",
  telegram: "https://t.me/Steve1995H",
  linkedin: "https://www.linkedin.com/in/mostafa-hasan-972aa93b4",
  github: "https://github.com/mostafahasan1995",
  portfolio: "https://mostafa-ali-hasan.vercel.app/",
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Arabic", level: "Native" },
    { name: "German", level: "A1" },
    { name: "French", level: "A1" },
  ],
  /** Computed live so the years-of-experience figure never goes stale. */
  get summary() {
    return getProfessionalSummary();
  },
};
