import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/config/site";

// Hero visual: real client campaign creative already published on the site
// (social media management gallery + /partners/dr-gamal-alsawah case study).
const HERO_PROJECT = {
  src: "/work/1.jpg",
  client: "Dr. Gamal ElSawah",
  work: "Social media campaign creative",
  caseStudy: "/partners/dr-gamal-alsawah",
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-white pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 lg:pr-4 hero-fade">
          <p className="flex items-center gap-3 text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">
            <span className="h-px w-8 bg-yellow-500" aria-hidden />
            Your Growth Is Our Deal
          </p>

          <h1 className="mt-5 text-[2.5rem] leading-[1.05] sm:text-5xl md:text-6xl lg:text-[3.6rem] font-black tracking-tight text-black">
            Marketing and websites for{" "}
            <span className="bg-[linear-gradient(transparent_64%,rgb(250_204_21/0.65)_64%)] box-decoration-clone">growing businesses</span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-black/70 leading-relaxed max-w-xl">
            We&rsquo;re a strategy-first agency in Alexandria, Egypt. We plan and run
            campaigns, create content, and build websites that help businesses attract
            customers and generate enquiries.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href={SITE.quoteHref}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-yellow-500 px-7 py-4 text-base font-bold text-black hover:bg-black hover:text-yellow-500 transition-colors"
            >
              Request a Quote
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link
              href="/#work"
              className="inline-flex items-center justify-center rounded-full border-2 border-black px-7 py-[14px] text-base font-bold text-black hover:bg-black hover:text-white transition-colors"
            >
              See Our Work
            </Link>
          </div>

          <p className="mt-6 text-sm text-black/50">
            Social media management · Performance marketing · Creative &amp; media
            production · Website design &amp; development
          </p>
        </div>

        <figure className="lg:col-span-5 pr-2.5 md:pr-3 hero-fade hero-fade-delay">
          <Link
            href={HERO_PROJECT.caseStudy}
            className="group block relative mx-auto max-w-md lg:max-w-none"
          >
            <div className="absolute inset-0 rounded-[1.75rem] bg-black translate-x-2.5 translate-y-2.5 md:translate-x-3 md:translate-y-3" aria-hidden />
            <div className="relative aspect-[4/5] rounded-[1.75rem] overflow-hidden border border-black/10 bg-gray-100">
              <Image
                src={HERO_PROJECT.src}
                alt={`${HERO_PROJECT.client} — ${HERO_PROJECT.work} by Deals Origin`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover"
              />
            </div>
          </Link>
          <figcaption className="relative mt-6 md:mt-7 flex items-baseline justify-between gap-4 max-w-md mx-auto lg:max-w-none">
            <span>
              <span className="block text-sm font-bold text-black">{HERO_PROJECT.client}</span>
              <span className="block text-sm text-black/60">{HERO_PROJECT.work}</span>
            </span>
            <Link
              href={HERO_PROJECT.caseStudy}
              className="shrink-0 text-sm font-semibold text-black underline decoration-yellow-500 decoration-2 underline-offset-4 hover:text-yellow-700"
            >
              View case study
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
