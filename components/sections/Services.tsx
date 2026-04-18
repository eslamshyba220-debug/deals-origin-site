"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Share2, 
  BarChart3, 
  Palette, 
  Video, 
  CalendarDays, 
  Code2, 
  Printer, 
  Megaphone 
} from "lucide-react";

// تم تحديث الخدمات والـ Slugs والـ Icons بناءً على طلبك
const items = [
  { 
    slug: "social-media-management", 
    title: "Social Media Management", 
    desc: "Consistent growth engine for your brand platforms.", 
    Icon: Share2 
  },
  { 
    slug: "performance-marketing", 
    title: "Performance Marketing", 
    desc: "Data-driven campaigns focused on real ROI results.", 
    Icon: BarChart3 
  },
  { 
    slug: "branding-creative-direction", 
    title: "Branding & Creative Direction", 
    desc: "Building a clear and memorable brand identity.", 
    Icon: Palette 
  },
  { 
    slug: "media-production", 
    title: "Media Production", 
    desc: "High-quality visual content that captures attention.", 
    Icon: Video 
  },
  { 
    slug: "event-production-coverage", 
    title: "Event Production & Coverage", 
    desc: "Capturing every moment from planning to execution.", 
    Icon: CalendarDays 
  },
  { 
    slug: "website-development", 
    title: "Website Development", 
    desc: "Modern responsive sites built for conversion.", 
    Icon: Code2 
  },
  { 
    slug: "printing-production", 
    title: "Printing & Production", 
    desc: "High-quality offline brand materials and prints.", 
    Icon: Printer 
  },
  { 
    slug: "outdoor-advertising", 
    title: "Outdoor Advertising", 
    desc: "Maximize visibility with strategic outdoor campaigns.", 
    Icon: Megaphone 
  },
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
    <section id="services" className="py-20 md:py-32 relative overflow-hidden bg-black isolate">
      
      {/* 🐙 Background Decor */}
      <div className="absolute inset-0 bg-[url('/octobac.png')] bg-no-repeat bg-right bg-contain opacity-5 pointer-events-none z-0 hidden md:block transition-opacity duration-1000" />
      
      <div className="mx-auto max-w-6xl px-4 md:px-6 relative z-10">
        <FadeUp>
          <div className="flex flex-col items-center md:items-start">
            <p className="text-yellow-400 tracking-[0.3em] uppercase text-[10px] md:text-xs font-black mb-3">
              Our Expertise
            </p>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">
              What We <span className="text-yellow-400">Do Best</span>
            </h2>
          </div>
        </FadeUp>

        {/* Grid Container */}
        <div 
          className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8" 
          onMouseLeave={() => setHovered(null)}
        >
          {items.map((it, idx) => {
            const isActive = hovered === idx;
            const isDimmed = hovered !== null && hovered !== idx;
            
            return (
              <FadeUp key={it.slug} delay={0.05 * idx}>
                <motion.div
                  onMouseEnter={() => setHovered(idx)}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`
                    group relative rounded-[2rem] md:rounded-[3rem] border transition-all duration-500 overflow-hidden
                    aspect-square flex flex-col justify-between p-5 md:p-10
                    ${isActive 
                      ? "border-yellow-400/40 bg-yellow-400/5 shadow-[0_20px_50px_-20px_rgba(250,204,21,0.15)]" 
                      : "border-white/10 bg-white/[0.03]"}
                    ${isDimmed ? "opacity-30 grayscale-[0.5] scale-[0.98]" : "opacity-100"}
                  `}
                >
                  <Link href={`/services/${it.slug}`} className="flex flex-col h-full cursor-pointer">
                    <div className="flex items-start justify-between">
                      {/* Icon Box */}
                      <div className={`
                        h-10 w-10 md:h-14 md:w-14 rounded-xl md:rounded-2xl grid place-items-center transition-all duration-500
                        ${isActive ? "bg-yellow-400 text-black rotate-6" : "bg-yellow-400/10 text-yellow-400 border border-yellow-400/20"}
                      `}>
                        <it.Icon className="w-5 h-5 md:w-7 md:h-7" strokeWidth={2.5} />
                      </div>
                      
                      {/* Floating Octo Arm Indicator */}
                      <div className={`
                        relative w-8 h-6 md:w-12 md:h-8 transition-all duration-500
                        ${isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}
                      `}>
                        <Image 
                          src="/octo-arm.png" 
                          alt="Octo" 
                          fill 
                          sizes="(max-width: 768px) 32px, 48px"
                          className="object-contain" 
                        />
                      </div>
                    </div>

                    <div className="mt-auto">
                      <h3 className="text-sm md:text-2xl font-black text-white leading-tight mb-2 uppercase tracking-tight group-hover:text-yellow-400 transition-colors">
                        {it.title}
                      </h3>
                      
                      <p className="text-[10px] md:text-base text-white/40 line-clamp-2 leading-relaxed mb-4 md:mb-8 font-medium">
                        {it.desc}
                      </p>

                      <div className="pt-4 md:pt-6 border-t border-white/5 flex items-center justify-between">
                        <span className={`
                          text-[8px] md:text-xs uppercase tracking-[0.2em] font-black transition-all duration-300
                          ${isActive ? "text-yellow-400 tracking-[0.3em]" : "text-white/20"}
                        `}>
                          View Details
                        </span>
                        <div className={`
                          h-6 w-6 md:h-10 md:w-10 rounded-full border grid place-items-center transition-all duration-500
                          ${isActive ? "bg-yellow-400 border-yellow-400 text-black scale-110" : "border-white/10 text-yellow-400"}
                        `}>
                            <span className="text-xs md:text-lg font-bold">→</span>
                        </div>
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