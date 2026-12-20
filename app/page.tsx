import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";

const Work = dynamic(() => import("@/components/sections/Work"), { ssr: true });
const Services = dynamic(() => import("@/components/sections/Services"), { ssr: true });
const Partners = dynamic(() => import("@/components/sections/Partners"), { ssr: true });
const About = dynamic(() => import("@/components/sections/About"), { ssr: true });
const Contact = dynamic(() => import("@/components/sections/Contact"), { ssr: true });

export const metadata: Metadata = {
  title: { absolute: "Deals Origin — Marketing & Websites in Alexandria, Egypt" },
  description:
    "Strategy-first marketing agency in Alexandria, Egypt. We plan campaigns, create content, and build websites that help businesses attract customers and generate enquiries.",
  alternates: {
    canonical: "/",
    languages: { en: "/", ar: "/ar" },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black selection:bg-yellow-400 selection:text-black overflow-x-hidden pb-24 md:pb-0">
      <Navbar />
      <Hero />
      <Work />
      <Services />
      <Partners />
      <About />
      <section id="shop" className="bg-black py-16 text-white md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center md:px-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-yellow-400">Deals Origin shop</p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">Cleaning Business Profit Tracker</h2>
            <p className="mt-2 text-sm text-white/65">$49 USD · Enquire now; preview and workbook details pending file review.</p>
          </div>
          <a
            href="/shop/cleaning-business-profit-tracker"
            className="inline-flex min-h-12 items-center rounded-full bg-yellow-400 px-6 py-3 font-bold text-black hover:bg-white transition-colors"
          >
            View the tracker
          </a>
        </div>
      </section>
      <Contact />
      <Footer />
    </div>
  );
}
