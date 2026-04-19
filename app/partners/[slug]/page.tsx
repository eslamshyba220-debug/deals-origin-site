"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, use, useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// --- Data Object (PARTNERS) ---
const PARTNERS: Record<string, any> = {
  "dr-gamal-alsawah": {
    name: "Dr. Gamal Al-Sawah",
    industry: "Primary Care Consultant",
    services: ["Social Media Setup", "Content Strategy", "Media Production", "Monthly Management"],
    logo: "/brands/6.jpg",
    heroImage: "/partners/gamal-sawah-cover.jpg",
    overview: "No online presence and zero digital visibility.",
    work: ["Built a strong personal brand.", "Established authority-based content pillars.", "Strategic account setup.", "Professional media production."],
    results: ["Established online presence", "Increased engagement", "Generated inquiries"]
  },
  "dofdaa-pharmacy": {
    name: "Dofdaa Pharmacy",
    industry: "Pharmaceutical & Healthcare",
    services: ["Content Creation", "Offer Campaigns", "Monthly Planning", "Media Production"],
    logo: "/brands/1.jpg",
    heroImage: "/partners/dofdaa-cover.jpg",
    overview: "Low engagement and limited awareness of products and offers.",
    work: ["Combined educational content with promotions.", "Consistent posting schedules.", "High-impact offer campaigns.", "Strategic monthly planning."],
    results: ["Increased reach", "Higher engagement", "More customer inquiries"]
  },
  "royal-pets": {
    name: "Royal Pets",
    industry: "Pet Care & Veterinary",
    services: ["Content Creation", "Reels Production", "Account Management", "Media Production"],
    logo: "/brands/2.jpg",
    heroImage: "/partners/royal-pets-cover.jpg",
    overview: "Weak engagement and lack of emotional connection.",
    work: ["Created emotional pet-focused content.", "Produced high-quality reels.", "On-site shooting and production.", "Daily account management."],
    results: ["Higher engagement", "More shares", "Increased interaction"]
  },
  "ghareeb-lighting": {
    name: "Ghareeb Lighting",
    industry: "Luxury Lighting & Home Decor",
    services: ["Content Creation", "Shooting", "Reels Production", "Media Production"],
    logo: "/brands/3.jpg",
    heroImage: "/partners/ghareeb-cover.jpg",
    overview: "Product-based business with low content appeal.",
    work: ["Focused on visual transformation.", "High-end product showcasing.", "Cinematic reels production.", "Enhanced visual storytelling."],
    results: ["Improved visibility", "Increased interest", "Stronger brand appeal"]
  },
  "healegend-medical": {
    name: "Healegend Center",
    industry: "Specialized Medical Care",
    services: ["Content Planning", "Posting", "Video Production"],
    logo: "/brands/4.jpg",
    heroImage: "/partners/healegend-cover.jpg",
    overview: "Sensitive medical content with limited audience engagement.",
    work: ["Delivered clear, educational medical content.", "Maintained professional tone.", "Strategic planning for patient trust.", "Professional video production."],
    results: ["Enhanced trust", "Better understanding", "Increased inquiries"]
  },
  "healthy-cookware": {
    name: "Healthy Cookware",
    industry: "Cookware Brand",
    services: ["Content Creation", "Product Visuals", "Social Media Management"],
    logo: "/brands/13.jpg", 
    heroImage: "/partners/cookware-cover.jpg", 
    overview: "Products were not effectively presented in a way that highlights their health benefits.",
    work: ["Focused on educational content.", "Communicated value through messaging.", "Created product-focused visuals."],
    results: ["Better product understanding", "Increased engagement", "Improved brand perception"]
  },
  "dabka-aljabal": {
    name: "Dabket AlJabal",
    industry: "Lebanese Restaurant",
    services: ["Content Creation", "Shooting", "Reels Production", "Social Media Management"],
    logo: "/brands/7.jpg",
    heroImage: "/partners/dabka-cover.jpg",
    overview: "Low online visibility and lack of engaging food content.",
    work: ["Showcased authentic Lebanese food visually.", "Appetite-driven content strategy.", "High-quality food shooting.", "Dynamic reels production."],
    results: ["Improved visual presence", "Increased engagement", "Stronger customer interest"]
  },
  "dr-asmaa-gomaa": {
    name: "Dr. Asmaa Gomaa",
    industry: "Nutritionist",
    services: ["Social Media Management", "Content Creation", "Website Development"],
    logo: "/brands/8.jpg",
    heroImage: "/partners/asmaa-gomaa-cover.jpg",
    overview: "Limited online presence and lack of structured digital communication.",
    work: ["Built clear personal brand identity.", "Educational content focused on nutrition.", "Medical website development.", "Structured audience reach."],
    results: ["Stronger online presence", "Improved credibility", "Better audience reach"]
  },
  "brothers-steel": {
    name: "Brothers Steel",
    industry: "Steel & Metal Business",
    services: ["Content Creation", "Page Setup", "Basic Social Media Management"],
    logo: "/brands/9.jpg",
    heroImage: "/partners/brothers-steel-cover.jpg",
    overview: "Lack of digital presence in a highly traditional industry.",
    work: ["Established initial digital footprint.", "Professional page setup.", "Showcasing core industrial services."],
    results: ["Initial digital footprint established", "Opened new visibility channels"]
  },
  "forsha-academy": {
    name: "Farshaa",
    industry: "Bed Sheets Brand",
    services: ["Content Planning", "Shooting", "Reels Production", "Social Media Management"],
    logo: "/brands/5.jpg",
    heroImage: "/partners/forsha-cover.jpg",
    overview: "Unstructured content and inconsistent brand presentation.",
    work: ["Shifted to lifestyle-driven content strategy.", "Highlighted comfort and design.", "Reels production showing product usage.", "Consistent monthly planning."],
    results: ["Improved consistency", "Better engagement", "Stronger product appeal"]
  },
  "toothtown-dental": {
    name: "Tooth Town Clinics",
    industry: "Dental Clinics (Kids Specialized)",
    services: ["Content Creation", "Shooting", "Reels Production", "Social Media Management"],
    logo: "/brands/12.jpg",
    heroImage: "/partners/toothtown-cover.jpg",
    overview: "Needed engaging and trust-building content to connect with parents.",
    work: ["Friendly kid-oriented direction.", "Educational tips for parents.", "Trust-building clinic shoots.", "Engaging anxiety-reducing reels."],
    results: ["Higher engagement", "Improved trust", "Stronger connection"]
  },
  "dr-heba-elkomy": {
    name: "Dr. Heba Elkomy",
    industry: "Medical Specialist",
    services: ["Content Planning", "Media Production", "Shooting Direction", "Account Management"],
    logo: "/brands/15.jpg",
    heroImage: "/partners/heba-elkomy-cover.jpg",
    overview: "New clinic with low awareness and no clear content direction.",
    work: ["Trust through simple/informative content.", "Consistent visual and content direction.", "On-site shooting direction.", "Strategic account management."],
    results: ["Improved visibility", "Built initial trust", "Consistent digital presence"]
  },
  "stylo-stationary": {
    name: "Stylo Stationary",
    industry: "Retail & Stationery",
    services: ["Content Planning", "Shooting", "Reels Production", "Media Production"],
    logo: "/brands/14.jpg",
    heroImage: "/partners/stylo-cover.jpg",
    overview: "Unstructured content and lack of clear brand direction.",
    work: ["Shifted to aesthetic content.", "Structured visual plan.", "Trendy reels for stationery.", "Professional product shooting."],
    results: ["Consistent brand image", "Improved engagement", "Higher product appeal"]
  }
};

function HeroSection({ partner, containerRef }: { partner: any, containerRef: React.RefObject<HTMLDivElement> }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const { scrollYProgress } = useScroll({
    // نستخدم الـ container فقط بعد التأكد من أن الـ DOM جاهز
    target: mounted ? containerRef : undefined,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <section className="relative w-full overflow-hidden">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative mx-auto w-[94%] md:w-full aspect-[4/3] md:aspect-none md:h-[90vh] rounded-[2.5rem] md:rounded-none overflow-hidden bg-[#0a0a0a]"
      >
        <motion.div style={{ y: mounted ? y : 0 }} className="relative w-full h-full">
          {partner.heroImage && (
            <Image src={partner.heroImage} alt={partner.name} fill priority className="object-contain md:object-cover" />
          )}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <motion.div 
          initial={{ x: -20, opacity: 0 }} 
          animate={{ x: 0, opacity: 1 }} 
          transition={{ delay: 0.5 }} 
          className="absolute top-8 left-8 z-20"
        >
          <Link href="/" className="flex items-center gap-2 bg-black/40 backdrop-blur-xl border border-white/10 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
            ← Close
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default function PartnerPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  // نضمن أن الـ slug دائمًا حروف صغيرة لمطابقة المفاتيح في PARTNERS
  const slug = resolvedParams.slug.toLowerCase();
  const partner = PARTNERS[slug];
  
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNavHidden, setIsNavHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsNavHidden(latest > previous && latest > 150);
  });

  if (!partner) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 text-center">
        <h1 className="text-xl font-black uppercase mb-4 italic">Case Study Not Found</h1>
        <p className="text-white/40 text-xs mb-8 uppercase tracking-widest italic">The slug &quot;{slug}&quot; does not match our records.</p>
        <Link href="/" className="px-8 py-3 bg-yellow-400 text-black font-bold rounded-full uppercase text-xs tracking-widest">Back Home</Link>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen flex flex-col selection:bg-yellow-400 selection:text-black overflow-x-hidden">
      <motion.div
        variants={{ visible: { y: 0, opacity: 1 }, hidden: { y: "-100%", opacity: 0 } }}
        animate={isNavHidden ? "hidden" : "visible"}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-[100]"
      >
        <Navbar />
      </motion.div>

      <main className="flex-grow pt-20 md:pt-0 relative" ref={containerRef}>
        <HeroSection partner={partner} containerRef={containerRef} />

        <section className="relative z-10 px-8 -mt-20 md:-mt-40">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-8 items-start">
              <motion.div 
                initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
                animate={{ rotate: -3, scale: 1, opacity: 1 }}
                className="p-4 bg-white rounded-2xl shadow-2xl border border-white/10"
              >
                <Image src={partner.logo} alt="brand logo" width={180} height={90} className="h-12 md:h-20 w-auto object-contain" />
              </motion.div>
              <div className="space-y-4">
                <h1 className="text-5xl md:text-[11rem] font-black uppercase tracking-tighter leading-[0.8]">{partner.name}</h1>
                <span className="inline-block bg-yellow-400 text-black px-6 py-1.5 rounded-full font-black uppercase text-[10px] md:text-xs tracking-widest">
                  {partner.industry}
                </span>
              </div>
            </div>
          </div>
        </section>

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

            <motion.section 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic">Strategy</h2>
              <div className="grid gap-6">
                {partner.work.map((item: string, i: number) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="p-10 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all"
                  >
                    <span className="text-yellow-400 font-black text-xs uppercase tracking-widest">Phase 0{i+1}</span>
                    <p className="text-white/90 text-2xl md:text-4xl font-medium mt-4 leading-none">{item}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>

          <aside className="lg:col-span-4 space-y-16">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-yellow-400 p-12 rounded-[4rem] text-black lg:sticky lg:top-32 shadow-2xl"
            >
              <h2 className="text-3xl font-black uppercase mb-10 leading-none tracking-tighter">The Impact</h2>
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
                  <span key={s} className="px-5 py-2 rounded-full border border-white/10 text-[9px] font-black uppercase text-white/40 italic">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="py-52 bg-white text-black relative overflow-hidden">
          <div className="text-center px-8 relative z-10">
            <h2 className="text-5xl md:text-[14rem] font-black uppercase tracking-tighter leading-tight md:leading-[0.85] mb-20">
              Let&apos;s Build <br/> Your Legacy
            </h2>
            <Link href="/#contact" className="inline-block px-20 py-8 bg-black text-white text-xs font-black uppercase tracking-[0.3em] rounded-full hover:scale-110 transition-transform">
              Start A Project
            </Link>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] md:text-[25rem] font-black text-black/[0.02] uppercase pointer-events-none italic select-none">
            Deals
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}