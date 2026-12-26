"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { 
  Instagram,
  Linkedin,
  Phone,
  ArrowUpRight,
  Download,
  Facebook,
  Palette,
  Pin,
  Mail,
} from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

// تعريف أيقونة تيك توك كـ Component منفصل
const TikTokIcon = ({ size }: { size: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export default function Footer() {
  const pathname = usePathname();
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const currentYear = new Date().getFullYear();
  
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIOS] = useState(() => typeof navigator !== "undefined" && /iPhone|iPad|iPod/.test(navigator.userAgent));

  useEffect(() => {
    const onBeforeInstallPrompt = (event: Event) => {
      const installEvent = event as BeforeInstallPromptEvent;
      if (typeof installEvent.prompt !== "function" || !installEvent.userChoice) return;
      event.preventDefault();
      setDeferredPrompt(installEvent);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (isIOS) {
      alert(isArabic
        ? "لتثبيت التطبيق على iPhone:\n1. اضغط على زر المشاركة في المتصفح.\n2. اختر «إضافة إلى الشاشة الرئيسية»."
        : "To install the app on iPhone:\n1. Tap the Share button (bottom of browser).\n2. Select 'Add to Home Screen'.");
      return;
    }

    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") setDeferredPrompt(null);
    } else {
      alert(isArabic
        ? "التطبيق مثبت بالفعل أو أن متصفحك لا يدعم التثبيت المباشر."
        : "App is already installed or your browser doesn't support direct installation.");
    }
  };

  const navigationLinks = isArabic
    ? [
        { name: "الرئيسية", href: "/ar" },
        { name: "الخدمات", href: "/ar#services" },
        { name: "أعمالنا", href: "/ar#work" },
        { name: "من نحن", href: "/ar#about" },
        { name: "نصائح وحيل", href: "/ar/tips-and-tricks" },
        { name: "تواصل معنا", href: "/ar#contact" },
      ]
    : [
        { name: "Home", href: "/" },
        { name: "Services", href: "/#services" },
        { name: "Work", href: "/#work" },
        { name: "About", href: "/#about" },
        { name: "Tips & Tricks", href: "/tips-and-tricks" },
        { name: "Contact", href: "/#contact" },
      ];

  // مصفوفة التواصل الاجتماعي مع تحديد الأنواع بدقة
  const socialLinks = [
    { icon: Linkedin, href: "https://linkedin.com/in/deals-origin", label: "LinkedIn" },
    { icon: Palette, href: "https://www.behance.net/dealsorigin", label: "Behance" },
    { icon: Pin, href: "https://pin.it/vQfpN6LTJ", label: "Pinterest" },
    { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61579050420969", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/deals__origin/", label: "Instagram" },
    { icon: TikTokIcon, href: "https://www.tiktok.com/@dealsorigin", label: "TikTok" },
  ];

  return (
    <footer className="relative bg-white pt-20 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:pb-10 border-t border-black/5 overflow-hidden text-black">
      {/* صورة الخلفية (Octo Arm) */}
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
          
          {/* العمود الأول: البراند والتحميل */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-black tracking-tighter uppercase mb-6">
              <span className="text-black">DEALS</span>{" "}
              <span className="text-yellow-500">ORIGIN</span>
            </div>
            <p className="text-black/60 text-sm md:text-base max-w-sm leading-relaxed mb-8">
              {isArabic
                ? "وكالة تسويق تعتمد على الاستراتيجية في الإسكندرية، مصر. نخطط الحملات وننتج المحتوى ونصمم المواقع للأعمال النامية."
                : "A strategy-first marketing agency in Alexandria, Egypt. Campaigns, content, and websites for growing businesses."}
            </p>
            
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
                    {isArabic ? "تثبيت التطبيق" : "INSTALL APP NOW"}
                  </span>
                </div>
              </button>
            </div>

            {/* أيقونات السوشيال ميديا */}
            <div className="flex gap-4 flex-wrap">
              {socialLinks.map((social, i) => {
                const IconComponent = social.icon;
                return (
                  <a 
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-black/40 hover:text-yellow-500 hover:border-yellow-500 transition-all"
                  >
                    <IconComponent size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* العمود الثاني: الروابط */}
          <div>
            <h4 className="text-black font-bold uppercase text-xs tracking-[0.2em] mb-6">{isArabic ? "التنقل" : "Navigation"}</h4>
            <ul className="space-y-4">
              {navigationLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-black/50 hover:text-black text-sm transition-colors flex items-center group"
                  >
                    {item.name}
                    <ArrowUpRight size={12} className={`${isArabic ? "mr-1" : "ml-1"} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الثالث: بيانات التواصل */}
          <div>
            <h4 className="text-black font-bold uppercase text-xs tracking-[0.2em] mb-6">{isArabic ? "بيانات التواصل" : "Contact Info"}</h4>
            <div className="space-y-5">
              <a href="tel:+201010701150" className="flex items-center gap-3 text-black/50 hover:text-black transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-black/5 flex items-center justify-center group-hover:bg-yellow-500/10 transition-colors">
                  <Phone size={14} className="group-hover:text-yellow-600" />
                </div>
                <span className="text-sm font-medium">+20 101 070 1150</span>
              </a>
              
              <a href="mailto:info@dealsorigin.com" className="flex items-center gap-3 text-black/50 hover:text-black transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-black/5 flex items-center justify-center group-hover:bg-yellow-500/10 transition-colors">
                  <Mail size={14} className="group-hover:text-yellow-600" />
                </div>
                <span className="text-sm font-medium break-all">info@dealsorigin.com</span>
              </a>

              <div className="pt-2">
                <a 
                  href="tel:+201010701150"
                  className="inline-block w-full text-center bg-yellow-500 text-black px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-sm"
                >
                  {isArabic ? "اتصل بنا (Call Us)" : "Call Us"}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* الجزء السفلي: حقوق الملكية */}
        <div className="pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] md:text-xs text-black/40 uppercase tracking-[0.3em] font-medium text-center md:text-left">
            © {currentYear} DEALS ORIGIN — ARCHITECTING DIGITAL DOMINANCE.
          </p>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 md:justify-end">
            <Link href="/privacy-policy" className="inline-flex min-h-11 items-center text-[10px] text-black/55 hover:text-black uppercase tracking-widest transition-colors">Privacy Policy</Link>
            <Link href="/data-deletion-instructions" className="inline-flex min-h-11 items-center text-[10px] text-black/55 hover:text-black uppercase tracking-widest transition-colors">Data Deletion Instructions</Link>
            <Link href="/disclaimer" className="inline-flex min-h-11 items-center text-[10px] text-black/55 hover:text-black uppercase tracking-widest transition-colors">Disclaimer</Link>
            <Link href="/refund-cancellation-policy" className="inline-flex min-h-11 items-center text-[10px] text-black/55 hover:text-black uppercase tracking-widest transition-colors">Refund &amp; Cancellation Policy</Link>
            <Link href="/cookie-policy" className="inline-flex min-h-11 items-center text-[10px] text-black/55 hover:text-black uppercase tracking-widest transition-colors">Cookie Policy</Link>
            <Link href="/terms-conditions" className="inline-flex min-h-11 items-center text-[10px] text-black/55 hover:text-black uppercase tracking-widest transition-colors">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>

      {/* تأثير الـ Glow السفلي */}
      <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  );
}
