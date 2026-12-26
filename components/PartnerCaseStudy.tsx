"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PartnerGallery from "@/components/PartnerGallery";
import type { Partner } from "@/content/partners";

/* Same layout as the original app/partners/* pages, driven by content/partners.ts. */

const labels = {
  en: {
    close: "← Close",
    focus: "Project focus",
    execution: "Strategic Execution",
    services: "Services Done",
    outcome: "What we delivered",
    logo: (name: string) => `${name} logo`,
  },
  ar: {
    close: "→ إغلاق",
    focus: "محور المشروع",
    execution: "التنفيذ الاستراتيجي",
    services: "الخدمات المنفذة",
    outcome: "ما قدمناه",
    logo: (name: string) => `شعار ${name}`,
  },
};

function AnimatedArrowCircle() {
  return (
    <div aria-hidden className="relative w-16 h-16 flex-shrink-0 mt-2">
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-dashed border-yellow-600/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute inset-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="text-yellow-600"
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.1, 0.8], x: [-2, 2, -2], y: [2, -2, 2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M6 18L18 6M18 6H10M18 6V14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </div>
    </div>
  );
}

export default function PartnerCaseStudy({ partner, lang }: { partner: Partner; lang: "en" | "ar" }) {
  const isArabic = lang === "ar";
  const t = labels[lang];
  const copy = partner[lang];
  const mainRef = useRef<HTMLElement>(null);
  const [isNavHidden, setIsNavHidden] = useState(false);
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({ target: mainRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsNavHidden(latest > previous && latest > 150);
  });

  // Letter-spacing breaks joined Arabic letters, and tight line heights clip them.
  const label = isArabic ? "text-lg font-black" : "text-sm font-black uppercase tracking-[0.4em]";

  return (
    <div
      lang={lang}
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-white text-black min-h-screen flex flex-col selection:bg-yellow-400 selection:text-black overflow-x-hidden"
    >
      <motion.div
        variants={{ visible: { y: 0, opacity: 1 }, hidden: { y: "-100%", opacity: 0 } }}
        animate={isNavHidden ? "hidden" : "visible"}
        className="fixed top-0 left-0 right-0 z-[100]"
      >
        <Navbar />
      </motion.div>

      <main className="flex-grow pt-20 md:pt-0 relative" ref={mainRef}>
        <section className="relative w-full overflow-hidden">
          <div className="relative mx-auto w-[94%] md:w-full aspect-[4/3] md:aspect-auto md:h-[90vh] rounded-[2.5rem] md:rounded-none overflow-hidden bg-gray-100">
            <motion.div style={{ y }} className="relative w-full h-full">
              <Image src={partner.heroImage} alt={copy.name} fill priority sizes="100vw" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
            <Link
              href={isArabic ? "/ar" : "/"}
              className={`absolute top-6 start-6 md:top-24 md:start-8 z-20 bg-white/80 backdrop-blur-xl border border-black/5 px-6 py-2 rounded-full font-black text-black hover:bg-black hover:text-white transition-all ${
                isArabic ? "text-sm" : "text-[10px] uppercase tracking-widest"
              }`}
            >
              {t.close}
            </Link>
          </div>
        </section>

        <section className="relative z-10 px-8 -mt-20 md:-mt-40">
          <div className="max-w-7xl mx-auto flex flex-col gap-8 items-start">
            <div className="p-4 bg-white rounded-2xl shadow-2xl border border-black/5 -rotate-3">
              <Image
                src={partner.logo.src}
                alt={t.logo(copy.name)}
                width={partner.logo.width}
                height={partner.logo.height}
                sizes="380px"
                className="h-12 md:h-20 w-auto object-contain"
              />
            </div>
            <div className="space-y-4">
              <h1
                className={
                  isArabic
                    ? "text-4xl md:text-7xl font-black leading-tight"
                    : "text-5xl md:text-8xl lg:text-[11rem] font-black uppercase tracking-tighter leading-[0.8]"
                }
              >
                {copy.name}
              </h1>
              <p
                className={`inline-block bg-yellow-500 px-6 py-1.5 rounded-full font-black ${
                  isArabic ? "text-sm" : "uppercase text-[10px] tracking-widest"
                }`}
              >
                {copy.industry}
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-8 py-32 grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-8 space-y-32">
            <section className="space-y-8">
              <h2 className={`${label} text-black/40`}>{t.focus}</h2>
              <p className="text-3xl md:text-6xl font-black leading-tight uppercase">{copy.overview}</p>
            </section>

            <section className="space-y-12">
              <h2 className={`${label} text-black/40`}>{t.execution}</h2>
              <div className="grid gap-6">
                {copy.work.map((item) => (
                  <motion.div
                    key={item}
                    className="p-10 rounded-[3rem] bg-gray-50 border border-black/5 flex flex-col md:flex-row items-start md:items-center gap-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <AnimatedArrowCircle />
                    <p className="text-2xl md:text-4xl font-black leading-tight uppercase flex-grow">{item}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            <section className="space-y-12">
              <h2 className={`${label} text-yellow-600`}>{t.services}</h2>
              <ul className="flex flex-wrap gap-4">
                {copy.services.map((service) => (
                  <li
                    key={service}
                    className={`px-8 py-4 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-700 font-black ${
                      isArabic ? "text-base" : "uppercase text-sm tracking-widest"
                    }`}
                  >
                    {service}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="bg-yellow-500 p-12 rounded-[4rem] shadow-2xl">
              <h2 className={`text-3xl font-black mb-10 ${isArabic ? "" : "uppercase tracking-tighter"}`}>{t.outcome}</h2>
              <ul className="space-y-8">
                {copy.delivered.map((item) => (
                  <li key={item} className={`border-b border-black/10 pb-6 text-xl font-black leading-tight ${isArabic ? "" : "uppercase"}`}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <PartnerGallery posts={partner.posts} reels={partner.reels} name={copy.name} lang={lang} />
      </main>

      <Footer />
    </div>
  );
}
