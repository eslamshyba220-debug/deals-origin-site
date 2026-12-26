"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Instagram, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { SITE } from "@/config/site";
import { partnerSlugs } from "@/content/partner-slugs";
import { useActiveSection } from "@/components/useActiveSection";

// Root-relative hashes keep section links working from service and case-study pages.
const navLinks = [
  { name: "Services", arName: "الخدمات", href: "/services", section: "services" },
  { name: "Work", arName: "أعمالنا", href: "/work", section: "work" },
  { name: "About", arName: "من نحن", href: "/about", section: "about" },
  { name: "Tips & Tricks", arName: "نصائح وحيل", href: "/tips-and-tricks", arHref: "/ar/tips-and-tricks" },
  { name: "Contact", arName: "تواصل معنا", href: "/#contact", section: "contact" },
];

const QUOTE_HREF = SITE.quoteHref;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const active = useActiveSection();
  const pathname = usePathname();
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const isShopProduct = pathname.endsWith("/cleaning-business-profit-tracker");
  const isTips = pathname === "/tips-and-tricks" || pathname.startsWith("/tips-and-tricks/") || pathname === "/ar/tips-and-tricks" || pathname.startsWith("/ar/tips-and-tricks/");
  const serviceMatch = pathname.match(/^\/(?:ar\/)?services\/([^/]+)$/);
  // Only these partners have an Arabic page.
  const partnerSlug = partnerSlugs.find((slug) => pathname.endsWith(`/partners/${slug}`));
  const languageHref = isArabic
    ? isShopProduct ? "/shop/cleaning-business-profit-tracker"
      : isTips ? pathname.replace(/^\/ar/, "")
      : pathname.startsWith("/ar/shop") ? "/shop"
      : partnerSlug ? `/partners/${partnerSlug}`
      : serviceMatch ? `/services/${serviceMatch[1]}`
      : pathname === "/ar/work" ? "/work"
      : "/"
    : isShopProduct ? "/ar/shop/cleaning-business-profit-tracker"
      : isTips ? `/ar${pathname}`
      : pathname === "/shop" ? "/ar/shop"
      : partnerSlug ? `/ar/partners/${partnerSlug}`
      : serviceMatch ? `/ar/services/${serviceMatch[1]}`
      : pathname === "/services" ? "/ar#services"
      : pathname === "/work" ? "/ar/work"
      : pathname === "/about" ? "/ar#about"
      : "/ar";
  const quoteHref = isArabic ? "/ar#contact" : QUOTE_HREF;
  const homeHref = isArabic ? "/ar" : "/";

  const whatsappLink = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    SITE.whatsappMessage
  )}`;

  // Lock page scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] bg-white/90 backdrop-blur-md border-b border-black/[0.06]">
        <div dir={isArabic ? "rtl" : "ltr"} className="mx-auto max-w-6xl px-5 md:px-6 h-16 flex items-center justify-between gap-3">
          <Link href={homeHref} className="flex min-h-11 min-w-11 items-center gap-2.5 shrink-0" aria-label="Deals Origin home">
            <Image
              src="/mylogo.png"
              alt=""
              width={301}
              height={268}
              className="h-8 w-auto"
              style={{ width: "auto", height: "32px" }}
              priority
            />
            <span className="hidden sm:inline text-[15px] font-black tracking-tight uppercase">
              Deals <span className="text-yellow-500">Origin</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const href = isArabic
                ? link.arHref || (link.section ? `/ar#${link.section}` : link.name === "Shop" ? "/ar/shop" : "/ar")
                : link.href;
              const isActive = link.section
                ? active === link.section || pathname === link.href
                : link.name === "Tips & Tricks"
                  ? pathname.includes("tips-and-tricks")
                  : pathname.startsWith("/shop") || pathname.startsWith("/ar/shop");
              return (
                <Link
                  key={link.name}
                  href={href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-2.5 py-3 text-sm font-semibold transition-colors ${
                    isActive ? "text-black" : "text-black/60 hover:text-black"
                  }`}
                >
                  {isArabic ? link.arName : link.name}
                  <span
                    aria-hidden
                    className={`absolute left-3 right-3 bottom-1.5 h-0.5 rounded-full bg-yellow-500 transition-transform origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/15 text-sm font-semibold text-black hover:border-black transition-colors"
            >
              <MessageCircle size={16} aria-hidden />
              WhatsApp
            </a>
            <Link
              href={languageHref}
              lang={isArabic ? "en" : "ar"}
              hrefLang={isArabic ? "en" : "ar"}
              aria-label={isArabic ? "Switch language to English" : "التبديل إلى العربية"}
              className="inline-flex min-h-10 items-center justify-center rounded-full border border-black/15 px-2.5 text-sm font-bold text-black hover:border-black transition-colors"
            >
              {isArabic ? "EN" : "ع"}
            </Link>
            <Link
              href={quoteHref}
              className="inline-flex min-h-10 items-center px-3 md:px-4 py-2.5 rounded-full bg-yellow-500 text-black text-xs sm:text-sm font-bold hover:bg-black hover:text-yellow-500 transition-colors whitespace-nowrap"
            >
              {isArabic ? "اطلب عرض سعر" : "Request a Quote"}
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center -mr-2 text-black rounded-lg hover:bg-black/5"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {isOpen && (
        <div
          id="mobile-menu"
          dir={isArabic ? "rtl" : "ltr"}
          className="fixed inset-x-0 top-16 bottom-0 z-[101] bg-white md:hidden overflow-y-auto"
        >
          <nav aria-label="Mobile" className="px-6 pt-6 pb-32 flex flex-col">
            {navLinks.map((link) => {
              const href = isArabic
                ? link.arHref || (link.section ? `/ar#${link.section}` : link.name === "Shop" ? "/ar/shop" : "/ar")
                : link.href;
              const isActive = link.section
                ? active === link.section || pathname === link.href
                : link.name === "Tips & Tricks"
                  ? pathname.includes("tips-and-tricks")
                  : pathname.startsWith("/shop") || pathname.startsWith("/ar/shop");
              return (
                <Link
                  key={link.name}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className="flex items-center justify-between py-4 border-b border-black/[0.06] text-2xl font-black tracking-tight text-black"
                >
                  {isArabic ? link.arName : link.name}
                  {isActive && <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-yellow-500" />}
                </Link>
              );
            })}
            <div className="mt-8 grid gap-3">
              <Link
                href={languageHref}
                onClick={() => setIsOpen(false)}
                lang={isArabic ? "en" : "ar"}
                hrefLang={isArabic ? "en" : "ar"}
                className="inline-flex justify-center rounded-full border border-black/15 py-4 font-bold text-black"
              >
                {isArabic ? "English" : "العربية"}
              </Link>
              <Link
                href={quoteHref}
                onClick={() => setIsOpen(false)}
                className="inline-flex justify-center rounded-full bg-yellow-500 text-black font-bold py-4"
              >
                {isArabic ? "اطلب عرض سعر" : "Request a Quote"}
              </Link>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 rounded-full border border-black/15 text-black font-semibold py-4"
              >
                <MessageCircle size={18} aria-hidden />
                WhatsApp us
              </a>
              <a
                href="https://www.instagram.com/deals__origin/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 text-black/60 font-semibold py-3"
              >
                <Instagram size={18} aria-hidden />
                @deals__origin
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
