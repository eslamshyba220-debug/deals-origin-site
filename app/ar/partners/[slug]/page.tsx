import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PartnerCaseStudy from "@/components/PartnerCaseStudy";
import { partnerMetadata } from "@/content/partner-metadata";
import { findPartner, partners } from "@/content/partners";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return partners.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return partnerMetadata((await params).slug, "ar");
}

export default async function ArabicPartnerPage({ params }: PageProps) {
  const partner = findPartner((await params).slug);
  if (!partner) notFound();
  return <PartnerCaseStudy partner={partner} lang="ar" />;
}
