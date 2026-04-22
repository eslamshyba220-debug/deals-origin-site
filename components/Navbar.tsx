"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE } from "@/config/site";
import Link from "next/link";
import { Menu, X, Instagram, Send } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "Partners", href: "#partners" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappLink = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    SITE.whatsappMessage
  )}`;

  return (
    <>
      <motion.header
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        // التعديل هنا: bg-white/80 بدلاً من bg-black/60 و border-black/5 بدلاً من border-white/10
        className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-md border-b border-black/5"
      >
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          
          {/* 🐙 Brand Identity */}
          <Link href="/" className="flex items-center gap-1 select-none cursor-pointer relative z-[110]">
            {/* تغيير النص ليكون أسود (DEALS) */}
            <span className="text-black font-black tracking-tighter text-xl uppercase">
              DEALS
            </span>
            <span className="text-yellow-500 font-black tracking-tighter text-xl uppercase">
              ORIGIN
            </span>
          </Link>

          {/* 🔗 Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                // تغيير text-white/50 لـ text-black/50
                className="text-[10px] font-black uppercase tracking-[0.2em] text-black/50 hover:text-yellow-500 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-yellow-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* 📞 Actions & Mobile Trigger */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden sm:flex items-center gap-2">
               <a
                href={`mailto:${SITE.email}`}
                // تعديل زر الإيميل ليتناسب مع الأبيض
                className="px-5 py-2.5 rounded-full border border-black/10 text-black/80 hover:bg-black/5 transition text-[10px] font-black uppercase tracking-widest"
              >
                Email
              </a>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              // زر الواتساب بلون أصفر وأسود صريح
              className="hidden xs:flex px-5 py-2.5 rounded-full bg-yellow-500 text-black font-black hover:scale-105 transition-all text-[10px] uppercase tracking-widest shadow-sm"
            >
              WhatsApp
            </a>

            {/* 🍔 Mobile Toggle Button */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-[110] md:hidden p-2 text-black hover:bg-black/5 rounded-lg transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* 📱 Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            // المنيو الموبايل خليته أبيض برضه عشان التناسق
            className="fixed inset-0 z-[105] bg-white md:hidden flex flex-col items-center justify-center p-8"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
                <div className="absolute top-[10%] right-[-10%] w-[300px] h-[300px] bg-yellow-500 rounded-full blur-[120px]" />
            </div>

            <nav className="flex flex-col items-center gap-6 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    // تغيير نصوص الموبايل لأسود
                    className="text-4xl font-black uppercase tracking-tighter text-black hover:text-yellow-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Mobile Footer Info */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-12 flex flex-col items-center gap-6 w-full"
            >
               <div className="h-[1px] w-20 bg-black/10" />
               <div className="flex gap-8">
                  <Link href="https://instagram.com/deals__origin" className="text-black/40 hover:text-yellow-500 transition-colors">
                    <Instagram size={24} />
                  </Link>
                  <a href={whatsappLink} className="text-black/40 hover:text-yellow-500 transition-colors">
                    <Send size={24} />
                  </a>
               </div>
               <p className="text-[10px] text-black/20 uppercase tracking-[0.4em] font-bold">
                 Deals Origin Universe
               </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}