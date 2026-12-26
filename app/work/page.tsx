import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SelectedWork from "@/components/SelectedWork";
import CaseStudyIndex from "@/components/CaseStudyIndex";

const Work = dynamic(() => import("@/components/sections/Work"), { ssr: true });

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Campaigns, content, and websites delivered by Deals Origin for businesses across different industries.",
  alternates: { canonical: "/work", languages: { en: "/work", ar: "/ar/work" } },
};

export default function WorkPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-black">
      <Navbar />
      <main className="pt-16">
        <SelectedWork lang="en" asPage />
        <CaseStudyIndex lang="en" />
        <Work />
      </main>
      <Footer />
    </div>
  );
}
