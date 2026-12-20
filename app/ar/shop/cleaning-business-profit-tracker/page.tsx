import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE, whatsappHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Cleaning Business Profit Tracker — 49 دولاراً",
  description: "استفسر عن متتبع أرباح شركة التنظيف من Deals Origin. الدفع والشراء الإلكتروني غير متاحين حالياً.",
  alternates: {
    canonical: "/ar/shop/cleaning-business-profit-tracker",
    languages: {
      en: "/shop/cleaning-business-profit-tracker",
      ar: "/ar/shop/cleaning-business-profit-tracker",
    },
  },
};

const productName = "Cleaning Business Profit Tracker";
const message = `مرحباً Deals Origin، أود الاستفسار عن ${productName} بسعر 49 دولاراً أمريكياً.`;

const faq = [
  ["هل يمكنني الشراء مباشرةً من الموقع؟", "ليس بعد. لم يتم تفعيل الدفع أو التسليم الرقمي. تواصل معنا لنتفق على طريقة الشراء المتاحة."],
  ["ما الذي يتضمنه الملف وما البرنامج المطلوب؟", "لم نستلم ملف المنتج لمراجعته، لذلك لم نؤكد محتوياته أو توافقه مع البرامج."],
  ["هل يمكنني مشاهدة عينة قبل الشراء؟", "المعاينة ببيانات تجريبية ستُضاف بعد استلام الملف ومراجعته واعتمادها."],
];

export default function ArabicCleaningTrackerPage() {
  return (
    <div lang="ar" dir="rtl" className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-6 md:pt-36">
        <Link href="/ar/shop" className="inline-flex min-h-11 items-center font-bold text-black/65">العودة إلى المتجر</Link>
        <div className="mt-7 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-dashed border-black/20 bg-[#f7f6f2] p-8 text-center">
            <p className="max-w-sm text-lg font-semibold leading-8 text-black/70">المعاينة قيد التجهيز. ملف جدول البيانات غير موجود ضمن الملفات التي تسلمناها.</p>
          </div>
          <div>
            <p className="text-sm font-bold text-yellow-800">منتج رقمي · الاستفسار متاح</p>
            <h1 className="mt-4 text-4xl font-black leading-tight" dir="ltr">Cleaning Business Profit Tracker</h1>
            <p className="mt-5 text-3xl font-black" dir="ltr">$49 <span className="text-lg text-black/55">USD</span></p>
            <p className="mt-5 leading-8 text-black/70">نحتاج إلى الملف الأصلي للتحقق من الفئة المستفيدة، والبيانات التي يتتبعها، والتبويبات والملفات المرفقة، والبرامج المتوافقة. لن نعرض تفاصيل غير مؤكدة.</p>
            <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-bold text-black hover:bg-black hover:text-yellow-400">
              <MessageCircle size={18} aria-hidden />
              استفسر عن المنتج
            </a>
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${productName}`)}&body=${encodeURIComponent(message)}`} className="mt-4 block min-h-11 font-semibold underline decoration-yellow-500 decoration-2 underline-offset-4">أرسل استفسارك عبر البريد</a>
            <p className="mt-5 text-sm leading-7 text-black/55">لا يتوفر الدفع أو الشراء الإلكتروني حالياً. سنؤكد السعر والتسليم والشروط قبل استلام أي طلب.</p>
          </div>
        </div>
        <section className="mt-20 border-t border-black/10 pt-12">
          <h2 className="text-3xl font-black">الأسئلة الشائعة</h2>
          <dl className="mt-7 divide-y divide-black/10">
            {faq.map(([question, answer]) => <div key={question} className="py-6"><dt className="font-bold">{question}</dt><dd className="mt-2 leading-7 text-black/65">{answer}</dd></div>)}
          </dl>
        </section>
      </main>
      <Footer />
    </div>
  );
}
