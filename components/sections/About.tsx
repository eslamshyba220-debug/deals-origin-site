"use client";

import React from "react";
import Image from "next/image";
import { motion, useInView, animate } from "framer-motion";

/* ============ FadeUp ============ */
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

/* ============ Counter ============ */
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
      className="py-20 md:py-28 border-t border-white/10 relative overflow-hidden isolate"
    >
      {/* ✅ Background octobac – Desktop only */}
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
        {/* Text */}
        <div>
          <FadeUp>
            <p className="text-yellow-400 tracking-[0.28em] uppercase text-sm">
              About Us
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold">
              We help brands grow fast.
            </h2>
            <p className="mt-4 text-white/70 leading-relaxed">
              Deals Origin is a digital marketing & creative agency. We craft
              strategies, campaigns, and content that turn attention into
              measurable revenue.
            </p>
          </FadeUp>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {stats.map((x, i) => (
              <FadeUp key={x.t} delay={0.08 * i}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-extrabold text-yellow-300 tabular-nums">
                    <Counter value={x.value} suffix={x.suffix} />
                  </div>
                  <div className="mt-1 text-xs text-white/60">{x.t}</div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Image */}
        <FadeUp delay={0.1}>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/about.jpg"
                alt="Deals Origin Team"
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                "Brand Strategy",
                "Content Production",
                "Paid Ads",
                "Web & Design",
              ].map((t) => (
                <div
                  key={t}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80"
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}