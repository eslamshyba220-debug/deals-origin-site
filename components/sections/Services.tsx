"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Share2, BarChart3, Palette, Video, 
  CalendarDays, Code2, Printer, Megaphone 
} from "lucide-react";

const items = [
  { slug: "social-media-management", title: "Social Media Management", desc: "Consistent growth engine for your brand platforms.", Icon: Share2 },
  { slug: "performance-marketing", title: "Performance Marketing", desc: "Data-driven campaigns focused on real ROI results.", Icon: BarChart3 },
  { slug: "branding-creative-direction", title: "Branding & Creative Direction", desc: "Building a clear and memorable brand identity.", Icon: Palette },
  { slug: "media-production", title: "Media Production", desc: "High-quality visual content that captures attention.", Icon: Video },
  { slug: "event-production-coverage", title: "Event Production & Coverage", desc: "Capturing every moment from planning to execution.", Icon: CalendarDays },
  { slug: "website-development", title: "Website Development", desc: "Modern responsive sites built for conversion.", Icon: Code2 },
  { slug: "printing-production", title: "Printing & Production", desc: "High-quality offline brand materials and prints.", Icon: Printer },
  { slug: "outdoor-advertising", title: "Outdoor Advertising", desc: "Maximize visibility with strategic outdoor campaigns.", Icon: Megaphone },
];

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true, amount: 0.1 }} 
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

export default function Services() {
  const [hovered, setHovered] = React.useState<number | null>(null);

  return (
    <section id="services" className="py-16 md:py-32 relative overflow-hidden bg-white isolate">
      {/* 🐙 Background Decor */}
      <div className="absolute inset-0 bg-[url('/octobac.png')] bg-no-repeat bg-right bg-contain opacity-[0.03] pointer-events-none z-0 hidden md:block grayscale" />
      
      <div className="mx-auto max-w-6xl px-4 md:px-6 relative z-10">
        <FadeUp>
          <div className="flex flex-col items-center md:items-start mb-10 md:mb-16">
            <p className="text-yellow-600 tracking-[0.3em] uppercase text-[10px] md:text-xs font-black mb-3">
              Our Expertise
            </p>
            <h2 className="text-3xl md:text-6xl font-black text-black tracking-tighter uppercase leading-none text-center md:text-left">
              What We <span className="text-yellow-500">Do Best</span>
            </h2>
          </div>
        </FadeUp>

        <div 
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8" 
          onMouseLeave={() => setHovered(null)}
        >
          {items.map((it, idx) => {
            const isActive = hovered === idx;
            const isDimmed = hovered !== null && hovered !== idx;
            
            return (
              <FadeUp key={it.slug} delay={0.05 * idx}>
                <motion.div
                  onMouseEnter={() => setHovered(idx)}
                  whileHover={{ y: -5 }}
                  className={`
                    group relative rounded-[1.2rem] md:rounded-[3rem] border transition-all duration-500
                    /* شكل مربع في الموبايل ومستطيل في الديسكتوب */
                    aspect-square md:aspect-[4/5] 
                    flex flex-col p-2.5 md:p-10
                    ${isActive 
                      ? "border-yellow-500/40 bg-[#252525] shadow-xl" 
                      : "border-black/[0.05] bg-[#1a1a1a] shadow-sm"}
                    ${isDimmed ? "opacity-60 scale-[0.98]" : "opacity-100"}
                  `}
                >
                  <Link href={`/services/${it.slug}`} className="flex flex-col h-full cursor-pointer">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-1.5 md:mb-6">
                      <div className={`
                        h-6 w-6 md:h-14 md:w-14 rounded-md md:rounded-2xl grid place-items-center transition-all duration-500
                        ${isActive ? "bg-yellow-500 text-black shadow-lg shadow-yellow-500/20" : "bg-white/5 text-yellow-500 border border-white/10"}
                      `}>
                        <it.Icon className="w-3 h-3 md:w-7 md:h-7" strokeWidth={2.5} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-grow flex flex-col justify-start overflow-hidden min-h-0">
                      <h3 className={`
                        /* رجعنا الاسم كامل وصغرنا الخط عشان المربع يشيله */
                        text-[11.5px] md:text-2xl font-black leading-[1.03] mb-1 md:mb-3 uppercase tracking-tighter transition-colors duration-300 break-words
                        ${isActive ? "text-yellow-500" : "text-white"}
                      `}>
                        {it.title}
                      </h3>
                      <p className="text-[10px] md:text-base text-yellow-500 leading-[1.15] font-bold line-clamp-3 md:line-clamp-4">
                        {it.desc}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="mt-1 md:mt-4 pt-1.5 md:pt-4 border-t border-white/5 flex items-center justify-between">
                      <span className={`
                        text-[8px] md:text-[10px] uppercase tracking-[0.08em] md:tracking-[0.2em] font-black
                        ${isActive ? "text-yellow-500" : "text-white/20"}
                      `}>
                        Details
                      </span>
                      <div className={`
                        h-5 w-5 md:h-11 md:w-11 rounded-full border grid place-items-center
                        ${isActive ? "bg-yellow-500 border-yellow-500 text-black" : "border-white/10 text-white"}
                      `}>
                        <span className="text-[8px] md:text-xl font-bold">→</span>
                      </div>
                    </div>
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