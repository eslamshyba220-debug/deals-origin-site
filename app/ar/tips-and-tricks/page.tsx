import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { articles } from "@/content/articles";

export const metadata: Metadata = {
  title: "نصائح وحيل",
  description: "إرشادات عملية من Deals Origin لتجهيز ملفات الطباعة وملخصات المواقع وفرق الفعاليات.",
  alternates: { canonical: "/ar/tips-and-tricks", languages: { en: "/tips-and-tricks", ar: "/ar/tips-and-tricks" } },
};

export default function ArabicTipsPage() {
  return (
    <div lang="ar" dir="rtl" className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-6 md:pt-36">
        <p className="text-sm font-bold text-yellow-800">نصائح وحيل</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight md:text-6xl">إرشادات عملية لقرارات أفضل في مشروعك.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-black/65">ملاحظات قصيرة لتجهيز ملفات الطباعة وملخصات المواقع وفرق الفعاليات.</p>
        {articles.length === 0 && <p className="mt-12 text-lg font-bold">مقالاتنا الأولى قريباً.</p>}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {articles.map(({ slug, approved, ar }) => (
            <Link key={slug} href={`/ar/tips-and-tricks/${slug}`} className="rounded-3xl border border-black/10 p-7 transition-shadow hover:shadow-xl">
              {!approved && <p className="mb-3 text-sm font-bold text-yellow-800">مسودة بانتظار الاعتماد</p>}
              <h2 className="text-2xl font-black leading-tight">{ar.title}</h2>
              <p className="mt-4 leading-7 text-black/65">{ar.summary}</p>
              <span className="mt-6 inline-flex font-bold underline decoration-yellow-500 decoration-2 underline-offset-4">اقرأ المقال</span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
