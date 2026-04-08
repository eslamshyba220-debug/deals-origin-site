'use client';
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// مصفوفة الكروت (8 كروت بيضاء صافية تماماً)
const dealsCards = Array.from({ length: 8 }).map((_, i) => ({ id: i + 1 }));

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!cardsRef.current) return;
    const cards = gsap.utils.toArray(cardsRef.current.children);
    const isMobile = window.innerWidth < 768;

    const tl = gsap.timeline({ repeat: -1 });

    // 1. إعداد حالة البداية: من فوق خالص (أبعد من الأول لضمان عدم الظهور المفاجئ)
    gsap.set(cards, { 
      y: -1200, 
      x: 0, 
      rotation: 0, 
      scale: 0.8, 
      opacity: 0 
    });

    // --- تسلسل الحركة ---
    tl.to(cards, { 
        y: 0, 
        opacity: 1, 
        stagger: 0.1, 
        duration: 1.8, // بطأت النزول شوية عشان يبقى سموذي أكتر
        ease: "power4.out" 
      }) 
      .to(cards, { 
        x: (i) => (i - 3.5) * (isMobile ? 45 : 110), 
        y: (i) => Math.abs(i - 3.5) * (isMobile ? 12 : 30), 
        rotation: (i) => (i - 3.5) * (isMobile ? 8 : 15), 
        duration: 1.4, 
        delay: 0.4,
        ease: "power2.out"
      }) 
      .to(cards, { 
        x: (i) => (i - 3.5) * (isMobile ? 60 : 160), 
        y: 0, 
        rotation: 0, 
        duration: 1.2, 
        delay: 0.6,
        ease: "expo.out"
      }) 
      .to(cards, { 
        x: 0, 
        scale: 1.05, 
        duration: 1, 
        delay: 1,
        ease: "power4.inOut"
      }) 
      .to(cards, { 
        y: 1200, // خروج للأسفل
        opacity: 0, 
        stagger: 0.08, 
        duration: 1.2, 
        ease: "power2.in" 
      }) 
      .to({}, { duration: 1.5 });

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      // الـ classes دي بتضمن إن مفيش أي خلفية أو لوجو يهرب من الـ layout
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black !bg-none"
    >
      
      {/* تأثير الإضاءة فقط */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,_#ffffff05_0%,_transparent_70%)]" />

      {/* منطقة الكروت - لا يوجد أي سطر نصوص هنا نهائياً */}
      <div className="relative w-full flex justify-center items-center z-10">
        <div ref={cardsRef} className="relative w-40 h-56 md:w-64 md:h-80">
          {dealsCards.map((_, i) => (
            <div 
              key={i} 
              className="absolute inset-0 rounded-[2.5rem] bg-white shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] border border-white/10" 
              style={{ zIndex: 100 - i }}
            />
          ))}
        </div>
      </div>

      {/* Glow سفلي خفيف */}
      <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-white/[0.02] to-transparent pointer-events-none" />
    </section>
  );
}