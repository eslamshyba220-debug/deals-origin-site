"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Megaphone, Palette, BarChart3, Search } from "lucide-react";

const items = [
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    desc: "Content, strategy, and growth campaigns across platforms.",
    Icon: Megaphone,
  },
  {
    slug: "branding-design",
    title: "Branding & Design",
    desc: "Visual identity, creative direction, and brand guidelines.",
    Icon: Palette,
  },
  {
    slug: "performance-analytics",
    title: "Performance & Analytics",
    desc: "Tracking, reporting, and optimizing results with data.",
    Icon: BarChart3,
  },
  {
    slug: "seo-content",
    title: "SEO & Content",
    desc: "Search optimization, keywords, and high-quality content.",
    Icon: Search,
  },
];

function FadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Services() {
  const [hovered, setHovered] = React.useState<number | null>(null);

  return (
    <section
      id="services"
      className="py-20 md:py-28 relative overflow-hidden isolate"
    >
      {/* ✅ Background octobac – Desktop only */}
      <div
        className="
          hidden md:block
          absolute inset-0
          bg-[url('/octobac.png')]
          bg-no-repeat
          bg-right
          bg-contain
          opacity-10
          pointer-events-none
          z-0
        "
      />

      <div className="mx-auto max-w-6xl px-6 relative z-10">
        <FadeUp>
          <p className="text-yellow-400 tracking-[0.28em] uppercase text-sm">
            Our Services
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold">
            What We Do Best
          </h2>
          <p className="mt-4 text-white/70 max-w-2xl">
            We build digital strategies that turn attention into customers—fast,
            measurable, and scalable.
          </p>
        </FadeUp>

        <div
          className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          onMouseLeave={() => setHovered(null)}
        >
          {items.map((it, idx) => {
            const isActive = hovered === idx;
            const isDimmed = hovered !== null && hovered !== idx;

            return (
              <FadeUp key={it.slug} delay={0.08 * idx}>
                <motion.div
                  onMouseEnter={() => setHovered(idx)}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className={[
                    "group rounded-2xl border bg-white/5 p-6 transition-all",
                    "border-white/10",
                    isActive
                      ? "border-yellow-400/70 bg-white/[0.07] shadow-[0_0_0_1px_rgba(250,204,21,0.25)]"
                      : "",
                    isDimmed ? "blur-[1.5px] opacity-40" : "blur-0 opacity-100",
                  ].join(" ")}
                >
                  <Link
                    href={`/services/${it.slug}`}
                    className="block"
                    aria-label={it.title}
                  >
                    {/* ✅ Icon + Octo Arm (small) */}
                    <div className="flex items-center gap-2">
                      <div className="h-11 w-11 rounded-xl bg-yellow-400/15 border border-yellow-400/25 grid place-items-center">
                        <it.Icon className="text-yellow-300" size={20} />
                      </div>

                      {/* ✅ Mobile: always show | Desktop: show only on hover */}
                      <div
                        className={[
                          "relative",
                          "w-[44px] h-[28px]",
                          "pointer-events-none",
                          "opacity-100",
                          "lg:opacity-0 lg:group-hover:opacity-80",
                          "transition-opacity duration-300 ease-out",
                        ].join(" ")}
                      >
                        <Image
                          src="/octo-arm.png"
                          alt="Octopus arm"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>

                    {/* ✅ Title height fix */}
                    <h3 className="mt-5 font-bold text-lg leading-snug min-h-[52px]">
                      {it.title}
                    </h3>

                    <p className="mt-2 text-sm text-white/65 leading-relaxed line-clamp-3 min-h-[60px]">
                      {it.desc}
                    </p>

                    <div className="mt-5 h-px w-full bg-white/10" />

                    <p className="mt-4 text-xs text-white/55">
                      Learn more{" "}
                      <span className="text-yellow-300 group-hover:underline">
                        →
                      </span>
                    </p>
                  </Link>
                </motion.div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}