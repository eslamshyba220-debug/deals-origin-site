import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About Deals Origin",
  description: "Meet Deals Origin, a strategy-first marketing agency in Alexandria, Egypt.",
  alternates: { canonical: "/about", languages: { en: "/about" } },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="pt-16"><About /></main>
      <Footer />
    </div>
  );
}
