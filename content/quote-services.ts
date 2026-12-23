/*
 * Services offered in the Request a Quote forms (English and Arabic).
 * The `value` is what the form submits and what `?service=` links use to
 * preselect an option. The server accepts only these values.
 */
export type QuoteService = { value: string; en: string; ar: string };

export const quoteServices: QuoteService[] = [
  { value: "marketing-strategy", en: "Marketing strategy", ar: "التسويق والاستراتيجية" },
  { value: "social-media-management", en: "Social media management", ar: "إدارة مواقع التواصل الاجتماعي" },
  { value: "performance-marketing", en: "Performance marketing", ar: "التسويق بالأداء والإعلانات" },
  { value: "creative-media-production", en: "Creative and media production", ar: "الإبداع والإنتاج الإعلامي" },
  { value: "outdoor-advertising", en: "Outdoor advertising", ar: "الإعلانات الخارجية" },
  { value: "printing-production", en: "Printing & production", ar: "الطباعة والإنتاج" },
  { value: "event-production-coverage", en: "Event production & coverage", ar: "إنتاج الفعاليات وتغطيتها" },
  { value: "event-ushers", en: "Event ushers", ar: "فريق استقبال الفعاليات" },
  { value: "website-development", en: "Website design and development", ar: "تصميم وتطوير المواقع" },
  { value: "app-development", en: "App development", ar: "تطوير التطبيقات" },
  { value: "custom-systems-crm", en: "Custom systems & CRM development", ar: "الأنظمة المخصصة وأنظمة إدارة العملاء" },
  { value: "other", en: "Other / not sure yet", ar: "خدمة أخرى / لم أحدد بعد" },
];

// Service page slugs that share a single quote option.
const aliases: Record<string, string> = {
  "branding-creative-direction": "creative-media-production",
  "media-production": "creative-media-production",
};

/** Maps a `?service=` value from a service page link to a form option value. */
export function quoteServiceFromSlug(slug: string): string {
  const value = aliases[slug] ?? slug;
  return quoteServices.some((service) => service.value === value) ? value : "";
}

export const findQuoteService = (value: string) => quoteServices.find((service) => service.value === value);
