"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay"; 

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
  { id: 14, slug: "stylo-stationary", logo: "/brands/14.jpg" }, 
  { id: 15, slug: "dr-heba-elkomy", logo: "/brands/15.jpg" },
];

export default function Partners() {
  return (
    <section 
      id="partners" 
      // خلفية السكشن الأساسية رمادي فاتح جداً جداً لتمييز الكروت البيضاء
      className="py-20 md:py-28 border-t border-black/[0.03] bg-[#fafafa] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6 text-center mb-16">
        <p className="text-yellow-600 tracking-[0.28em] uppercase text-sm font-black italic">Case Studies</p>
        <h2 className="mt-3 text-3xl md:text-5xl font-black text-black uppercase tracking-tighter">
          Brands That Scaled With Us
        </h2>
      </div>

      <div className="relative w-full px-4 md:px-0">
        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={30}
          slidesPerView={"auto"}
          loop={true}
          freeMode={true}
          speed={5000} 
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          grabCursor={true}
          className="partners-swiper"
        >
          {partnersData.map((partner) => (
            <SwiperSlide key={partner.id} className="!w-max py-6">
              <Link 
                href={`/partners/${partner.slug}`}
                /* التعديلات:
                   1. bg-white: أبيض صافي تماماً للوجو.
                   2. shadow-[0_8px_30px_rgb(0,0,0,0.04)]: ظل خفيف جداً يحدد الكارت.
                   3. hover:shadow-yellow-500/10: توهج أصفر خفيف عند الوقوف عليه.
                */
                className="group block min-w-[220px] md:min-w-[300px] rounded-[2rem] bg-white border border-black/[0.03] p-8 md:p-10 flex items-center justify-center transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-black/[0.06] hover:border-yellow-500/30"
              >
                <div className="relative h-20 w-40 md:h-24 md:w-52 transition-all duration-500">
                  <Image 
                    src={partner.logo} 
                    alt="Partner Logo" 
                    fill 
                    unoptimized 
                    className="object-contain transition-all duration-500" 
                  />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Gradients للتلاشي بالأبيض */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#fafafa] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#fafafa] to-transparent z-10 pointer-events-none" />
      </div>

      <style jsx global>{`
        .partners-swiper .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>
    </section>
  );
}