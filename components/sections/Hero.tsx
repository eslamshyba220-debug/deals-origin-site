"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/config/site";

gsap.registerPlugin(useGSAP);

/*
 * Hero image stack: one piece per client, mixing published campaign posts,
 * event photography and outdoor work already shown on the site's service and
 * case-study pages. Files are 4:5 crops prepared for this stack (~45-70 KB).
 */
const STACK = [
  { src: "/home/stack/dofdaa.jpg", client: "Dofdaa Pharmacy", work: "campaign post" },
  { src: "/home/stack/eisno-workshop.jpg", client: "EISNO Mesotherapy Workshop", work: "event coverage" },
  { src: "/home/stack/farshaa.jpg", client: "Farshaa", work: "product shoot" },
  { src: "/home/stack/stylo.jpg", client: "Stylo Stationery", work: "seasonal campaign post" },
  { src: "/home/stack/elmaliwany-outdoor.jpg", client: "El Maliwany Home Decor", work: "outdoor advertising" },
  { src: "/home/stack/ghareeb.jpg", client: "Ghareeb Lighting", work: "campaign post" },
  { src: "/home/stack/endoegypt-congress.jpg", client: "EndoEgypt 2025 congress", work: "event coverage" },
];

const N = STACK.length;
const MID = (N - 1) / 2;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  // Re-lay out the stack when the viewport width changes (not on mobile URL-bar height changes).
  const [vw, setVw] = useState(0);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(t);
      t = setTimeout(() => setVw(window.innerWidth), 150);
    };
    update();
    window.addEventListener("resize", update);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", update);
    };
  }, []);

  useGSAP(
    () => {
      const stage = stageRef.current;
      const section = sectionRef.current;
      if (!stage || !section || !vw) return;

      const cards = gsap.utils.toArray<HTMLElement>(stage.children);
      const cardW = stage.offsetWidth;
      const isSmall = vw < 768;
      const spreadScale = isSmall ? 0.68 : 0.8;
      // Widest step that keeps the spread row inside the viewport.
      const maxStep = (section.offsetWidth - cardW * spreadScale - 24) / (N - 1);
      const spreadStep = Math.min(cardW * 0.85, maxStep);
      const fanStep = Math.min(cardW * 0.73, spreadStep * 0.86);
      const arc = isSmall ? 8 : 15;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Static presentation: the spread row, no movement.
        gsap.set(cards, {
          x: (i) => (i - MID) * spreadStep,
          y: 0,
          scale: spreadScale,
          opacity: 1,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(cards, { force3D: true });

        // Starts from the visible stack, so nothing blanks out on load.
        const tl = gsap.timeline({ repeat: -1, delay: 0.6 });
        tl.to(cards, {
          x: (i) => (i - MID) * fanStep,
          y: (i) => Math.abs(i - MID) * arc,
          scale: 1,
          duration: 1.3,
          ease: "power2.out",
        })
          .to(cards, {
            x: (i) => (i - MID) * spreadStep,
            y: 0,
            scale: spreadScale,
            duration: 1.2,
            delay: 0.8,
            ease: "expo.out",
          })
          .to(cards, {
            x: 0,
            scale: isSmall ? 0.92 : 1.04,
            duration: 1.2,
            delay: 3,
            ease: "power4.inOut",
          })
          .to(cards, {
            y: () => window.innerHeight,
            opacity: 0,
            stagger: 0.08,
            duration: 1,
            ease: "power2.in",
          })
          .set(cards, { y: () => -window.innerHeight, scale: 1 })
          .to({}, { duration: 0.6 })
          .to(cards, {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 1.5,
            ease: "power4.out",
          });

        // Pause while the hero is off screen.
        const io = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) tl.play();
          else tl.pause();
        });
        io.observe(section);
        return () => io.disconnect();
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [vw], revertOnUpdate: true }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate bg-white pt-24 md:pt-28 pb-12 md:pb-16 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-4xl px-5 md:px-6 text-center">
        <p className="flex items-center justify-center gap-3 text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">
          <span className="h-px w-8 bg-yellow-500" aria-hidden />
          Your Growth Is Our Deal
          <span className="h-px w-8 bg-yellow-500" aria-hidden />
        </p>

        <h1 className="mt-4 md:mt-5 text-[2.35rem] leading-[1.06] sm:text-5xl md:text-6xl lg:text-[4.1rem] font-black tracking-tight text-black">
          Marketing and websites for{" "}
          <span className="bg-[linear-gradient(transparent_64%,rgb(250_204_21/0.65)_64%)] box-decoration-clone">
            growing businesses
          </span>
        </h1>

        <p className="mt-5 md:mt-6 mx-auto max-w-2xl text-base md:text-lg text-black/70 leading-relaxed">
          We&rsquo;re a strategy-first agency in Alexandria, Egypt. We plan campaigns,
          create content, and build websites that help businesses attract customers and
          generate enquiries.
        </p>

        <div className="mt-6 md:mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={SITE.quoteHref}
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-yellow-500 px-5 sm:px-7 py-3 text-[15px] sm:text-base font-bold text-black hover:bg-black hover:text-yellow-500 transition-colors"
          >
            Request a Quote
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <Link
            href="/#work"
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-black px-5 sm:px-7 py-2.5 text-[15px] sm:text-base font-bold text-black hover:bg-black hover:text-white transition-colors"
          >
            See Our Work
          </Link>
        </div>
      </div>

      {/* Moving image stack. The fixed-size stage reserves its space, so nothing shifts. */}
      <div className="relative z-0 mt-8 md:mt-12 flex justify-center pt-2 pb-8 md:pb-10">
        <div
          ref={stageRef}
          className="relative w-[148px] h-[185px] sm:w-[196px] sm:h-[245px] lg:w-[236px] lg:h-[295px]"
        >
          {STACK.map((card, i) => (
            <div
              key={card.src}
              className="absolute inset-0 rounded-2xl bg-gray-100 overflow-hidden border border-black/[0.06] shadow-[0_18px_44px_rgba(0,0,0,0.14)]"
              // Middle card sits on top of the resting stack; neighbours fan out beneath it.
              style={{ zIndex: N - Math.abs(i - Math.floor(MID)) * 2 + (i < MID ? 1 : 0) }}
            >
              <Image
                src={card.src}
                alt={`${card.client}: ${card.work} by Deals Origin`}
                fill
                priority={i === Math.floor(MID)}
                sizes="(max-width: 640px) 148px, (max-width: 1024px) 196px, 236px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-2 max-w-3xl px-5 text-center">
        <p className="inline-block rounded-full bg-white/95 px-4 py-2 text-xs leading-relaxed text-black/60 shadow-sm md:text-sm">
          Work shown: Dofdaa Pharmacy, Farshaa, Stylo Stationery, Ghareeb Lighting, El Maliwany
          Home Decor, and event coverage for EISNO and EndoEgypt 2025.
        </p>
      </div>
    </section>
  );
}
