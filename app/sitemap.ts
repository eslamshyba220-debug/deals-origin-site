import type { MetadataRoute } from "next";
import { approvedArticles } from "@/content/articles";
import { partnerSlugs } from "@/content/partner-slugs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.dealsorigin.com";
  const paths = [
    "/",
    "/services",
    "/services/social-media-management",
    "/services/performance-marketing",
    "/services/branding-creative-direction",
    "/services/media-production",
    "/services/event-production-coverage",
    "/services/outdoor-advertising",
    "/services/printing-production",
    "/services/website-development",
    "/services/app-development",
    "/services/custom-systems-crm",
    "/ar/services/social-media-management",
    "/ar/services/performance-marketing",
    "/ar/services/branding-creative-direction",
    "/ar/services/media-production",
    "/ar/services/event-production-coverage",
    "/ar/services/outdoor-advertising",
    "/ar/services/printing-production",
    "/ar/services/website-development",
    "/ar/services/app-development",
    "/ar/services/custom-systems-crm",
    "/work",
    "/about",
    "/shop",
    "/shop/cleaning-business-profit-tracker",
    "/ar",
    "/ar/shop",
    "/ar/shop/cleaning-business-profit-tracker",
    "/tips-and-tricks",
    "/ar/tips-and-tricks",
    ...approvedArticles.flatMap(({ slug }) => [`/tips-and-tricks/${slug}`, `/ar/tips-and-tricks/${slug}`]),
    "/partners/brothers-steel",
    "/partners/dabka-aljabal",
    "/partners/dofdaa-pharmacy",
    "/partners/dr-asmaa-gomaa",
    "/partners/dr-gamal-alsawah",
    "/partners/dr-heba-elkomy",
    "/partners/forsha-academy",
    "/partners/ghareeb-lighting",
    "/partners/healegend-medical",
    "/partners/healthy-cookware",
    "/partners/royal-pets",
    "/partners/stylo-stationary",
    "/partners/toothtown-dental",
    ...partnerSlugs.flatMap((slug) => [`/partners/${slug}`, `/ar/partners/${slug}`]),
    "/privacy-policy",
    "/data-deletion-instructions",
    "/disclaimer",
    "/refund-cancellation-policy",
    "/cookie-policy",
    "/terms-conditions",
  ];

  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/shop") ? 0.8 : 0.7,
    ...(path === "/" ? {
      alternates: { languages: { en: `${baseUrl}/`, ar: `${baseUrl}/ar` } },
    } : {}),
    ...(path === "/shop" ? {
      alternates: { languages: { en: `${baseUrl}/shop`, ar: `${baseUrl}/ar/shop` } },
    } : {}),
    ...(path === "/shop/cleaning-business-profit-tracker" ? {
      alternates: {
        languages: {
          en: `${baseUrl}/shop/cleaning-business-profit-tracker`,
          ar: `${baseUrl}/ar/shop/cleaning-business-profit-tracker`,
        },
      },
    } : {}),
    ...(path.startsWith("/services/") ? {
      alternates: {
        languages: {
          en: `${baseUrl}${path}`,
          ar: `${baseUrl}/ar${path}`,
        },
      },
    } : {}),
    ...(path.startsWith("/ar/services/") ? {
      alternates: {
        languages: {
          en: `${baseUrl}${path.replace("/ar", "")}`,
          ar: `${baseUrl}${path}`,
        },
      },
    } : {}),
  }));
}