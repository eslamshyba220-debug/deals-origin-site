"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { 
  Rocket, Target, Award, Users, TrendingUp, Zap, Gem, Briefcase, 
  Lightbulb, ShieldCheck, Globe, BarChart3, Crown, Flame, Eye, Sparkles,
  Video, PlayCircle
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay";

// بيانات الصف الأول (الصور)
const successProjects = [
  { id: 1, img: "/work/1.jpg", title: "Boundless Ambition", desc: "We craft success stories.", icon: <Rocket size={20} /> },
  { id: 2, img: "/work/2.jpg", title: "Strategic Vision", desc: "Transforming challenges.", icon: <Target size={20} /> },
  { id: 3, img: "/work/3.jpg", title: "Elite Quality", desc: "Highest standards.", icon: <Award size={20} /> },
  { id: 4, img: "/work/4.jpg", title: "Growing Together", desc: "Your success is our metric.", icon: <Users size={20} /> },
  { id: 5, img: "/work/5.jpg", title: "Digital Velocity", desc: "Technical edge.", icon: <TrendingUp size={20} /> },
  { id: 6, img: "/work/6.jpg", title: "Infinite Innovation", desc: "Creative solutions.", icon: <Zap size={20} /> },
  { id: 7, img: "/work/7.jpg", title: "Legacy Partnership", desc: "Extension of your team.", icon: <Briefcase size={20} /> },
  { id: 8, img: "/work/8.jpg", title: "Mastery in Detail", desc: "Small details matter.", icon: <Gem size={20} /> },
];

// بيانات الصف الثاني (فيديوهات فيسبوك ريلز)
const facebookReels = [
  { id: 1, url: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F25756029324096359%2F&show_text=false&width=267&t=0" },
  { id: 2, url: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3908683929262330%2F&show_text=false&width=267&t=0" },
  { id: 3, url: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1748698496101244%2F&show_text=false&width=267&t=0" },
  { id: 4, url: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1611635880140769%2F&show_text=false&width=267&t=0" },
  { id: 5, url: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1521274316013987%2F&show_text=false&width=267&t=0" },
  { id: 6, url: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1259853085764298%2F&show_text=false&width=267&t=0" },
  { id: 7, url: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1578314593251909%2F&show_text=false&width=267&t=0" },
  { id: 8, url: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F754345431082379%2F&show_text=false&width=267&t=0" },
];

export default function Work() {
  return (
    <section id="work" className="relative py-24 md:py-32 bg-black overflow-hidden border-t border-white/5 isolate">
      <div className="relative z-10">
        <div className="mx-auto max-w-6xl px-6 mb-16 text-center md:text-left">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 text-yellow-400 mb-2 justify-center md:justify-start">
              <div className="h-[1px] w-8 bg-yellow-400" />
              <p className="tracking-[0.3em] uppercase text-[10px] font-black">Portfolio & Production</p>
            </div>
            <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
              More Than <span className="text-yellow-400">Services,</span> <br className="hidden md:block" /> A Growth <span className="text-yellow-400">Partner.</span>
            </h2>
          </motion.div>
        </div>

        {/* 🚀 الصف الأول: Success Partners (حركة عادية) */}
        <div className="relative w-[115%] -left-[7.5%] -rotate-1 py-4 bg-yellow-400/5 border-y border-white/5 mb-10">
          <Swiper
            slidesPerView={2.2}
            spaceBetween={12}
            freeMode={true}
            loop={true}
            speed={7000}
            autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
            breakpoints={{ 640: { slidesPerView: 3.2, spaceBetween: 20 }, 1024: { slidesPerView: 5.2, spaceBetween: 30 } }}
            modules={[Autoplay, FreeMode]}
            className="!overflow-visible"
          >
            {successProjects.map((p) => (
              <SwiperSlide key={p.id}>
                <div className="relative group aspect-[3/4] md:aspect-[4/5] rounded-[1.2rem] md:rounded-[3rem] overflow-hidden border border-white/10 hover:border-yellow-400/50 transition-all">
                  <Image src={p.img} alt={p.title} fill className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute inset-0 p-4 md:p-8 flex flex-col justify-end">
                    <h3 className="text-white text-[10px] md:text-xl font-black uppercase tracking-tighter">{p.title}</h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* 🎬 الصف الثاني: Media Production (حركة عكسية) */}
        <div className="relative w-[115%] -left-[7.5%] rotate-1 py-4 bg-white/5 border-y border-white/5">
          <Swiper
            slidesPerView={2.5}
            spaceBetween={12}
            freeMode={true}
            loop={true}
            speed={8000}
            autoplay={{ delay: 0, disableOnInteraction: false, reverseDirection: true, pauseOnMouseEnter: true }}
            breakpoints={{ 640: { slidesPerView: 4.2, spaceBetween: 20 }, 1024: { slidesPerView: 6.2, spaceBetween: 25 } }}
            modules={[Autoplay, FreeMode]}
            className="!overflow-visible"
          >
            {facebookReels.map((reel) => (
              <SwiperSlide key={reel.id}>
                <div className="relative group aspect-[9/16] rounded-xl md:rounded-[2rem] overflow-hidden border border-white/5 bg-zinc-900 transition-all hover:border-yellow-400 hover:scale-[1.02]">
                  <iframe 
                    src={reel.url} 
                    className="absolute inset-0 w-full h-full pointer-events-none group-hover:pointer-events-auto"
                    style={{ border: "none", overflow: "hidden" }} 
                    scrolling="no" 
                    frameBorder="0" 
                    allowFullScreen={true} 
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  ></iframe>
                  {/* Overlay لمنع التفاعل العشوائي وتحسين المظهر */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 pointer-events-none" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* زر الدعوة لاتخاذ إجراء */}
        <div className="mt-20 text-center px-6">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <p className="text-white/40 text-[10px] md:text-sm mb-6 font-medium italic uppercase tracking-widest">"16+ Years of Cumulative Creative Excellence"</p>
            <Link 
              href="#contact" 
              className="inline-flex items-center px-8 md:px-12 py-4 md:py-5 bg-yellow-400 rounded-full text-black text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white transition-all shadow-[0_20px_40px_-10px_rgba(250,204,21,0.3)]"
            >
              Start Your Journey Now
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}