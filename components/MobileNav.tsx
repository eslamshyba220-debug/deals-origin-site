"use client";
import React from "react";
import Link from "next/link";
import { Home, LayoutGrid, Briefcase, MessageSquare } from "lucide-react";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Services", href: "/#services", icon: LayoutGrid },
  { name: "Work", href: "/#work", icon: Briefcase },
  { name: "Contact", href: "/#contact", icon: MessageSquare },
];

export default function MobileNav() {
  return (
    <div className="md:hidden fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-[85%] max-w-[360px]">
      <nav className="bg-black/90 backdrop-blur-2xl border border-white/10 rounded-full py-3 px-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex justify-between items-center">
        {navItems.map((item) => (
          <Link key={item.name} href={item.href} className="flex flex-col items-center gap-1 group">
            <item.icon 
              size={18} 
              className="text-white/70 group-hover:text-yellow-500 group-active:text-yellow-500 transition-colors" 
            />
            <span className="text-[9px] font-black uppercase tracking-tighter text-white/70 group-hover:text-white transition-colors">
              {item.name}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}