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
      <Contact />
      <Footer />
    </div>
  );
}
