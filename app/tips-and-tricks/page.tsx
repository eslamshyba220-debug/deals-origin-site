import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { articles } from "@/content/articles";

export const metadata: Metadata = {
  title: "Tips & Tricks",
  description: "Practical guidance from Deals Origin for printing, website briefs, and event staffing.",
  alternates: { canonical: "/tips-and-tricks", languages: { en: "/tips-and-tricks", ar: "/ar/tips-and-tricks" } },
};

export default function TipsPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-6 md:pt-36">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">Tips & Tricks</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">Useful guidance for better project decisions.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-black/65">Short, practical notes for preparing production files, briefs, and event teams.</p>
        {articles.length === 0 && <p className="mt-12 text-lg font-bold">Our first articles are on the way.</p>}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {articles.map(({ slug, approved, en }) => (
            <Link key={slug} href={`/tips-and-tricks/${slug}`} className="rounded-3xl border border-black/10 p-7 transition-shadow hover:shadow-xl">
              {!approved && <p className="mb-3 text-sm font-bold text-yellow-800">Draft, awaiting approval</p>}
              <h2 className="text-2xl font-black leading-tight">{en.title}</h2>
              <p className="mt-4 leading-7 text-black/65">{en.summary}</p>
              <span className="mt-6 inline-flex font-bold underline decoration-yellow-500 decoration-2 underline-offset-4">Read article</span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
