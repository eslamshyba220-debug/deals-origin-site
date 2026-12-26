"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

/*
 * Service card with the "selected" state restored from the earlier design
 * (git 22b4cab): on hover or keyboard focus the card lifts and grows slightly,
 * turns dark, and picks up gold accents; the other cards in the grid ease back.
 * Styles live in app/globals.css under `.service-card`. Hover styles apply only
 * on devices with a real pointer, so a tap opens the service straight away and
 * touch screens get a brief pressed state instead.
 */
export default function ServiceCard({
  href,
  group,
  title,
  description,
  cta,
  lang,
}: {
  href: string;
  group?: string;
  title: string;
  description: string;
  cta: string;
  lang: "en" | "ar";
}) {
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <Link
      href={href}
      // iOS Safari only applies :active to elements with a touch listener.
      onTouchStart={() => {}}
      className="service-card flex h-full min-h-[14rem] flex-col rounded-3xl border border-black/10 bg-white p-6 md:min-h-[16rem] md:p-7"
    >
      {group && (
        <span className={`sc-group text-xs font-bold text-black/45 ${lang === "en" ? "uppercase tracking-[0.16em]" : ""}`}>
          {group}
        </span>
      )}
      <h3 className="sc-title mt-3 text-xl font-black leading-tight text-black">{title}</h3>
      <span className="sc-desc mt-3 leading-relaxed text-black/65">{description}</span>
      <span className="mt-auto flex items-center justify-between gap-3 pt-6">
        <span className="sc-cta font-bold text-black underline decoration-yellow-500 decoration-2 underline-offset-4">{cta}</span>
        <span className="sc-arrow grid h-11 w-11 shrink-0 place-items-center rounded-full border border-black/15 text-black" aria-hidden>
          <Arrow size={18} />
        </span>
      </span>
    </Link>
  );
}
