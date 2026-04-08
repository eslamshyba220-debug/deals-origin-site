"use client";

import { motion } from "framer-motion";
import { SITE } from "@/config/site";

export default function Navbar() {

  const whatsappLink = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    SITE.whatsappMessage
  )}`;

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        
        {/* الكلمة بخط مستقيم وعريض (بدون Italic) */}
        <div className="flex items-center gap-1 select-none">
          <span className="text-white font-black tracking-tighter text-xl uppercase">
            DEALS
          </span>
          <span className="text-yellow-400 font-black tracking-tighter text-xl uppercase">
            ORIGIN
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${SITE.email}`}
            className="px-4 py-2 rounded-full border border-white/15 text-white/90 hover:bg-white/5 transition text-xs md:text-sm font-medium"
          >
            Email
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-yellow-400 text-black font-bold hover:opacity-90 transition text-xs md:text-sm"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </motion.header>
  );
}