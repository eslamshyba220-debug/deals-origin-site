"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import { SITE } from "@/config/site";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay";

/*
 * Portfolio grid: one tile per client, across industries and formats.
 * Deliverables are taken from each client's case study or the service page
 * the image already appears on.
 */
const portfolio = [
  {
    client: "Farshaa",
    industry: "Bed linen brand",
    delivered: "Product shoot & social content",
    img: "/home/stack/farshaa.jpg",
    href: "/partners/forsha-academy",
  },
  {
    client: "Ghareeb Lighting",
    industry: "Lighting & home decor",
    delivered: "Campaign creative",
    img: "/home/stack/ghareeb.jpg",
    href: "/partners/ghareeb-lighting",
  },
  {
    client: "EISNO Mesotherapy Workshop",
    industry: "Medical training event",
    delivered: "Event photography & coverage",
    img: "/home/work/eisno-workshop.jpg",
    href: "/services/event-production-coverage",
  },
  {
    client: "Stylo Stationery",
    industry: "Retail & stationery",
    delivered: "Seasonal campaign post",
    img: "/home/stack/stylo.jpg",
    href: "/partners/stylo-stationary",
  },
  {
    client: "Dr. Gamal ElSawah",
    industry: "Primary care consultant",
    delivered: "Awareness campaign creative",
    img: "/home/work/gamal-elsawah.jpg",
    href: "/partners/dr-gamal-alsawah",
  },
  {
    client: "EndoEgypt 2025",
    industry: "International medical congress",
    delivered: "Event photography & coverage",
    img: "/home/work/endoegypt-congress.jpg",
    href: "/services/event-production-coverage",
  },
  {
    client: "Royal Pets",
    industry: "Pet care",
    delivered: "Product campaign creative",
    img: "/home/work/royal-pets.jpg",
    href: "/partners/royal-pets",
  },
  {
    client: "El Maliwany Home Decor",
    industry: "Home decor retail",
    delivered: "Outdoor advertising",
    img: "/home/stack/elmaliwany-outdoor.jpg",
    href: "/services/outdoor-advertising",
  },
];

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

/** Portfolio grid and reels, shown on /work below the selected projects and case studies. */
export default function Work() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="bg-white py-16 md:py-24 border-t border-black/[0.06]">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        {/* Portfolio grid: one tile per client */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-black">More from our portfolio</h2>
          <p className="text-sm text-black/55">Campaign creative, shoots, events and outdoor</p>
        </div>
        <nav aria-label="Browse work by service" className="mb-8 flex flex-wrap gap-2">
          {[
            ["Marketing", "/services/performance-marketing"],
            ["Websites", "/services/website-development"],
            ["Billboards", "/services/outdoor-advertising"],
            ["Printing", "/services/printing-production"],
            ["Events", "/services/event-production-coverage"],
          ].map(([label, href]) => (
            <Link key={label} href={href} className="inline-flex min-h-11 items-center rounded-full border border-black/15 px-4 text-sm font-bold hover:border-black">
              {label}
            </Link>
          ))}
        </nav>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
          {portfolio.map((p) => (
            <li key={p.client}>
              <Link href={p.href} className="group block">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-black/[0.06] bg-gray-100">
                  <Image
                    src={p.img}
                    alt={`${p.client}: ${p.delivered.toLowerCase()} by Deals Origin`}
                    fill
                    sizes="(max-width: 1024px) 46vw, 264px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-[15px] md:text-base font-bold leading-snug text-black group-hover:text-yellow-700">
                  {p.client}
                </p>
                <p className="mt-0.5 text-[13px] md:text-sm text-black/70 leading-snug">{p.delivered}</p>
                <p className="mt-0.5 text-xs text-black/45">{p.industry}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Existing reels: Facebook embeds of media production work */}
      <div className="mt-16 md:mt-20">
        <div className="mx-auto max-w-6xl px-5 md:px-6 mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-black">Reels we produced</h2>
          <Link
            href="/services/media-production"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-black/60 hover:text-black shrink-0"
          >
            More in Media Production →
          </Link>
        </div>
        <Swiper
          slidesPerView={2.2}
          spaceBetween={12}
          freeMode
          loop
          speed={8000}
          autoplay={reduceMotion !== false ? false : { delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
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
              className="absolute inset-0 w-full h-full"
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
