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
      className="py-20 md:py-28 border-t border-white/10 relative overflow-hidden isolate bg-black"
    >
      {/* Background decoration - Desktop only */}
      <div
        className="
          hidden md:block
          absolute inset-0
          bg-[url('/octobac.png')]
          bg-no-repeat
          bg-left
          bg-contain
          opacity-10
          pointer-events-none
          z-0
        "
      />

      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-center relative z-10">
        {/* Left Side: Text and Stats */}
        <div>
          <FadeUp>
            <p className="text-yellow-400 tracking-[0.28em] uppercase text-sm font-medium">
              About Us
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white leading-tight">
              We help brands grow fast.
            </h2>
            <p className="mt-4 text-white/70 leading-relaxed max-w-lg">
              Deals Origin is a digital marketing & creative agency. We craft
              strategies, campaigns, and content that turn attention into
              measurable revenue.
            </p>
          </FadeUp>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {stats.map((x, i) => (
              <FadeUp key={x.t} delay={0.08 * i}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-white/20 hover:bg-white/10">
                  <div className="text-2xl md:text-3xl font-extrabold text-yellow-300 tabular-nums">
                    <Counter value={x.value} suffix={x.suffix} />
                  </div>
                  <div className="mt-1 text-xs text-white/60 uppercase tracking-widest">{x.t}</div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Right Side: Updated Image */}
        <FadeUp delay={0.1}>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 hover:border-yellow-400/20 transition-colors shadow-2xl shadow-yellow-950/10">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/about-v2.jpg" // ✅ تم تحديث مسار الصورة هنا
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