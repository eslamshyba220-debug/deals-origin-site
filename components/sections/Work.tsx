"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  { title: "E-commerce Campaign", tag: "Ads + Creative" },
  { title: "Brand Launch", tag: "Branding" },
  { title: "Restaurant Growth", tag: "Social Media" },
  { title: "SEO Boost", tag: "Content + SEO" },
  { title: "Lead Generation", tag: "Funnels" },
  { title: "Rebrand Project", tag: "Design System" },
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

export default function Work() {
  return (
    <section
      id="work"
      className="relative py-20 md:py-28 border-t border-white/10 overflow-hidden"
    >
      {/* 🐙 Desktop background arm */}
      <div className="hidden md:block absolute inset-0 pointer-events-none z-0">
        <Image
          src="/octo-arm-work.png"
          alt="Octopus arm background"
          fill
          className="object-contain object-right opacity-[0.10] scale-95"
        />
      </div>

      {/* 🐙 Mobile background arm (behind text) */}
      <div className="md:hidden absolute top-20 right-0 w-full h-[260px] pointer-events-none z-0">
        <Image
          src="/octo-arm-work.png"
          alt="Octopus arm mobile background"
          fill
          className="object-contain object-right opacity-[0.10]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <FadeUp>
          <p className="text-yellow-400 tracking-[0.28em] uppercase text-sm">
            Our Work
          </p>

          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold">
            Recent Projects
          </h2>

          <p className="mt-4 text-white/70 max-w-2xl">
            A few examples of what we build—creative that looks good and performs.
          </p>
        </FadeUp>

        {/* Projects */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {projects.map((p, i) => (
            <FadeUp key={p.title} delay={0.06 * i}>
              <div className="group rounded-2xl border border-white/10 bg-white/5 overflow-hidden transition-all hover:border-yellow-400/40">
                <div className="aspect-[16/10] bg-black/40 border-b border-white/10 grid place-items-center">
                  <div className="text-white/45 text-sm">(Project image)</div>
                </div>

                <div className="p-4 md:p-5">
                  <div className="text-xs text-yellow-300 tracking-[0.22em] uppercase">
                    {p.tag}
                  </div>

                  <div className="mt-1.5 font-bold text-base md:text-lg">
                    {p.title}
                  </div>

                  <div className="mt-2.5 text-sm text-white/65">
                    View case study{" "}
                    <span className="text-yellow-300 group-hover:underline">
                      →
                    </span>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}