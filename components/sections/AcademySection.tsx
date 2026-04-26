"use client";
import { motion } from "framer-motion";

export default function AcademySection() {
  return (
    <section className="py-32 bg-gray-50 border-y border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-700">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-600"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Future Expansion</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter text-black">
              Deals Origin <br /> 
              <span className="text-yellow-500">Academy</span>
            </h2>
            
            <p className="text-xl text-black/60 font-medium max-w-md leading-relaxed">
              We are crafting a premium educational experience for future creators. Professional courses in Media Production, Marketing, Content Strategy, and more.
            </p>

            <div className="pt-4">
              <div className="inline-block px-8 py-4 bg-black text-white rounded-full font-black uppercase text-xs tracking-[0.3em] shadow-xl">
                Coming Soon 2026
              </div>
            </div>
          </div>

          {/* Visual Element (The "Cinematic" Placeholder) */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="aspect-square md:aspect-video bg-white rounded-[3rem] border border-black/5 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] flex items-center justify-center overflow-hidden relative group"
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent"></div>
              
              {/* Decorative Icons / Symbols */}
              <div className="text-center space-y-6 z-10">
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="text-8xl filter drop-shadow-2xl"
                >
                  🎓
                </motion.div>
                <div className="space-y-3">
                  <div className="h-1.5 w-32 bg-black/10 rounded-full mx-auto overflow-hidden">
                    <motion.div 
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="h-full w-1/2 bg-yellow-500"
                    ></motion.div>
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-black/30 italic">Curating Knowledge</p>
                </div>
              </div>

              {/* Abstract Circles */}
              <div className="absolute -top-10 -right-10 w-40 h-40 border border-black/[0.03] rounded-full"></div>
              <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-black/[0.03] rounded-full"></div>
            </motion.div>
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-2xl border border-black/5 hidden md:block"
            >
              <p className="text-xs font-black uppercase tracking-widest text-black">New Era of Learning</p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}