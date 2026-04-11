"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin, MessageCircle, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black pt-20 pb-10 border-t border-white/5 overflow-hidden">
      {/* 🐙 Background Decorative Element */}
      <div className="absolute bottom-0 left-0 w-full h-full pointer-events-none opacity-[0.02] z-0">
        <Image 
          src="/octo-arm.png" 
          alt="" 
          fill 
          className="object-contain object-left-bottom scale-125 rotate-12" 
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-black tracking-tighter uppercase mb-6">
              <span className="text-white">DEALS</span>{" "}
              <span className="text-yellow-400">ORIGIN</span>
            </div>
            <p className="text-white/50 text-sm md:text-base max-w-sm leading-relaxed mb-8">
              Transforming brands through cinematic content and strategic digital growth. Based in the future of marketing.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: "https://instagram.com/deals__origin" },
                { icon: MessageCircle, href: "#" },
                { icon: Linkedin, href: "#" }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.href} 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-yellow-400 hover:border-yellow-400 transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-[0.2em] mb-6">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Work', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`#${item.toLowerCase()}`} 
                    className="text-white/40 hover:text-white text-sm transition-colors flex items-center group"
                  >
                    {item}
                    <ArrowUpRight size={12} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-[0.2em] mb-6">Let's Talk</h4>
            <div className="space-y-4">
              <a href="mailto:hello@dealsorigin.com" className="block text-white/40 hover:text-yellow-400 text-sm transition-colors">
                hello@dealsorigin.com
              </a>
              <div className="pt-4">
                <Link 
                  href="#contact" 
                  className="inline-block bg-yellow-400/5 border border-yellow-400/20 text-yellow-400 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-all"
                >
                  Book a Call
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] md:text-xs text-white/30 uppercase tracking-[0.3em] font-medium text-center md:text-left">
            © {currentYear} DEALS ORIGIN — ARCHITECTING DIGITAL DOMINANCE.
          </p>
          
          <div className="flex gap-8">
            <a href="#" className="text-[10px] text-white/20 hover:text-white uppercase tracking-widest transition-colors">Privacy</a>
            <a href="#" className="text-[10px] text-white/20 hover:text-white uppercase tracking-widest transition-colors">Terms</a>
          </div>
        </div>
      </div>

      {/* 🌌 Bottom Glow */}
      <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-yellow-400/10 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  );
}