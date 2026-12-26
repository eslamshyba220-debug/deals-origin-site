import { partnerSlugs } from "./partner-slugs";

/*
 * Every published client case study, in the order of the homepage partner strip.
 * Partners listed in partner-slugs.ts also have an Arabic page; the rest are English only.
 */
export type CaseStudyLink = { slug: string; name: { en: string; ar: string }; cover: string; hasArabic: boolean };

const list: Omit<CaseStudyLink, "hasArabic">[] = [
  { slug: "dofdaa-pharmacy", name: { en: "Dofdaa Pharmacy", ar: "صيدلية دوفدع" }, cover: "/partners/dofdaa-cover.jpg" },
  { slug: "royal-pets", name: { en: "Royal Pets", ar: "Royal Pets" }, cover: "/partners/royal-pets-cover.jpg" },
  { slug: "ghareeb-lighting", name: { en: "Ghareeb Lighting", ar: "غريب للإضاءة" }, cover: "/partners/ghareeb-cover.jpg" },
  { slug: "healegend-medical", name: { en: "Healegend Center", ar: "مركز هيلجند" }, cover: "/partners/healegend-cover.jpg" },
  { slug: "forsha-academy", name: { en: "Farshaa", ar: "فرشة" }, cover: "/partners/forsha-cover.jpg" },
  { slug: "dr-gamal-alsawah", name: { en: "Dr. Gamal Al-Sawah", ar: "د. جمال السواح" }, cover: "/partners/gamal-sawah-cover.jpg" },
  { slug: "dabka-aljabal", name: { en: "Dabket AlJabal", ar: "دبكة الجبل" }, cover: "/partners/dabka-cover.jpg" },
  { slug: "dr-asmaa-gomaa", name: { en: "Dr. Asmaa Gomaa", ar: "د. أسماء جمعة" }, cover: "/partners/asmaa-gomaa-cover.jpg" },
  { slug: "brothers-steel", name: { en: "Brothers Steel", ar: "Brothers Steel" }, cover: "/partners/brothers-steel-cover.jpg" },
  { slug: "toothtown-dental", name: { en: "Tooth Town Clinics", ar: "Tooth Town" }, cover: "/partners/toothtown-cover.jpg" },
  { slug: "healthy-cookware", name: { en: "Healthy Cookware", ar: "Healthy Cookware" }, cover: "/partners/cookware-cover.jpg" },
  { slug: "stylo-stationary", name: { en: "Stylo Stationery", ar: "Stylo" }, cover: "/partners/stylo-cover.jpg" },
  { slug: "dr-heba-elkomy", name: { en: "Dr. Heba Elkomy", ar: "د. هبة الكومي" }, cover: "/partners/heba-elkomy-cover.jpg" },
  { slug: "sun-oncology-center", name: { en: "SUN Oncology Center", ar: "مركز صن لعلاج الأورام" }, cover: "/partners/sun-oncology-center-cover.jpg" },
  { slug: "elite-clinic", name: { en: "Elite Clinic", ar: "إيليت كلينك" }, cover: "/partners/elite-clinic-cover.jpg" },
  { slug: "prima-life-clinic", name: { en: "Prima Life Clinic", ar: "بريما لايف كلينك" }, cover: "/partners/prima-life-clinic-cover.jpg" },
  { slug: "al-ahram-home", name: { en: "Al-Ahram Home", ar: "الأهرام هوم" }, cover: "/partners/al-ahram-home-cover.jpg" },
  { slug: "dr-amr-rayan", name: { en: "Dr. Amr Rayan", ar: "د. عمرو ريان" }, cover: "/partners/dr-amr-rayan-cover.jpg" },
  { slug: "clinica-slim", name: { en: "Clinica Slim", ar: "كلينكا سليم" }, cover: "/partners/clinica-slim-cover.jpg" },
  { slug: "tharaa-agency", name: { en: "Tharaa Agency", ar: "ثراء إيجنسي" }, cover: "/partners/tharaa-agency-cover.jpg" },
];

export const caseStudies: CaseStudyLink[] = list.map((item) => ({
  ...item,
  hasArabic: (partnerSlugs as readonly string[]).includes(item.slug),
}));
