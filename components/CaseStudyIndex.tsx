import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/content/case-studies";

const copy = {
  en: { eyebrow: "Case studies", heading: "Every client case study", englishOnly: "" },
  ar: { eyebrow: "دراسات الحالة", heading: "كل دراسات الحالة لعملائنا", englishOnly: "بالإنجليزية" },
};

export default function CaseStudyIndex({ lang }: { lang: "en" | "ar" }) {
  const t = copy[lang];
  return (
    <section className="border-t border-black/[0.06] bg-[#f7f6f2] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <p className={`text-sm font-bold text-yellow-800 ${lang === "en" ? "uppercase tracking-[0.2em]" : ""}`}>{t.eyebrow}</p>
        <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight md:text-4xl">{t.heading}</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {caseStudies.map((study) => {
            const arabicPage = lang === "ar" && study.hasArabic;
            const href = arabicPage ? `/ar/partners/${study.slug}` : `/partners/${study.slug}`;
            return (
              <li key={study.slug}>
                <Link href={href} className="group block" hrefLang={lang === "ar" && !arabicPage ? "en" : undefined}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-black/[0.06] bg-white">
                    <Image
                      src={study.cover}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 46vw, (max-width: 1024px) 30vw, 264px"
                      className="object-cover transition-transform duration-500 motion-reduce:transition-none md:group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-2.5 font-bold leading-snug group-hover:text-yellow-800">{study.name[lang]}</p>
                  {lang === "ar" && !arabicPage && <p className="text-xs text-black/50">{t.englishOnly}</p>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
