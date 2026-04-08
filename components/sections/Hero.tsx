'use client';
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';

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

    // أنميشن النصوص الابتدائي
    gsap.fromTo(contentRef.current, 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.3 }
    );

    const tl = gsap.timeline({ repeat: -1 });

    // وضع البداية (الكروت مختفية بالأعلى)
    gsap.set(cards, { y: -1000, opacity: 0, scale: 1 });

    tl.to(cards, { 
        y: 0, 
        opacity: 1, 
        stagger: 0.1, 
        duration: 1.5, 
        ease: "power4.out" 
      })
      // 1. مرحلة الفرد: الكروت تبتعد عن بعضها بدون أي ميل
      .to(cards, { 
        x: (i) => (i - 3.5) * (isMobile ? 55 : 200), 
        y: (i) => Math.abs(i - 3.5) * (isMobile ? 10 : 20),
        scale: 1, 
        rotation: 0, 
        duration: 1.3, 
        ease: "power2.out"
      }) 
      // 2. مرحلة السطر الواحد مع التصغير
      .to(cards, { 
        x: (i) => (i - 3.5) * (isMobile ? 65 : 240), 
        y: 0, 
        scale: isMobile ? 0.7 : 0.85, 
        rotation: 0,
        duration: 1.2, 
        delay: 0.5,
        ease: "expo.out"
      }) 
      // 3. مرحلة الانضمام
      .to(cards, { 
        x: 0, 
        scale: isMobile ? 0.9 : 1.1, 
        duration: 1.2, 
        delay: 2.5, 
        ease: "power4.inOut"
      }) 
      // 4. الاختفاء النهائي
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
      // تم تغيير pt-10 إلى pt-4 في الموبايل لرفع المحتوى للأعلى
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black pt-4 md:pt-10 pb-10"
    >
      {/* النصوص التعريفية */}
      {/* تم تغيير mb-8 إلى mb-4 في الموبايل لتقليل المسافة تحت العنوان */}
      <div ref={contentRef} className="z-20 text-center mb-4 md:mb-12 px-4 w-full">
        <h1 className="text-4xl md:text-8xl font-black tracking-tighter uppercase mb-3 md:mb-6">
          <span className="text-white">DEALS </span>
          <span className="text-yellow-400">ORIGIN</span>
        </h1>
        
        <div className="flex flex-col items-center">
          <p className="text-white/80 text-[10px] md:text-base font-medium not-italic tracking-wide max-w-[85%] md:max-w-none">
            "A result-driven digital marketing agency based in Alexandria, Egypt, working all over the world."
          </p>
          
          <div className="h-[1px] w-8 md:w-12 bg-yellow-400/50 my-2 md:my-4" />

          <p className="text-white/40 text-[7px] md:text-xs tracking-[0.15em] md:tracking-[0.3em] uppercase leading-relaxed md:leading-loose max-w-[90%] md:max-w-3xl">
            Specializing in: Social Media Campaigns • Performance Marketing • Branding <br className="hidden md:block" />
            Printouts • Media Coverage • Growth Strategies & more
          </p>
        </div>
      </div>

      {/* منطقة الكروت */}
      <div className="relative w-full flex justify-center items-center z-10 scale-[0.85] md:scale-100">
        <div ref={cardsRef} className="relative w-32 h-44 md:w-64 md:h-80">
          {dealsCards.map((card, i) => (
            <div 
              key={card.id} 
              className="absolute inset-0 rounded-lg md:rounded-xl bg-zinc-900 shadow-[0_30px_60px_-15px_rgba(0,0,0,1)] border border-white/10 overflow-hidden" 
              style={{ zIndex: 100 - i }}
            >
              <Image 
                src={card.src}
                alt={`Showcase ${card.id}`}
                fill
                className="object-cover"
                priority={i < 3}
              />
            </div>
          ))}
        </div>
      </div>

      {/* الإضاءات الخلفية */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,_#ffffff03_0%,_transparent_70%)]" />
      <div className="absolute bottom-0 w-full h-1/4 bg-gradient-to-t from-yellow-400/5 to-transparent pointer-events-none" />
    </section>
  );
}