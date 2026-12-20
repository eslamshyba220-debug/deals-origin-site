import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { whatsappHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Shop",
  description: "Practical digital tools from Deals Origin. Enquire about the Cleaning Business Profit Tracker.",
  alternates: {
    canonical: "/shop",
    languages: { en: "/shop", ar: "/ar/shop" },
  },
};

const productHref = "/shop/cleaning-business-profit-tracker";

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-6 md:pt-36">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">Deals Origin shop</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
          Tools made for the work you do.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-black/65">
          Digital products are in preparation. Ask us about the first release while we finish verifying its preview and file details.
        </p>

        <article className="mt-12 grid overflow-hidden rounded-3xl border border-black/10 bg-[#f7f6f2] md:grid-cols-2">
          <div className="flex min-h-72 items-center justify-center bg-[#e8e4da] p-8 text-center">
            <p className="max-w-xs text-xl font-bold leading-relaxed text-black/60">
              Product preview pending review of the tracker workbook
            </p>
          </div>
          <div className="flex flex-col items-start p-7 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-black/50">First release · enquire now</p>
            <h2 className="mt-3 text-3xl font-black leading-tight">Cleaning Business Profit Tracker</h2>
            <p className="mt-4 text-2xl font-bold">$49 <span className="text-base font-semibold text-black/55">USD</span></p>
            <p className="mt-4 text-sm leading-relaxed text-black/65">
              The product file is not included in the repository yet. We&rsquo;re holding the workbook preview and feature list until we can verify them against the actual tracker.
            </p>
            <Link href={productHref} className="mt-7 inline-flex min-h-12 items-center rounded-full bg-black px-6 py-3 font-bold text-white transition-colors hover:bg-yellow-400 hover:text-black">
              View product details
            </Link>
            <a href={whatsappHref("Hello Deals Origin, I want to ask about the Cleaning Business Profit Tracker.")} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-bold underline decoration-yellow-500 decoration-2 underline-offset-4">
              Enquire on WhatsApp
            </a>
          </div>
        </article>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-black/55">
          Checkout and digital delivery are not active. We&rsquo;ll confirm the purchase process directly before any payment is requested.
        </p>
      </main>
      <Footer />
    </div>
  );
}
