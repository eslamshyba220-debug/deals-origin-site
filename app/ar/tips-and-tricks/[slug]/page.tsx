import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { findArticle } from "@/content/articles";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) return { title: "المقال غير موجود" };
  return {
    title: article.ar.title,
    description: article.ar.intro,
    alternates: {
      canonical: `/ar/tips-and-tricks/${slug}`,
      languages: { en: `/tips-and-tricks/${slug}`, ar: `/ar/tips-and-tricks/${slug}` },
    },
    ...(article.approved ? {} : { robots: { index: false } }),
  };
}

export default async function ArabicArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();
  const { title, intro, sections } = article.ar;
  return (
    <div lang="ar" dir="rtl" className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-28 md:px-6 md:pt-36">
        <Link href="/ar/tips-and-tricks" className="inline-flex min-h-11 items-center font-bold text-black/60">→ جميع النصائح والحيل</Link>
        {!article.approved && <p className="mt-4 text-sm font-bold text-yellow-800">مسودة بانتظار الاعتماد</p>}
        <h1 className="mt-7 text-4xl font-black leading-tight md:text-6xl">{title}</h1>
        <p className="mt-6 text-xl leading-8 text-black/65">{intro}</p>
        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-black">{section.title}</h2>
              <p className="mt-3 leading-8 text-black/70">{section.text}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
