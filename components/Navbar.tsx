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
        className="fixed top-0 left-0 right-0 z-[100] bg-black/60 backdrop-blur-md border-b border-white/10"
      >
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          
          {/* 🐙 Brand Identity */}
          <Link href="/" className="flex items-center gap-1 select-none cursor-pointer relative z-[110]">
            <span className="text-white font-black tracking-tighter text-xl uppercase">
              DEALS
            </span>
            <span className="text-yellow-400 font-black tracking-tighter text-xl uppercase">
              ORIGIN
            </span>
          </Link>

          {/* 🔗 Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-yellow-400 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-yellow-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* 📞 Actions & Mobile Trigger */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden sm:flex items-center gap-2">
               <a
                href={`mailto:${SITE.email}`}
                className="px-5 py-2.5 rounded-full border border-white/10 text-white/80 hover:bg-white/5 transition text-[10px] font-black uppercase tracking-widest"
              >
                Email
              </a>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xs:flex px-5 py-2.5 rounded-full bg-yellow-400 text-black font-black hover:scale-105 transition-all text-[10px] uppercase tracking-widest shadow-[0_0_20px_rgba(250,204,21,0.2)]"
            >
              WhatsApp
            </a>

            {/* 🍔 Mobile Toggle Button */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-[110] md:hidden p-2 text-yellow-400 hover:bg-white/5 rounded-lg transition-colors"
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
            className="fixed inset-0 z-[105] bg-black md:hidden flex flex-col items-center justify-center p-8"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
                <div className="absolute top-[10%] right-[-10%] w-[300px] h-[300px] bg-yellow-400 rounded-full blur-[120px]" />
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
                    className="text-4xl font-black uppercase tracking-tighter text-white hover:text-yellow-400 transition-colors"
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
               <div className="h-[1px] w-20 bg-white/10" />
               <div className="flex gap-8">
                  <Link href="https://instagram.com" className="text-white/40 hover:text-yellow-400 transition-colors">
                    <Instagram size={24} />
                  </Link>
                  <a href={whatsappLink} className="text-white/40 hover:text-yellow-400 transition-colors">
                    <Send size={24} />
                  </a>
               </div>
               <p className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-bold">
                  Deals Origin Universe
               </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}