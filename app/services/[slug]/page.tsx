"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

/* ================= CONFIG ================= */
const WHATSAPP_NUMBER = "201010701150";
const EMAIL = "info@dealsorigin.com";

/* ================= DATA ================= */
const services: Record<
  string,
  {
    title: string;
    subtitle: string;
    paragraph: string;
    points: string[];
    outcomes: string[];
  }
> = {
  "social-media-marketing": {
    title: "Social Media Marketing",
    subtitle: "Build trust, grow fast, and turn followers into real customers.",
    paragraph:
      "We manage your social media the right way—from strategy to content creation and daily execution. We create posts that look professional, speak your brand voice, and attract the exact audience you want. Then we support it with smart campaigns and continuous optimization to drive consistent growth.",
    points: [
      "Content strategy + monthly planning",
      "Professional designs aligned with your brand identity",
      "Captions that educate, sell, and build trust",
      "Community management & engagement (replies, comments, DMs guidance)",
      "Targeted ad campaigns + optimization",
      "Monthly reporting & improvement plan",
      "✅ Photography / shooting support for content (as needed)",
    ],
    outcomes: [
      "Higher engagement and stronger brand presence",
      "More reach to the right audience",
      "More inquiries and leads through social media",
      "A clear content system you can scale month after month",
    ],
  },

  "branding-design": {
    title: "Branding & Design",
    subtitle: "A brand identity people remember—and trust instantly.",
    paragraph:
      "Branding is more than a logo. We build a complete identity that makes your business look premium and consistent everywhere.",
    points: [
      "Brand identity: colors, fonts, and visual style",
      "Social media design templates",
      "Creative direction for campaigns",
      "Brand guidelines",
      "Marketing materials",
      "✅ Photography direction (optional)",
    ],
    outcomes: [
      "Stronger brand image",
      "Consistent look everywhere",
      "Higher trust & conversions",
      "Faster content production",
    ],
  },

  "performance-analytics": {
    title: "Performance & Analytics",
    subtitle: "Track results, improve performance, and scale what works.",
    paragraph:
      "Marketing without data is guessing. We track, analyze, and optimize what matters.",
    points: [
      "Performance tracking",
      "KPIs & reports",
      "A/B testing",
      "ROI optimization",
      "Audience insights",
      "Growth roadmap",
    ],
    outcomes: [
      "Lower costs",
      "Better ROI",
      "Predictable leads",
      "Data-driven decisions",
    ],
  },

  "seo-content": {
    title: "SEO & Content",
    subtitle: "Get found on Google and attract ready-to-buy customers.",
    paragraph:
      "SEO helps you grow long-term by improving visibility and organic traffic.",
    points: [
      "Keyword research",
      "On-page SEO",
      "Content writing",
      "Local SEO",
      "Tracking & optimization",
    ],
    outcomes: [
      "Higher rankings",
      "More organic traffic",
      "Qualified leads",
      "Long-term growth",
    ],
  },
};

/* ================= UI ================= */
function SmallBtn({
  href,
  children,
  variant = "ghost",
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "yellow" | "ghost";
  external?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-xs md:text-sm font-semibold transition";
  const styles =
    variant === "yellow"
      ? "bg-yellow-400 text-black hover:opacity-90"
      : "border border-white/15 bg-white/5 text-white hover:bg-white/10";

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`${base} ${styles}`}
    >
      {children}
    </a>
  );
}

/* ================= PAGE ================= */
export default function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = React.use(params);
  const data = services[slug];
  const titleSafe = data?.title ?? "Deals Origin Services";

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Deals Origin, I want to know more about: ${titleSafe}`
  )}`;

  const emailLink = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Inquiry about ${titleSafe}`
  )}`;

  return (
    <motion.main
      className="min-h-screen bg-black text-white relative overflow-hidden isolate"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {/* ✅ Background octobac – Mobile & Desktop */}
      <div
        className="
          absolute
          right-60 top-50
          w-[260px] h-[260px]
          md:w-[1000px] md:h-[1000px]
          bg-[url('/octobac.png')]
          bg-no-repeat bg-contain
          opacity-[0.12]
          pointer-events-none
          z-0
        "
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-24">
        {/* Back + Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <Link
            href="/#services"
            className="text-sm text-yellow-300 hover:underline"
          >
            ← Back to Services
          </Link>

          <div className="flex gap-2">
            <SmallBtn href={emailLink}>Email</SmallBtn>
            <SmallBtn href={whatsappLink} external variant="yellow">
              WhatsApp
            </SmallBtn>
          </div>
        </div>

        {data ? (
          <>
            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold">
              {data.title}
            </h1>
            <p className="mt-3 text-white/70 text-lg">{data.subtitle}</p>

            <div className="mt-10 grid md:grid-cols-2 gap-8">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h2 className="text-xl font-bold">Overview</h2>
                <p className="mt-3 text-white/70">{data.paragraph}</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h2 className="text-xl font-bold">Results</h2>
                <ul className="mt-4 space-y-3 text-white/70">
                  {data.outcomes.map((o) => (
                    <li key={o} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 bg-yellow-400 rounded-full" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        ) : (
          <h1 className="text-3xl font-bold mt-10">Service not found</h1>
        )}
      </div>
    </motion.main>
  );
}