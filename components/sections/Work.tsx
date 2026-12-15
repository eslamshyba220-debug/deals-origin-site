"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import { SITE } from "@/config/site";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay";

/*
 * Selected projects. Scope and summaries are taken from the existing case
 * studies in app/partners/*. No measured results are shown: the agency has
 * not supplied an approved source and date range for any metric yet.
 */
const selectedProjects = [
  {
    client: "Dofdaa Pharmacy",
    category: "Marketing",
    industry: "Pharmacy & healthcare retail",
    summary:
      "Educational content combined with promotional offer campaigns, planned monthly and run across social media with sponsored ads.",
    scope: ["Monthly content planning", "Offer campaigns", "Media production", "Copywriting", "Sponsored ads"],
    img: "/partners/dofdaa-cover.jpg",
    imgAlt: "Dofdaa Pharmacy campaign creative by Deals Origin",
    imgClass: "object-cover object-left",
    primary: { label: "Read the case study", href: "/partners/dofdaa-pharmacy" },
  },
  {
    client: "Healegend Center",
    category: "Website",
    industry: "Chronic & deep wound care, Alexandria",
    summary:
      "A bilingual website for a specialised wound-care centre, presenting its treatments clearly and making it easy for patients to book a consultation.",
    scope: ["Website design", "Responsive development", "Content structuring", "Basic SEO setup"],
    img: "/home/healegend-website.jpg",
    imgAlt: "Healegend Center website homepage designed and built by Deals Origin",
    imgClass: "object-cover object-top",
    primary: { label: "Read the case study", href: "/partners/healegend-medical" },
    // TODO(approval): confirm healegend.com is the site Deals Origin built.
    // The repo previously linked healegendcd.vercel.app, which now returns 404.
    live: { label: "healegend.com", href: "https://healegend.com" },
  },
];

// Existing campaign creative (same files as the social media gallery).
const creative = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/work/${n}.jpg`);

const facebookReels = [
  "25756029324096359",
  "3908683929262330",
  "1748698496101244",
  "1611635880140769",
  "1521274316013987",
  "1259853085764298",
  "1578314593251909",
  "754345431082379",
].map(
  (id) =>
    `https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F${id}%2F&show_text=false&width=267&t=0`
);

export default function Work() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="work" className="bg-white py-20 md:py-28 border-t border-black/[0.06]">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-14">
          <div>
            <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">
              Selected work
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-black tracking-tight text-black max-w-2xl">
              Campaigns and websites for real Alexandria businesses
            </h2>
          </div>
          <Link
            href="/#partners"
            className="text-sm font-semibold text-black underline decoration-yellow-500 decoration-2 underline-offset-4 hover:text-yellow-700 shrink-0"
          >
            All client case studies
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {selectedProjects.map((p) => (
            <article
              key={p.client}
              className="group flex flex-col rounded-3xl border border-black/10 bg-white overflow-hidden"
            >
              <Link href={p.primary.href} className="block relative aspect-[2/1] bg-gray-100 overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.imgAlt}
                  fill
                  sizes="(max-width: 768px) 92vw, 540px"
                  className={`${p.imgClass} transition-transform duration-500 group-hover:scale-[1.02]`}
                />
                <span className="absolute top-4 left-4 rounded-full bg-black text-yellow-400 text-xs font-bold uppercase tracking-wider px-3 py-1.5">
                  {p.category}
                </span>
              </Link>

              <div className="flex flex-col flex-1 p-6 md:p-8">
                <h3 className="text-2xl font-black tracking-tight text-black">{p.client}</h3>
                <p className="mt-1 text-sm text-black/55">{p.industry}</p>
                <p className="mt-4 text-base text-black/75 leading-relaxed">{p.summary}</p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Scope of work">
                  {p.scope.map((s) => (
                    <li key={s} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-black/70">
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href={p.primary.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-black hover:text-yellow-700"
                  >
                    {p.primary.label}
                    <ArrowUpRight size={16} aria-hidden />
                  </Link>
                  {p.live && (
                    <a
                      href={p.live.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-black/60 hover:text-black"
                    >
                      Visit {p.live.label}
                      <ArrowUpRight size={16} aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Existing portfolio: campaign creative and production reels */}
      <div className="mt-20 md:mt-24">
        <div className="mx-auto max-w-6xl px-5 md:px-6 mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h3 className="text-xl md:text-2xl font-black tracking-tight text-black whitespace-nowrap">Campaign creative</h3>
          <Link
            href="/services/social-media-management"
            className="text-sm font-semibold text-black/60 hover:text-black shrink-0"
          >
            More in Social Media →
          </Link>
        </div>
        <Swiper
          slidesPerView={1.6}
          spaceBetween={12}
          freeMode
          loop
          speed={7000}
          autoplay={reduceMotion ? false : { delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
          breakpoints={{ 640: { slidesPerView: 3.2, spaceBetween: 16 }, 1024: { slidesPerView: 5.2, spaceBetween: 20 } }}
          modules={[Autoplay, FreeMode]}
          className="work-marquee"
        >
          {creative.map((src, i) => (
            <SwiperSlide key={src}>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-black/[0.06] bg-gray-100">
                <Image
                  src={src}
                  alt={`Client campaign creative ${i + 1} by Deals Origin`}
                  fill
                  sizes="(max-width: 640px) 60vw, (max-width: 1024px) 30vw, 20vw"
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mx-auto max-w-6xl px-5 md:px-6 mt-14 mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h3 className="text-xl md:text-2xl font-black tracking-tight text-black whitespace-nowrap">Media production reels</h3>
          <Link href="/services/media-production" className="text-sm font-semibold text-black/60 hover:text-black shrink-0">
            More in Media Production →
          </Link>
        </div>
        <Swiper
          slidesPerView={2.2}
          spaceBetween={12}
          freeMode
          loop
          speed={8000}
          autoplay={reduceMotion ? false : { delay: 0, disableOnInteraction: false, reverseDirection: true, pauseOnMouseEnter: true }}
          breakpoints={{ 640: { slidesPerView: 4.2, spaceBetween: 16 }, 1024: { slidesPerView: 6.2, spaceBetween: 20 } }}
          modules={[Autoplay, FreeMode]}
          className="work-marquee"
        >
          {facebookReels.map((url, i) => (
            <SwiperSlide key={url}>
              <div className="relative group aspect-[9/16] rounded-2xl overflow-hidden border border-black/[0.06] bg-gray-100">
                <iframe
                  src={url}
                  title={`Deals Origin production reel ${i + 1}`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full pointer-events-none group-hover:pointer-events-auto"
                  style={{ border: "none", overflow: "hidden" }}
                  scrolling="no"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-14 text-center px-5">
          <Link
            href={SITE.quoteHref}
            className="inline-flex items-center justify-center rounded-full bg-black px-7 py-4 text-base font-bold text-yellow-400 hover:bg-yellow-500 hover:text-black transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </div>

      <style jsx global>{`
        .work-marquee .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>
    </section>
  );
}
