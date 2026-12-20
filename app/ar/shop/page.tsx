import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "متجر Deals Origin",
  description: "أدوات رقمية من Deals Origin. استفسر عن متتبع أرباح شركة التنظيف بسعر 49 دولاراً أمريكياً.",
  alternates: { canonical: "/ar/shop", languages: { en: "/shop", ar: "/ar/shop" } },
};

export default function ArabicShopPage() {
  return (
    <div lang="ar" dir="rtl" className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-6 md:pt-36">
        <p className="text-sm font-bold text-yellow-800">متجر Deals Origin</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight md:text-6xl">أدوات عملية تناسب عملك.</h1>
        <p className="mt-5 max-w-2xl leading-8 text-black/65">المنتجات الرقمية قيد التجهيز. يمكنك الاستفسار عن المنتج الأول بينما نتحقق من الملف والمعاينة.</p>
        <article className="mt-10 rounded-3xl border border-black/10 bg-[#f7f6f2] p-7 md:p-10">
          <p className="text-xs font-bold text-black/50">الإصدار الأول · الاستفسار متاح</p>
          <h2 className="mt-3 text-3xl font-black" dir="ltr">Cleaning Business Profit Tracker</h2>
          <p className="mt-4 text-2xl font-bold" dir="ltr">$49 USD</p>
          <p className="mt-4 max-w-2xl leading-7 text-black/65">ملف المنتج غير موجود ضمن الملفات المتاحة حالياً. لذلك نؤجل عرض المعاينة وتفاصيل المزايا حتى نراجع الملف الأصلي.</p>
          <Link href="/ar/shop/cleaning-business-profit-tracker" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-black px-6 py-3 font-bold text-white">تفاصيل المنتج</Link>
        </article>
        <p className="mt-7 text-sm leading-7 text-black/55">الشراء والدفع والتسليم الرقمي غير متاحين حالياً. سنوضح طريقة الشراء مباشرةً قبل تأكيد أي طلب.</p>
      </main>
      <Footer />
    </div>
  );
}
