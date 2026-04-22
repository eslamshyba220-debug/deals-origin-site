'use client';
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';

// سحب الصور من فولدر public/showcase
const dealsCards = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  src: `/showcase/${i + 1}.jpg`
}));

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!cardsRef.current) return;
    const cards = gsap.utils.toArray(cardsRef.current.children);
    const isMobile = window.innerWidth < 768;

    // أنميشن النصوص
    gsap.fromTo(contentRef.current, 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.3 }
    );

    const tl = gsap.timeline({ repeat: -1 });

    // وضع البداية (من فوق)
    gsap.set(cards, { y: -1000, opacity: 0, scale: 1 });

    tl.to(cards, { 
        y: 0, 
        opacity: 1, 
        stagger: 0.1, 
        duration: 1.5, 
        ease: "power4.out" 
      })
      // مرحلة الفرد (Fan effect)
      .to(cards, { 
        x: (i) => (i - 3.5) * (isMobile ? 45 : 190), 
        y: (i) => Math.abs(i - 3.5) * (isMobile ? 8 : 15),
        scale: 1, 
        duration: 1.3, 
        ease: "power2.out"
      }) 
      // مرحلة السطر الواحد (Alignment)
      .to(cards, { 
        x: (i) => (i - 3.5) * (isMobile ? 55 : 220), 
        y: 0, 
        scale: isMobile ? 0.65 : 0.8, 
        duration: 1.2, 
        delay: 0.8,
        ease: "expo.out"
      }) 
      // مرحلة الانضمام لمشاهدة الكروت بتركيز
      .to(cards, { 
        x: 0, 
        scale: isMobile ? 0.85 : 1.05, 
        duration: 1.2, 
        delay: 3, 
        ease: "power4.inOut"
      }) 
      // الخروج لأسفل
      .to(cards, { 
        y: 1000, 
        opacity: 0, 
        stagger: 0.08, 
        duration: 1, 
        ease: "power2.in" 
      }) 
      .to({}, { duration: 1 });

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      // الخلفية بيضاء صريحة
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-white pt-20 md:pt-24 pb-10"
    >
      {/* النصوص - تم قلبها للأسود والأصفر الغامق */}
      <div ref={contentRef} className="z-20 text-center mb-4 md:mb-12 px-4 w-full">
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-3 md:mb-6 leading-none">
          <span className="text-black">DEALS </span>
          <span className="text-yellow-500">ORIGIN</span>
        </h1>
        
        <div className="flex flex-col items-center">
          <p className="text-black/80 text-xs md:text-lg font-bold tracking-tight max-w-[85%] md:max-w-2xl leading-relaxed">
            "A result-driven digital marketing agency based in Alexandria, Egypt, working all over the world."
          </p>
          <div className="h-[2px] w-12 md:w-20 bg-yellow-500 my-4 md:my-6" />
          <p className="text-black/40 text-[8px] md:text-sm tracking-[0.2em] md:tracking-[0.4em] font-black uppercase leading-relaxed max-w-[90%] md:max-w-4xl">
            Specializing in: Social Media Campaigns • Performance Marketing • Branding <br className="hidden md:block" />
            Printouts • Media Coverage • Growth Strategies & more
          </p>
        </div>
      </div>

      {/* منطقة الكروت (الصور) */}
      <div className="relative w-full flex justify-center items-center z-10 scale-[0.85] md:scale-100 mt-4">
        <div ref={cardsRef} className="relative w-[160px] h-[280px] md:w-[260px] md:h-[460px]">
          {dealsCards.map((card, i) => (
            <div 
              key={card.id} 
              /* التعديلات هنا للثيم الأبيض:
                 1. shadow: ظل ناعم وجميل بدلاً من الظلال السوداء العنيفة.
                 2. border: حدود رقيقة جداً لتعريف حواف الصورة.
              */
              className="absolute inset-0 rounded-2xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-black/[0.03] overflow-hidden transform-gpu" 
              style={{ zIndex: 100 - i }}
            >
              <Image 
                src={card.src}
                alt={`Showcase ${card.id}`}
                fill
                priority={i < 4}
                className="object-cover transition-transform duration-700 hover:scale-110"
                sizes="(max-width: 768px) 160px, 260px"
              />
              {/* Overlay خفيف جداً يعطي ملمس احترافي للصور */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      {/* تأثيرات الإضاءة للثيم الأبيض */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,_#00000003_0%,_transparent_70%)]" />
      {/* Glow أصفر خفيف جداً في الأسفل لربط الهوية */}
      <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-yellow-500/[0.03] to-transparent pointer-events-none" />
    </section>
  );
}