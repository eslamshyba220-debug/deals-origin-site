/** Partners that have both an English and an Arabic page. Kept apart so client components can import it cheaply. */
export const partnerSlugs = [
  "sun-oncology-center",
  "elite-clinic",
  "prima-life-clinic",
  "al-ahram-home",
  "dr-amr-rayan",
  "clinica-slim",
  "tharaa-agency",
] as const;

export type PartnerSlug = (typeof partnerSlugs)[number];
