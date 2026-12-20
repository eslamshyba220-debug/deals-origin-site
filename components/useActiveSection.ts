"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Which homepage section is in view, for highlighting the header and bottom
 * navigation. Returns null for the hero. Off the homepage it falls back to the
 * section a page belongs to (service pages -> "services", case studies -> "partners").
 */
export function useActiveSection(): string | null {
  const pathname = usePathname();
  const onHome = pathname === "/" || pathname === "/ar";
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!onHome) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]")).filter(
        (el) => el.id !== "home"
      );
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      // The last section may be too short to reach the line: treat the page bottom as it.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      if (atBottom && sections.length) current = sections[sections.length - 1].id;
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [onHome]);

  if (onHome) return active;
  if (pathname.startsWith("/services") || pathname.startsWith("/ar/services")) return "services";
  if (pathname.startsWith("/partners")) return "partners";
  return null;
}

/** "/#work" or "/ar/#work" -> "work" */
export const sectionOf = (href: string) => {
  const hashIndex = href.indexOf("#");
  return hashIndex === -1 ? null : href.slice(hashIndex + 1);
};
