"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PARTNER = {
  name: "Brothers Steel",
  industry: "Steel & Metal Business",
  services: ["Content creation", "Page setup", "Basic social media management", "Copywriting", "Sponsored ads", "Analysis"],
  logo: "/brands/9.jpg",
  heroImage: "/partners/brothers-steel-cover.jpg",
  overview: "Digital content presenting steel products and services.",
  work: ["Introduced basic content to establish initial online presence and showcase services."],
  delivered: ["Page setup and basic social media management", "Content presenting steel products and services", "Copywriting and sponsored ads"]
};

function AnimatedArrowCircle() {
  return (
    <div className="relative w-16 h-16 flex-shrink-0 mt-2">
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
          xmlns="http://www.w3.org/2000/svg"
          className="text-yellow-600"
          initial={{ opacity: 0.5, scale: 0.8, x: -2, y: 2 }}
          animate={{ 
            opacity: [0.5, 1, 0.5],
            scale: [0.8, 1.1, 0.8],
            x: [-2, 2, -2],
            y: [2, -2, 2]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M6 18L18 6M18 6H10M18 6V14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </motion.svg>
      </div>
    </div>
  );
}

function HeroSection({ partner, containerRef }: { partner: any, containerRef: any }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const { scrollYProgress } = useScroll({ target: mounted ? containerRef : undefined, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  return (
    <section className="relative w-full overflow-hidden">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative mx-auto w-[94%] md:w-full aspect-[4/3] md:aspect-none md:h-[90vh] rounded-[2.5rem] md:rounded-none overflow-hidden bg-gray-100">
        <motion.div style={{ y: mounted ? y : 0 }} className="relative w-full h-full">
          <Image src={partner.heroImage} alt={partner.name} fill priority className="object-contain md:object-cover" />
        </motion.div>
        {/* تم تغيير التدرج ليناسب الخلفية البيضاء */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="absolute top-8 left-8 z-20">
          <Link href="/" className="flex items-center gap-2 bg-white/80 backdrop-blur-xl border border-black/5 px-6 py-2 rounded-full text-[10px] font-black text-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">← Close</Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default function PartnerPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNavHidden, setIsNavHidden] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsNavHidden(latest > previous && latest > 150);
  });

  return (
    <div className="bg-white text-black min-h-screen flex flex-col selection:bg-yellow-400 selection:text-black overflow-x-hidden">
      <motion.div variants={{ visible: { y: 0, opacity: 1 }, hidden: { y: "-100%", opacity: 0 } }} animate={isNavHidden ? "hidden" : "visible"} className="fixed top-0 left-0 right-0 z-[100]"><Navbar /></motion.div>
      
      <main className="flex-grow pt-20 md:pt-0 relative" ref={containerRef}>
        <HeroSection partner={PARTNER} containerRef={containerRef} />
        
        <section className="relative z-10 px-8 -mt-20 md:-mt-40">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-8 items-start">
              <motion.div initial={{ rotate: -3, scale: 1, opacity: 1 }} className="p-4 bg-white rounded-2xl shadow-2xl border border-black/5">
                <Image src={PARTNER.logo} alt="logo" width={180} height={90} className="h-12 md:h-20 w-auto object-contain" />
              </motion.div>
              <div className="space-y-4">
                <h1 className="text-5xl md:text-[11rem] font-black uppercase tracking-tighter text-black leading-[0.8]">{PARTNER.name}</h1>
                <span className="bg-yellow-500 text-black px-6 py-1.5 rounded-full font-black uppercase text-[10px] tracking-widest">{PARTNER.industry}</span>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-8 py-32 grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-8 space-y-32">
            
            <section className="space-y-8">
              <h2 className="text-sm font-black uppercase tracking-[0.4em] text-black/40">Project focus</h2>
              <p className="text-black text-3xl md:text-6xl font-black leading-tight uppercase">
                {PARTNER.overview}
              </p>
            </section>

            <section className="space-y-12">
              <h2 className="text-sm font-black uppercase tracking-[0.4em] text-black/40">Strategic Execution</h2>
              <div className="grid gap-6">
                {PARTNER.work.map((item, i) => (
                  <motion.div 
                    key={i} 
                    className="p-10 rounded-[3rem] bg-gray-50 border border-black/5 flex flex-col md:flex-row items-start md:items-center gap-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: i * 0.2 }}
                  >
                    <AnimatedArrowCircle />
                    <p className="text-black text-2xl md:text-4xl font-black leading-tight uppercase flex-grow">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>

            <section className="space-y-12">
              <h2 className="text-sm font-black uppercase tracking-[0.4em] text-yellow-600">Services Done</h2>
              <div className="flex flex-wrap gap-4">
                {PARTNER.services.map((service, i) => (
                  <span key={i} className="px-8 py-4 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-700 font-black uppercase text-sm tracking-widest">
                    {service}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-16">
            <div className="bg-yellow-500 p-12 rounded-[4rem] text-black shadow-2xl">
              <h2 className="text-3xl font-black uppercase mb-10 tracking-tighter">What we delivered</h2>
              <ul className="space-y-8">
                {PARTNER.delivered.map((r, i) => (
                  <li key={i} className="flex flex-col gap-2 border-b border-black/10 pb-6">
                    <span className="text-xl font-black leading-tight uppercase">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}