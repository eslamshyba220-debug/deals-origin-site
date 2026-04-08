"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const partners = Array.from({ length: 13 }).map((_, i) => ({
  id: i + 1,
  logo: `/brands/${i + 1}.jpg?v=2`, 
}));

export default function Partners() {
  return (
    <section
      id="partners"
      className="py-20 md:py-28 border-t border-white/5 bg-black overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-6 text-center mb-16">
        <p className="text-yellow-400 tracking-[0.28em] uppercase text-sm font-medium">
          Partners
        </p>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white">
          Brands that trusted us
        </h2>
      </div>

      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-6 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 35,
            ease: "linear",
          }}
        >
          {[...partners, ...partners].map((partner, i) => (
            <div
              key={i}
              className="
                group min-w-[180px] md:min-w-[260px]
                rounded-xl bg-white
                /* تقليل البادينج هنا من p-6 لـ p-3 للسماح للصورة بالتمدد */
                p-3 md:p-4 flex items-center justify-center
                transition-all duration-300
                hover:scale-105
                hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]
              "
            >
              {/* تكبير حاوية الصورة (زيادة الـ h والـ w) */}
              <div className="relative h-20 w-36 md:h-28 md:w-52">
                <Image
                  src={partner.logo}
                  alt="Partner Logo"
                  fill
                  unoptimized
                  className="
                    /* استخدام object-contain يضمن عدم قص أطراف اللوجو مهما كبر */
                    object-contain
                    transition-all
                    duration-300
                  "
                />
              </div>
            </div>
          ))}
        </motion.div>

        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-10" />
      </div>
    </section>
  );
}