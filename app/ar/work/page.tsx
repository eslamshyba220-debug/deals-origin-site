import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SelectedWork from "@/components/SelectedWork";
import CaseStudyIndex from "@/components/CaseStudyIndex";

export const metadata: Metadata = {
  title: "أعمالنا",
  description: "حملات ومحتوى ومواقع وفعاليات وإعلانات خارجية نفذتها Deals Origin لعملاء في قطاعات مختلفة.",
  alternates: { canonical: "/ar/work", languages: { en: "/work", ar: "/ar/work" } },
};

export default function ArabicWorkPage() {
  return (
    <div lang="ar" dir="rtl" className="min-h-screen overflow-x-hidden bg-white text-black">
      <Navbar />
      <main className="pt-16">
        <SelectedWork lang="ar" asPage />
        <CaseStudyIndex lang="ar" />
      </main>
      <Footer />
    </div>
  );
}
