"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Briefcase, ShoppingBag } from "lucide-react";
import { useActiveSection, sectionOf } from "@/components/useActiveSection";

const navItems = [
  { name: "Home", arName: "الرئيسية", href: "/", icon: Home },
  { name: "Work", arName: "أعمالنا", href: "/#work", icon: Briefcase },
  { name: "Services", arName: "الخدمات", href: "/#services", icon: LayoutGrid },
  { name: "Shop", arName: "المتجر", href: "/shop", icon: ShoppingBag },
];

const isField = (el: EventTarget | null) =>
  el instanceof HTMLElement && el.matches("input, textarea, select, [contenteditable='true']");

export default function MobileNav() {
  const pathname = usePathname();
  const active = useActiveSection();
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const base = isArabic ? "/ar" : "";
  // Hide while a form field has focus, so the bar never covers it (or floats above the keyboard).
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = (e: FocusEvent) => isField(e.target) && setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const isCurrent = (href: string) => {
    if (href === "/") return (pathname === "/" || pathname === "/ar") && active === null;
    if (href === "/shop") return pathname.startsWith("/shop") || pathname.startsWith("/ar/shop");
    return active === sectionOf(href);
  };

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className={`md:hidden fixed left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-2rem)] max-w-[380px] bottom-[calc(0.75rem+env(safe-area-inset-bottom))] transition-all duration-200 ${
        typing ? "opacity-0 translate-y-4 pointer-events-none" : "opacity-100"
      }`}
    >
      <nav
        aria-label="Quick"
        className="bg-black/90 backdrop-blur-2xl border border-white/10 rounded-full p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.3)] grid grid-cols-4"
      >
        {navItems.map((item) => {
          const current = isCurrent(item.href);
          return (
            <Link
              key={item.name}
              href={item.href === "/" ? `${base}/` : item.href === "/shop" ? `${base}/shop` : `${base}${item.href}`}
              aria-current={current ? "location" : undefined}
              className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full transition-colors ${
                current ? "bg-white/10 text-yellow-400" : "text-white/75 active:text-yellow-400"
              }`}
            >
              <item.icon size={19} aria-hidden />
              <span className="text-[11px] font-bold tracking-tight">{isArabic ? item.arName : item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
