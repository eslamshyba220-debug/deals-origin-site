"use client";

import React from "react";
import Image from "next/image";
import { motion, useInView, animate } from "framer-motion";

/* ============ FadeUp Animation ============ */
function FadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

/* ============ Counter Animation ============ */
function Counter({
  value,
  suffix = "",
  duration = 1.3,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;

    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate(v) {
        setDisplay(Math.round(v));
      },
    });

    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* ============ About Section ============ */
export default function About() {
  const stats = [
    { value: 120, suffix: "+", t: "Projects" },
    { value: 15, suffix: "+", t: "Industries" },
    { value: 5, suffix: "x", t: "Growth" },
  ];

  return (
    <section
      id="about"
      /* التعديلات: 
         1. bg-white: خلفية بيضاء.
         2. border-black/5: حواف رمادية خفيفة جداً.
      */
      className="py-20 md:py-28 border-t border-black/5 relative overflow-hidden isolate bg-white"
    >
      {/* Background decoration - قللت الشفافية عشان تليق مع الأبيض */}
      <div
        className="
          hidden md:block
          absolute inset-0
          bg-[url('/octobac.png')]
          bg-no-repeat
          bg-left
          bg-contain
          opacity-[0.04]
          pointer-events-none
          z-0
          grayscale
        "
      />

      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-center relative z-10">
        {/* Left Side: Text and Stats */}
        <div>
          <FadeUp>
            {/* الأصفر هنا أغمق سنة (yellow-600) عشان يبان بشياكة على الأبيض */}
            <p className="text-yellow-600 tracking-[0.28em] uppercase text-sm font-black">
              About Us
            </p>
            {/* نصوص سوداء صريحة */}
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-black leading-tight">
              We help brands grow fast.
            </h2>
            <p className="mt-4 text-black/70 leading-relaxed max-w-lg font-medium">
              We are a full-service digital marketing agency focused on performance marketing, social media management, and content creation for growing brands. We combine data-driven strategies, paid advertising, and creative production to help businesses increase visibility, generate qualified leads, and maximize ROI. From strategy to execution, we build marketing systems that convert attention into consistent revenue and long-term brand growth.
            </p>
          </FadeUp>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {stats.map((x, i) => (
              <FadeUp key={x.t} delay={0.08 * i}>
                {/* تعديل الكروت: 
                    - bg-gray-50: لون رمادي فاتح جداً.
                    - border-black/10: حواف واضحة (الطلب بتاعك).
                */}
                <div className="rounded-2xl border border-black/10 bg-gray-50 p-4 transition-all hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-500/5">
                  <div className="text-2xl md:text-3xl font-black text-yellow-600 tabular-nums">
                    <Counter value={x.value} suffix={x.suffix} />
                  </div>
                  <div className="mt-1 text-[10px] text-black/40 font-bold uppercase tracking-widest">{x.t}</div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Right Side: Image Container */}
        <FadeUp delay={0.1}>
          {/* البرواز الخارجي للصورة بقى أوضح بالأبيض والأسود الخفيف */}
          <div className="rounded-3xl border border-black/5 bg-gray-50 p-4 shadow-xl shadow-black/5 transition-all hover:border-yellow-500/30">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-black/5">
              <Image
                src="/about-v2.jpg"
                alt="Deals Origin Team"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                priority
                sizes="(max-w-768px) 100vw, 50vw"
              />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}