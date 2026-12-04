/**
 * Single source of truth for "years of experience", computed live from the
 * first professional role so it stays correct every month/year without edits.
 */

/** Start of the first professional role (Abraa.com, August 2018). */
export const CAREER_START = new Date("2018-08-01T00:00:00Z");

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;

/** Whole years of experience as of `from` (defaults to now). */
export function getYearsOfExperience(from: Date = new Date()): number {
  const years = Math.floor((from.getTime() - CAREER_START.getTime()) / MS_PER_YEAR);
  return Math.max(0, years);
}

/** Professional summary (matches the official CV) with the live experience count injected. */
export function getProfessionalSummary(from: Date = new Date()): string {
  const years = getYearsOfExperience(from);
  return `Senior Software Engineer with ${years}+ years of full-stack experience building scalable microservices, multi-tenant SaaS platforms and high-performance backends with Node.js (NestJS), Go (Golang), TypeScript, React and Next.js. Also skilled in business analysis (requirements, user stories, process mapping) and in the maintenance and modernization of live production systems. Led a team of 5+ engineers and has delivered blockchain, e-commerce, tourism and enterprise applications for remote teams in Germany, the UAE and Turkey since 2018.`;
}

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/** Parses "April 2026" into a month index (year * 12 + month). */
function toMonthIndex(label: string): number {
  const [month, year] = label.trim().toLowerCase().split(/\s+/);
  const m = MONTHS.indexOf(month);
  const y = Number(year);
  if (m < 0 || !Number.isFinite(y)) throw new Error(`Invalid month label: "${label}"`);
  return y * 12 + m;
}

/**
 * Human-readable length of a role, e.g. "1 year 3 months". Both the start and
 * end month count (LinkedIn style); an end of "Present" means the current month.
 */
export function getDuration(startDate: string, endDate = "Present", from: Date = new Date()): string {
  const end =
    endDate.trim().toLowerCase() === "present"
      ? from.getUTCFullYear() * 12 + from.getUTCMonth()
      : toMonthIndex(endDate);
  const total = Math.max(1, end - toMonthIndex(startDate) + 1);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} year${years === 1 ? "" : "s"}`);
  if (months) parts.push(`${months} month${months === 1 ? "" : "s"}`);
  return parts.join(" ");
}
