"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Instagram, MessageCircle } from "lucide-react";
import { SITE } from "@/config/site";
import { useActiveSection, sectionOf } from "@/components/useActiveSection";

// Root-relative hashes so the links also work from service and case-study pages.
// Same order as the sections on the homepage.
const navLinks = [
  { name: "Work", href: "/#work" },
  { name: "Services", href: "/#services" },
  { name: "Clients", href: "/#partners" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

const QUOTE_HREF = SITE.quoteHref;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const active = useActiveSection();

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
        <div className="mx-auto max-w-6xl px-5 md:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Deals Origin home">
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

          <nav aria-label="Main" className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = active === sectionOf(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-3 py-3 text-sm font-semibold transition-colors ${
                    isActive ? "text-black" : "text-black/60 hover:text-black"
                  }`}
                >
                  {link.name}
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
              href={QUOTE_HREF}
              className="inline-flex min-h-11 items-center px-4 md:px-5 py-2.5 rounded-full bg-yellow-500 text-black text-sm font-bold hover:bg-black hover:text-yellow-500 transition-colors whitespace-nowrap"
            >
              Request a Quote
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
          className="fixed inset-x-0 top-16 bottom-0 z-[99] bg-white md:hidden overflow-y-auto"
        >
          <nav aria-label="Mobile" className="px-6 pt-6 pb-32 flex flex-col">
            {navLinks.map((link) => {
              const isActive = active === sectionOf(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className="flex items-center justify-between py-4 border-b border-black/[0.06] text-2xl font-black tracking-tight text-black"
                >
                  {link.name}
                  {isActive && <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-yellow-500" />}
                </Link>
              );
            })}
            <div className="mt-8 grid gap-3">
              <Link
                href={QUOTE_HREF}
                onClick={() => setIsOpen(false)}
                className="inline-flex justify-center rounded-full bg-yellow-500 text-black font-bold py-4"
              >
                Request a Quote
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
