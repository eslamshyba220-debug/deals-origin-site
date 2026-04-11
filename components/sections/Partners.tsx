"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay"; // ضيف ده كمان عشان تتأكد إن الأوتو بلاي شغال ستايله صح

const partnersData = [
  { id: 1, slug: "dofdaa-pharmacy", logo: "/brands/1.jpg" },
  { id: 2, slug: "royal-pets", logo: "/brands/2.jpg" },
  { id: 3, slug: "ghareeb-lighting", logo: "/brands/3.jpg" },
  { id: 4, slug: "healegend-medical", logo: "/brands/4.jpg" },
  { id: 5, slug: "forsha-academy", logo: "/brands/5.jpg" },
  { id: 6, slug: "dr-gamal-alsawah", logo: "/brands/6.jpg" },
  { id: 7, slug: "dabka-aljabal", logo: "/brands/7.jpg" },
  { id: 8, slug: "dr-asmaa-gomaa", logo: "/brands/8.jpg" },
  { id: 9, slug: "brothers-steel", logo: "/brands/9.jpg" },
  { id: 12, slug: "toothtown-dental", logo: "/brands/12.jpg" },
  { id: 13, slug: "healthy-cookware", logo: "/brands/13.jpg" },
];

export default function Partners() {
  return (
    <section id="partners" className="py-20 md:py-28 border-t border-white/5 bg-black overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 text-center mb-16">
        <p className="text-yellow-400 tracking-[0.28em] uppercase text-sm font-medium">Case Studies</p>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white">Brands That Scaled With Us</h2>
      </div>

      <div className="relative w-full px-4 md:px-0">
        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={24}
          slidesPerView={"auto"}
          loop={true}
          freeMode={true}
          speed={5000} // سرعة الحركة التلقائية
          autoplay={{
            delay: 0,
            disableOnInteraction: false, // يكمل حركة بعد ما المستخدم يسيب الماوس
          }}
          grabCursor={true} // يغير شكل الماوس ليد عشان العميل يعرف إنه يقدر يسحب
          className="partners-swiper"
        >
          {partnersData.map((partner) => (
            <SwiperSlide key={partner.id} className="!w-max">
              <Link 
                href={`/partners/${partner.slug}`}
                className="group block min-w-[200px] md:min-w-[280px] rounded-xl bg-white p-4 md:p-6 flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]"
              >
                <div className="relative h-20 w-36 md:h-24 md:w-48">
                  <Image 
                    src={partner.logo} 
                    alt="Partner" 
                    fill 
                    unoptimized 
                    className="object-contain" 
                  />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Gradients للتمويه عند الأطراف */}
        <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
      </div>

      {/* تنسيق بسيط عشان الـ Linear Autoplay يكون ناعم جداً */}
      <style jsx global>{`
        .partners-swiper .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>
    </section>
  );
}