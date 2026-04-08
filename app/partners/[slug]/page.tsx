import Image from "next/image";
import Link from "next/link";

const PARTNERS: Record<
  string,
  {
    name: string;
    industry: string;
    services: string[]; // ✅ بدل service واحدة
    logo: string;
    overview: string;
    work: string[];
    results: string[];
  }
> = {
  healegend: {
    name: "HealLegend",
    industry: "Chronic & Deep Wound Care Center",
    services: ["Social Media Marketing", "Photography & Content Shooting"],
    logo: "/brands/healegend.png",
    overview:
      "HealLegend is a specialized medical center focused on treating chronic and deep wounds. The goal was to build a strong digital presence, increase awareness, and reach the right audience through social media — supported with professional photography to build trust and credibility.",
    work: [
      "Developed a complete social media marketing strategy tailored to the healthcare sector",
      "Planned educational and trust-building content aligned with medical guidelines",
      "Captured professional photography and clinic visuals to strengthen brand credibility",
      "Designed consistent brand-aligned creatives and templates",
      "Wrote clear, informative captions that build trust",
      "Ran targeted ad campaigns to reach patients who need chronic wound care",
    ],
    results: [
      "Increased engagement across social media platforms",
      "Stronger brand awareness and credibility",
      "Higher reach among the target audience",
      "More inquiries and potential patients through social media",
    ],
  },

  toothtown: {
    name: "ToothTown",
    industry: "Dental Clinic",
    services: ["Social Media Marketing", "Photography & Content Shooting"],
    logo: "/brands/toothtown.png",
    overview:
      "Deals Origin helped ToothTown build a modern, attractive online presence through creative content, targeted campaigns, and professional photography that showcased real results and clinic quality.",
    work: [
      "Created engaging dental content focused on patient education",
      "Produced professional photo content (clinic, team, and treatments) for social media",
      "Designed modern visuals aligned with the brand identity",
      "Showcased real results in a clear and trustworthy way",
      "Launched targeted campaigns to attract new patients",
    ],
    results: [
      "Higher engagement rate and stronger online presence",
      "Improved clinic visibility and credibility",
      "More patient inquiries through social media",
    ],
  },

  "dr-asmaa": {
    name: "Dr. Asmaa",
    industry: "Nutrition & Diet Planning",
    services: ["Social Media Marketing", "Photography & Content Shooting"],
    logo: "/brands/dr-asmaa.png",
    overview:
      "For Dr. Asmaa, Deals Origin built a strong personal brand through educational and motivational content — supported by high-quality photography that reflected a professional and trustworthy nutrition expert.",
    work: [
      "Created educational and motivational nutrition content",
      "Captured professional personal-brand photos for social platforms",
      "Built a consistent posting schedule and content pillars",
      "Designed clean visuals that match the branding style",
    ],
    results: [
      "Stronger personal branding and credibility",
      "Increased audience growth and engagement",
      "More clients through social media presence",
    ],
  },

  dofdaa: {
    name: "Dofdaa Pharmacy",
    industry: "Pharmacy",
    services: ["Social Media Marketing", "Photography & Content Shooting"],
    logo: "/brands/dofdaa.png",
    overview:
      "Deals Origin managed Dofdaa’s social media by creating informative and promotional content — supported with product photography to highlight offers, products, and health tips in a professional way.",
    work: [
      "Created informative content and promotional campaigns",
      "Captured product photography for offers and featured items",
      "Highlighted health tips and seasonal campaigns",
      "Maintained consistent communication and content schedule",
    ],
    results: ["Increased brand awareness", "Higher customer interaction online"],
  },

  stylo: {
    name: "Stylo Bookstore",
    industry: "Bookstore & Stationery",
    services: ["Social Media Marketing", "Photography & Content Shooting"],
    logo: "/brands/stylo.png",
    overview:
      "With creative visuals, campaigns, and professional product photography, Deals Origin helped Stylo attract book lovers and students, making social media a key channel for promotions and new arrivals.",
    work: [
      "Produced product photography for stationery and book collections",
      "Designed creative visuals and engaging campaigns",
      "Showcased products, promotions, and new arrivals consistently",
      "Built content that targets students and book lovers",
    ],
    results: ["Stronger engagement with the audience", "Increased product interest"],
  },

  ghareeb: {
    name: "Ghareeb",
    industry: "Lighting & Chandeliers",
    services: ["Social Media Marketing", "Photography & Content Shooting"],
    logo: "/brands/ghareeb.png",
    overview:
      "Deals Origin built a strong visual identity for Ghareeb by combining professional photography with elegant social media content to showcase lighting products in an attractive way and increase visibility.",
    work: [
      "Captured high-quality product photography to highlight details and craftsmanship",
      "Created professional and elegant social media content",
      "Designed brand-aligned visuals to support a premium identity",
      "Improved product presentation and storytelling through content",
    ],
    results: ["Increased brand visibility", "Stronger visual presence on social media"],
  },
};

export default async function PartnerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const partner = PARTNERS[slug];

  if (!partner) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Partner not found
      </div>
    );
  }

  return (
    <main className="bg-black text-white">
      {/* HERO */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-5xl px-6 py-20 flex items-center gap-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <Image
              src={partner.logo}
              alt={partner.name}
              width={180}
              height={90}
              className="h-14 w-auto object-contain"
            />
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold">{partner.name}</h1>
            <p className="text-white/60">{partner.industry}</p>

            {/* ✅ Services Provided */}
            <div className="mt-3 flex flex-wrap gap-2">
              {partner.services.map((s) => (
                <span
                  key={s}
                  className="text-xs px-3 py-1 rounded-full bg-yellow-400/15 border border-yellow-400/25 text-yellow-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl font-bold mb-4">Overview</h2>
          <p className="text-white/70 leading-relaxed">{partner.overview}</p>
        </div>
      </section>

      {/* WHAT WE DID */}
      <section className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl font-bold mb-6">What We Did</h2>
          <ul className="space-y-3 text-white/70 list-disc list-inside">
            {partner.work.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* RESULTS */}
      <section className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl font-bold mb-6">Results</h2>
          <ul className="space-y-3 text-white/70 list-disc list-inside">
            {partner.results.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/10 text-center">
        <h2 className="text-2xl font-extrabold">Want results like this?</h2>
        <p className="mt-3 text-white/60">Let’s build your next success story.</p>
        <Link
          href="/#contact"
          className="inline-flex mt-6 px-8 py-3 rounded-full bg-yellow-400 text-black font-semibold hover:opacity-90 transition"
        >
          Contact Deals Origin
        </Link>
      </section>
    </main>
  );
}
