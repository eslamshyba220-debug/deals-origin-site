"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Instagram,
  Linkedin,
  Phone,
  ArrowUpRight,
  Download,
  Facebook,
  Music,
  Palette,
  Pin
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  // Logic الخاص بتحميل التطبيق (PWA)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent);
    setIsIOS(isApple);

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstallClick = async () => {
    if (isIOS) {
      alert("To install the app on iPhone:\n1. Tap the Share button (bottom of browser) 📲\n2. Select 'Add to Home Screen'");
      return;
    }

    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") setDeferredPrompt(null);
    } else {
      alert("App is already installed or your browser doesn't support direct installation.");
    }
  };

  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/deals-origin",
      label: "LinkedIn",
    },
    {
      icon: Palette,
      href: "https://www.behance.net/dealsorigin",
      label: "Behance",
    },
    {
      icon: Pin,
      href: "https://pin.it/vQfpN6LTJ",
      label: "Pinterest",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/profile.php?id=61579050420969",
      label: "Deals Facebook",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/profile.php?id=61583961086236",
      label: "Deals Events Facebook",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/deals__origin/",
      label: "Instagram Deals",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/deals_origin_events/",
      label: "Instagram Events",
    },
    {
      icon: Music,
      href: "https://www.tiktok.com/@dealsorigin?is_from_webapp=1&sender_device=pc",
      label: "TikTok",
    },
    {
      icon: Phone,
      href: "tel:+201010701150",
      label: "Phone",
    },
  ];

  return (
    <footer className="relative bg-white pt-20 pb-10 border-t border-black/5 overflow-hidden text-black">
      {/* 🐙 Background Decorative Element */}
      <div className="absolute bottom-0 left-0 w-full h-full pointer-events-none opacity-[0.03] z-0">
        <Image 
          src="/octo-arm.png" 
          alt="" 
          fill 
          className="object-contain object-left-bottom scale-125 rotate-12 grayscale" 
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-black tracking-tighter uppercase mb-6">
              <span className="text-black">DEALS</span>{" "}
              <span className="text-yellow-500">ORIGIN</span>
            </div>
            <p className="text-black/60 text-sm md:text-base max-w-sm leading-relaxed mb-8">
              Transforming brands through cinematic content and strategic digital growth. Based in the future of marketing.
            </p>
            
            {/* 📱 Install App Button - English Version */}
            <div className="mb-8">
              <button
                onClick={handleInstallClick}
                className="group flex items-center gap-4 px-5 py-3 bg-black text-white rounded-2xl hover:bg-yellow-500 hover:text-black transition-all duration-500 shadow-lg shadow-black/5"
              >
                <div className="bg-white/10 group-hover:bg-black/10 p-2 rounded-xl transition-colors">
                  <Download size={18} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="text-[9px] font-black uppercase tracking-widest opacity-50 leading-none mb-1">
                    Deals Origin App
                  </span>
                  <span className="text-sm font-black uppercase tracking-tight leading-none">
                    INSTALL APP NOW
                  </span>
                </div>
              </button>
            </div>

            <div className="flex gap-4 flex-wrap">
              {socialLinks.map((social, i) => (
                <a 
                  key={i}
                  href={social.href}
                  target={social.href.startsWith("tel:") ? undefined : "_blank"}
                  rel={social.href.startsWith("tel:") ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  title={social.label}
                  className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-black/40 hover:text-yellow-500 hover:border-yellow-500 transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-black font-bold uppercase text-xs tracking-[0.2em] mb-6">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Work', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`#${item.toLowerCase()}`} 
                    className="text-black/50 hover:text-black text-sm transition-colors flex items-center group"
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
            <h4 className="text-black font-bold uppercase text-xs tracking-[0.2em] mb-6">Let's Talk</h4>
            <div className="space-y-4">
              <div className="pt-2">
                <a 
                  href="tel:+201010701150"
                  className="inline-block bg-yellow-500 text-black px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-sm"
                >
                  Book a Call
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] md:text-xs text-black/40 uppercase tracking-[0.3em] font-medium text-center md:text-left">
            © {currentYear} DEALS ORIGIN — ARCHITECTING DIGITAL DOMINANCE.
          </p>
          
          <div className="flex gap-8">
            <a href="#" className="text-[10px] text-black/30 hover:text-black uppercase tracking-widest transition-colors">Privacy</a>
            <a href="#" className="text-[10px] text-black/30 hover:text-black uppercase tracking-widest transition-colors">Terms</a>
          </div>
        </div>
      </div>

      {/* 🌌 Bottom Glow */}
      <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  );
}