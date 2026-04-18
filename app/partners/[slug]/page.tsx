"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, use, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PARTNERS: Record<string, any> = {
  "dr-gamal-alsawah": {
    name: "Dr. Gamal Al-Sawah",
    industry: "Primary Care Consultant",
    services: ["Social Media Setup", "Content Strategy", "Media Production", "Monthly Management"],
    logo: "/brands/6.jpg",
    heroImage: "/partners/gamal-sawah-cover.jpg",
    overview: "No online presence and zero digital visibility.",
    work: [
      "Built a strong personal brand through educational content.",
      "Established authority-based content pillars.",
      "Strategic social media account setup.",
      "Professional media production for medical tips."
    ],
    results: ["Established online presence", "Increased engagement", "Generated patient inquiries"]
  },
  "dofdaa-pharmacy": {
    name: "Dofdaa Pharmacy",
    industry: "Pharmaceutical & Healthcare",
    services: ["Content Creation", "Offer Campaigns", "Monthly Planning", "Media Production"],
    logo: "/brands/1.jpg",
    heroImage: "/partners/dofdaa-cover.jpg",
    overview: "Low engagement and limited awareness of products and offers.",
    work: [
      "Combined educational content with promotional campaigns.",
      "Developed consistent posting schedules.",
      "Created high-impact offer campaigns.",
      "Strategic monthly content planning."
    ],
    results: ["Increased reach", "Higher engagement", "More customer inquiries"]
  },
  "royal-pets": {
    name: "Royal Pets",
    industry: "Pet Care & Veterinary",
    services: ["Content Creation", "Reels Production", "Account Management", "Media Production"],
    logo: "/brands/2.jpg",
    heroImage: "/partners/royal-pets-cover.jpg",
    overview: "Weak engagement and lack of emotional connection with the audience.",
    work: [
      "Created relatable and emotional pet-focused content.",
      "Produced high-quality reels to boost interaction.",
      "Professional on-site shooting and production.",
      "Comprehensive daily account management."
    ],
    results: ["Higher engagement", "More shares", "Increased customer interaction"]
  },
  "ghareeb-lighting": {
    name: "Ghareeb Lighting",
    industry: "Luxury Lighting & Home Decor",
    services: ["Content Creation", "Shooting", "Reels Production", "Media Production"],
    logo: "/brands/3.jpg",
    heroImage: "/partners/ghareeb-cover.jpg",
    overview: "Product-based business with low content appeal and weak visibility.",
    work: [
      "Focused on visual transformation content.",
      "High-end product showcasing and shooting.",
      "Produced cinematic reels for luxury lighting.",
      "Enhanced visual storytelling for premium products."
    ],
    results: ["Improved product visibility", "Increased customer interest", "Stronger brand appeal"]
  },
  "healegend-medical": {
    name: "Healegend Center",
    industry: "Specialized Medical Care",
    services: ["Content Planning", "Posting", "Video Production"],
    logo: "/brands/4.jpg",
    heroImage: "/partners/healegend-cover.jpg",
    overview: "Sensitive medical content with limited audience engagement.",
    work: [
      "Delivered clear, educational medical content.",
      "Maintained a professional and trustworthy tone.",
      "Strategic content planning for patient trust.",
      "Professional video production for clinic overview."
    ],
    results: ["Enhanced trust", "Better audience understanding", "Increased inquiries"]
  },
  "dr-heba-elkomy": {
    name: "Dr. Heba Elkomy",
    industry: "Medical Specialist",
    services: ["Content Planning", "Media Production", "Shooting Direction", "Account Management"],
    logo: "/brands/15.jpg",
    heroImage: "/partners/heba-elkomy-cover.jpg",
    overview: "New clinic with low awareness and no clear content direction.",
    work: [
      "Focused on building trust through simple and informative content.",
      "Developed a consistent visual and content direction.",
      "On-site shooting direction and professional photography.",
      "Strategic account management and daily posting."
    ],
    results: ["Improved brand visibility", "Built initial audience trust", "Consistent digital presence"]
  },
  "stylo-stationary": {
    name: "Stylo Stationary",
    industry: "Retail & Stationery",
    services: ["Content Planning", "Shooting", "Reels Production", "Media Production"],
    logo: "/brands/14.jpg",
    heroImage: "/partners/stylo-cover.jpg",
    overview: "Unstructured content and lack of clear brand direction.",
    work: [
      "Shifted to aesthetic and product-focused content.",
      "Implemented a structured visual content plan.",
      "Produced trendy reels for stationery lovers.",
      "Professional product shooting and media production."
    ],
    results: ["Consistent brand image", "Improved social engagement", "Higher product appeal"]
  }
};

export default function PartnerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const partner = PARTNERS[slug];
  const containerRef = useRef(null);

  // --- 1. منطق إخفاء الشريط العلوي (Navbar) ---
  const [isNavHidden, setIsNavHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    // إذا كنت بتنزل لتحت وبعدت 150 بكسل عن القمة
    if (latest > previous && latest > 150) {
      setIsNavHidden(true);
    } else {
      setIsNavHidden(false);
    }
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  if (!partner) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h1 className="text-xl font-black uppercase mb-8">Case Study Not Found</h1>
        <Link href="/" className="px-8 py-3 bg-yellow-400 text-black font-bold rounded-full">Back Home</Link>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen flex flex-col selection:bg-yellow-400 selection:text-black overflow-x-hidden">
      
      {/* 2. الـ Navbar مع أنيميشن الإخفاء */}
      <motion.div
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: "-100%", opacity: 0 },
        }}
        animate={isNavHidden ? "hidden" : "visible"}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-[100]"
      >
        <Navbar />
      </motion.div>

      {/* 3. إضافة relative هنا لحل مشكلة الـ container offset */}
      <main className="flex-grow pt-20 md:pt-0 relative" ref={containerRef}>
        
        {/* 🖼️ Hero Section */}
        <section className="relative w-full overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative mx-auto w-[94%] md:w-full aspect-[4/3] md:aspect-none md:h-[90vh] rounded-[2.5rem] md:rounded-none overflow-hidden shadow-2xl md:shadow-none border border-white/5 md:border-none bg-[#0a0a0a]"
          >
            <motion.div style={{ y }} className="relative w-full h-full">
              <Image 
                src={partner.heroImage} 
                alt={partner.name} 
                fill 
                priority
                className="object-contain md:object-cover" 
              />
            </motion.div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute top-8 left-8 z-20"
            >
              <Link href="/" className="flex items-center gap-2 bg-black/40 backdrop-blur-xl border border-white/10 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all group">
                 <span className="group-hover:-translate-x-1 transition-transform">←</span> Close
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* 🏷️ Info Header */}
        <section className="relative z-10 px-8 -mt-20 md:-mt-40">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-8 items-start"
            >
              <div className="p-4 bg-white rounded-2xl shadow-2xl border border-white/10 transform -rotate-3">
                <Image src={partner.logo} alt="brand logo" width={180} height={90} className="h-12 md:h-20 w-auto object-contain" />
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl md:text-[11rem] font-black uppercase tracking-tighter leading-[0.8]">{partner.name}</h1>
                <span className="inline-block bg-yellow-400 text-black px-6 py-1.5 rounded-full font-black uppercase text-[10px] md:text-xs tracking-widest">
                  {partner.industry}
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 📝 Main Content Grid */}
        <div className="max-w-7xl mx-auto px-8 py-32 grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-8 space-y-32">
            <motion.section 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic">The Challenge</h2>
              <p className="text-white/80 text-3xl md:text-6xl font-light leading-tight tracking-tight italic">
                {partner.overview}
              </p>
            </motion.section>

            <section className="space-y-12">
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic">Strategy</h2>
              <div className="grid gap-6">
                {partner.work.map((item: string, i: number) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="group p-10 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all flex flex-col gap-4"
                  >
                    <span className="text-yellow-400 font-black text-xs uppercase tracking-widest">Phase 0{i+1}</span>
                    <p className="text-white/90 text-2xl md:text-4xl font-medium leading-none">{item}</p>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-16">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-yellow-400 p-12 rounded-[4rem] text-black shadow-2xl shadow-yellow-400/10 lg:sticky lg:top-32"
            >
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-10 leading-none">The Impact</h2>
              <ul className="space-y-8">
                {partner.results.map((r: string, i: number) => (
                  <li key={i} className="flex flex-col gap-2 border-b border-black/10 pb-6">
                    <span className="text-[9px] font-black uppercase opacity-40">Result 0{i+1}</span>
                    <span className="text-xl font-black leading-tight">{r}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <div className="px-6 space-y-6">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Services Included</h3>
              <div className="flex flex-wrap gap-2">
                {partner.services.map((s: string) => (
                  <span key={s} className="px-5 py-2 rounded-full border border-white/10 text-[9px] font-black uppercase text-white/40">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* 🚀 Giant CTA */}
        <section className="py-52 bg-white text-black overflow-hidden relative">
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center px-8 relative z-10"
          >
            <h2 className="text-5xl md:text-[14rem] font-black uppercase tracking-tighter leading-tight md:leading-[0.85] mb-20">
              Let&apos;s Build <br/> Your Legacy
            </h2>
            <Link 
              href="/#contact" 
              className="inline-block px-20 py-8 bg-black text-white text-xs font-black uppercase tracking-[0.3em] rounded-full hover:scale-110 transition-transform shadow-2xl"
            >
              Start A Project
            </Link>
          </motion.div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25rem] font-black text-black/[0.02] uppercase pointer-events-none">
            Victora
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}