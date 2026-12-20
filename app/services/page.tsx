import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Services = dynamic(() => import("@/components/sections/Services"), { ssr: true });

export const metadata: Metadata = {
  title: "Marketing and Website Services",
  description: "Explore strategy, marketing, creative production, and website design and development services from Deals Origin.",
  alternates: { canonical: "/services", languages: { en: "/services" } },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="pt-16"><Services /></main>
      <Footer />
    </div>
  );
}
