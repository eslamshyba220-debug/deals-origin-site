"use client";
import { motion } from "framer-motion";

export default function AssetsSection() {
  return (
    <section className="py-32 bg-white overflow-hidden border-t border-black/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse"></span>
              <span className="text-[9px] font-black uppercase tracking-widest">Coming Soon</span>
            </div>
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
              Origin <span className="text-gray-300">Assets</span>
            </h2>
          </div>
          <p className="text-black/50 font-medium max-w-xs text-sm md:text-right uppercase tracking-widest leading-relaxed">
            High-end templates and digital resources for elite designers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <motion.div 
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: item * 0.1 }}
              className="group relative aspect-[4/5] bg-gray-50 rounded-[2.5rem] border border-black/5 overflow-hidden flex flex-col items-center justify-center p-12"
            >
              <div className="w-full aspect-square border-2 border-dashed border-black/10 rounded-2xl flex items-center justify-center group-hover:border-yellow-500/50 transition-colors duration-500">
                <div className="w-1/2 h-1/2 bg-black/5 rounded-full filter blur-3xl group-hover:bg-yellow-400/10 transition-colors"></div>
                <span className="absolute text-4xl opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                  {item === 1 ? "🎨" : item === 2 ? "📐" : "📸"}
                </span>
              </div>
              
              <div className="mt-8 text-center space-y-2">
                <div className="h-2 w-24 bg-black/10 rounded-full mx-auto"></div>
                <div className="h-2 w-16 bg-black/5 rounded-full mx-auto"></div>
              </div>

              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-black uppercase text-xs tracking-[0.3em] border border-white/20 px-6 py-3 rounded-full">
                  Locked Asset
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}