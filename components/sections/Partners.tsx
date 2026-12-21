"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import { useReducedMotion } from "framer-motion";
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
  // 1. جمال السواح - تم إضافة خاصية تكبير مخصصة
  { id: 6, slug: "dr-gamal-alsawah", logo: "/brands/6.jpg", customScale: "scale-150" },
  { id: 7, slug: "dabka-aljabal", logo: "/brands/7.jpg" },
  // 2. د اسماء جمعة - تم إضافة خاصية تكبير مخصصة
  { id: 8, slug: "dr-asmaa-gomaa", logo: "/brands/8.jpg", customScale: "scale-150" },
  // 3. برازرز استيل - تم إضافة خاصية تكبير مخصصة
  { id: 9, slug: "brothers-steel", logo: "/brands/9.jpg", customScale: "scale-140" },
  { id: 12, slug: "toothtown-dental", logo: "/brands/12.jpg" },
  { id: 13, slug: "healthy-cookware", logo: "/brands/13.jpg" },
  // 4. استيلو ستاتيوناري - تم إضافة خاصية تكبير مخصصة
  { id: 14, slug: "stylo-stationary", logo: "/brands/14.jpg", customScale: "scale-140" }, 
  { id: 15, slug: "dr-heba-elkomy", logo: "/brands/15.jpg" },
  { id: 16, slug: "sun-oncology-center", logo: "/brands/16.jpg", customScale: "scale-150" },
  { id: 17, slug: "elite-clinic", logo: "/brands/17.jpg", customScale: "scale-150" },
  { id: 18, slug: "prima-life-clinic", logo: "/brands/18.jpg", customScale: "scale-150" },
  { id: 19, slug: "al-ahram-home", logo: "/brands/19.jpg", customScale: "scale-150" },
  { id: 20, slug: "dr-amr-rayan", logo: "/brands/20.jpg", customScale: "scale-150" },
  { id: 21, slug: "clinica-slim", logo: "/brands/21.jpg", customScale: "scale-150" },
  { id: 22, slug: "tharaa-agency", logo: "/brands/22.jpg", customScale: "scale-150" },
];

export default function Partners() {
  const reduceMotion = useReducedMotion();
  return (
    <section 
      id="partners" 
      className="py-20 md:py-28 border-t border-black/[0.06] bg-[#fafafa] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6 text-center mb-16">
        <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">Clients &amp; case studies</p>
        <h2 className="mt-3 text-3xl md:text-5xl font-black tracking-tight text-black">
          Businesses we&rsquo;ve worked with
        </h2>
        <p className="mt-4 text-base text-black/60">Select a logo to read the case study.</p>
      </div>

      <div className="relative w-full px-4 md:px-0">
        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={30}
          slidesPerView={"auto"}
          loop={true}
          freeMode={true}
          speed={5000} 
          autoplay={reduceMotion ? false : { delay: 0, disableOnInteraction: false }}
          grabCursor={true}
          className="partners-swiper"
        >
          {partnersData.map((partner) => (
            <SwiperSlide key={partner.id} className="!w-max py-6">
              <Link 
                href={`/partners/${partner.slug}`}
                // الكارت وحجمه الـ Paddings ثابته تماماً زي ما هي
                className="group block min-w-[240px] md:min-w-[320px] rounded-[2.5rem] bg-white border border-black/[0.03] p-6 md:p-8 flex items-center justify-center transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-black/[0.06] hover:border-yellow-500/30"
              >
                {/* الحاوية الخارجية (الـ Div) ثابته برضه في الحجم */}
                <div className="relative h-32 w-48 md:h-40 md:w-64 transition-all duration-500 overflow-hidden">
                  <Image 
                    src={partner.logo} 
                    alt={`${partner.slug.replace(/-/g, " ")} logo — read case study`} 
                    fill 
                    unoptimized 
                    // هنا التعديل: بنطبق الـ customScale لو موجود في الـ Array
                    className={`object-contain transition-all duration-500 ${partner.customScale || ""} group-hover:scale-110`} 
                  />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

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