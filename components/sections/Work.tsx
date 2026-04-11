"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { 
  Rocket, Target, Award, Users, TrendingUp, Zap, Gem, Briefcase, 
  Lightbulb, ShieldCheck, Globe, BarChart3, Crown, Flame, Eye, Sparkles 
} from "lucide-react";

// استيراد Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

// استيراد ستايلات Swiper
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay";

const successProjects = [
  { id: 1, img: "/work/1.jpg", title: "Boundless Ambition", desc: "We craft success stories that inspire.", icon: <Rocket size={20} /> },
  { id: 2, img: "/work/2.jpg", title: "Strategic Vision", desc: "Transforming challenges into opportunities.", icon: <Target size={20} /> },
  { id: 3, img: "/work/3.jpg", title: "Elite Quality", desc: "Highest standards for market dominance.", icon: <Award size={20} /> },
  { id: 4, img: "/work/4.jpg", title: "Growing Together", desc: "Your success is our ultimate metric.", icon: <Users size={20} /> },
  { id: 5, img: "/work/5.jpg", title: "Digital Velocity", desc: "Technical edge for the digital future.", icon: <TrendingUp size={20} /> },
  { id: 6, img: "/work/6.jpg", title: "Infinite Innovation", desc: "Creative solutions to keep you ahead.", icon: <Zap size={20} /> },
  { id: 7, img: "/work/7.jpg", title: "Legacy Partnership", desc: "An extension of your core team.", icon: <Briefcase size={20} /> },
  { id: 8, img: "/work/8.jpg", title: "Mastery in Detail", desc: "Small details make the big difference.", icon: <Gem size={20} /> },
  { id: 9, img: "/work/9.jpg", title: "Market Disruptor", desc: "Illuminating ideas that shift markets.", icon: <Lightbulb size={20} /> },
  { id: 10, img: "/work/10.jpg", title: "Unshakable Trust", desc: "Solid foundations for sustainable scaling.", icon: <ShieldCheck size={20} /> },
  { id: 11, img: "/work/11.jpg", title: "Global Expansion", desc: "Expanding brand presence across borders.", icon: <Globe size={20} /> },
  { id: 12, img: "/work/12.jpg", title: "ROI Precision", desc: "Data-driven strategies for growth.", icon: <BarChart3 size={20} /> },
  { id: 13, img: "/work/13.jpg", title: "Premium Identity", desc: "Crowning your brand with unique value.", icon: <Crown size={20} /> },
  { id: 14, img: "/work/14.jpg", title: "Viral Impact", desc: "Igniting conversations through content.", icon: <Flame size={20} /> },
  { id: 15, img: "/work/15.jpg", title: "Visual Clarity", desc: "Crystal clear focus on your business goals.", icon: <Eye size={20} /> },
  { id: 16, img: "/work/16.jpg", title: "Magic Touch", desc: "Adding that special sparkle to your brand.", icon: <Sparkles size={20} /> },
];

export default function Work() {
  return (
    <section id="work" className="relative py-24 md:py-32 bg-black overflow-hidden border-t border-white/5 isolate">
      
      <div className="relative z-10">
        <div className="mx-auto max-w-6xl px-6 mb-16 text-center md:text-left">
           <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 text-yellow-400 mb-2 justify-center md:justify-start">
              <div className="h-[1px] w-8 bg-yellow-400" />
              <p className="tracking-[0.3em] uppercase text-[10px] font-black">Success Partners</p>
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
              More Than <span className="text-yellow-400">Services,</span> <br className="hidden md:block" /> A Growth <span className="text-yellow-400">Partner.</span>
            </h2>
          </motion.div>
        </div>

        {/* 🚀 Interactive Slider */}
        <div className="relative w-[115%] -left-[7.5%] -rotate-1 py-8 bg-yellow-400/5 border-y border-white/5 shadow-[0_0_100px_rgba(250,204,21,0.02)]">
          <div className="cursor-grab active:cursor-grabbing">
            <Swiper
              slidesPerView={2.2}
              spaceBetween={12}
              freeMode={true}
              loop={true}
              speed={7000}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              breakpoints={{
                640: { slidesPerView: 3.2, spaceBetween: 20 },
                1024: { slidesPerView: 5.2, spaceBetween: 30 },
              }}
              modules={[Autoplay, FreeMode]}
              className="!overflow-visible"
            >
              {successProjects.map((p) => (
                <SwiperSlide key={p.id} className="!h-auto">
                  <div className="relative group aspect-[3/4] md:aspect-[4/5] rounded-[1.2rem] md:rounded-[3rem] overflow-hidden border border-white/10 transition-all duration-500 hover:border-yellow-400/50">
                    
                    <div className="absolute inset-0">
                      <Image 
                        src={p.img} 
                        alt={p.title} 
                        fill 
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                        priority={p.id <= 3} // تم إضافة الخاصية هنا لحل مشكلة LCP
                        className="object-cover opacity-60 group-hover:opacity-90 transition-all duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    </div>

                    <div className="absolute inset-0 p-4 md:p-8 flex flex-col justify-end z-20 text-left">
                      <div className="text-yellow-400 mb-2 md:mb-3 transform -translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                        {p.icon}
                      </div>
                      <h3 className="text-white text-[11px] md:text-2xl font-black mb-1 md:mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500 uppercase tracking-tighter">
                        {p.title}
                      </h3>
                      <p className="hidden md:block text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {p.desc}
                      </p>
                    </div>

                    <div className="absolute top-3 right-3 md:top-6 md:right-6 z-10 w-6 h-6 md:w-10 md:h-10 border border-white/20 rounded-full flex items-center justify-center text-white/20 group-hover:border-yellow-400 group-hover:text-yellow-400 transition-all font-black text-[8px] md:text-xs">
                        {p.id}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-black via-black/50 to-transparent z-30 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-black via-black/50 to-transparent z-30 pointer-events-none" />
        </div>

        <div className="mt-16 text-center px-6">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <p className="text-white/40 text-[10px] md:text-sm mb-6 font-medium italic uppercase tracking-widest">"16+ Years of Cumulative Creative Excellence"</p>
            <Link 
              href="#contact" 
              className="inline-flex items-center px-8 md:px-12 py-4 md:py-5 bg-yellow-400 rounded-full text-black text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white hover:scale-105 transition-all shadow-[0_20px_40px_-10px_rgba(250,204,21,0.3)]"
            >
              Start Your Journey Now
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}