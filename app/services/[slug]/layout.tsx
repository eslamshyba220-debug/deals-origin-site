import type { Metadata } from "next";

const serviceTitles: Record<string, string> = {
  "social-media-management": "Social Media Management",
  "performance-marketing": "Performance Marketing",
  "branding-creative-direction": "Branding & Creative Direction",
  "media-production": "Media Production",
  "event-production-coverage": "Event Production & Coverage",
  "outdoor-advertising": "Outdoor Advertising",
  "printing-production": "Printing & Production",
  "website-development": "Website Design & Development",
  "app-development": "App Development",
  "custom-systems-crm": "Custom Systems & CRM Development",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = serviceTitles[slug] || "Services";

  return {
    title,
    description: `${title} for growing businesses, scoped around your goals by Deals Origin in Alexandria, Egypt.`,
    alternates: {
      canonical: `/services/${slug}`,
      languages: { en: `/services/${slug}`, ar: `/ar/services/${slug}` },
    },
  };
}

export default function ServiceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
