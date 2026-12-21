import type { Metadata } from "next";
import { findPartner } from "./partners";

export function partnerMetadata(slug: string, lang: "en" | "ar"): Metadata {
  const partner = findPartner(slug);
  if (!partner) return {};
  const { name, overview } = partner[lang];
  const title = `${name} — Deals Origin`;
  const url = `${lang === "ar" ? "/ar" : ""}/partners/${slug}`;

  return {
    title: { absolute: title },
    description: overview,
    alternates: {
      canonical: url,
      languages: { en: `/partners/${slug}`, ar: `/ar/partners/${slug}` },
    },
    openGraph: {
      title,
      description: overview,
      url,
      siteName: "Deals Origin",
      locale: lang === "ar" ? "ar_EG" : "en_US",
      type: "website",
      images: [{ url: partner.heroImage, width: 2400, height: 1350, alt: name }],
    },
  };
}
