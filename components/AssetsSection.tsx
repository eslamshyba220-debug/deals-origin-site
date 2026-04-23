"use client";
import { motion } from "framer-motion";

export default function AssetsSection() {
  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col items-center justify-center text-center space-y-8">
          
          {/* Tag: Coming Soon */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white"
          >
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
            <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em]">
              Coming Soon
            </span>
          </motion.div>

          {/* Headline */}
          <div className="space-y-4">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none"
            >
              Origin <span className="text-gray-200">Assets</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-black/40 font-bold max-w-lg mx-auto text-xs md:text-sm uppercase tracking-[0.2em] leading-relaxed"
            >
              High-end templates and digital resources for elite designers.
            </motion.p>
          </div>

          {/* Decorative Line (Optional) */}
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            className="h-px bg-yellow-500/50 mt-4"
          />
          
        </div>
      </div>
    </section>
  );
}