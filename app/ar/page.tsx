import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArabicQuoteForm from "./ArabicQuoteForm";
import { SITE, whatsappHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Deals Origin — التسويق وتصميم المواقع في الإسكندرية",
  description: "وكالة تسويق تعتمد على الاستراتيجية في الإسكندرية. نخطط الحملات وننتج المحتوى ونصمم المواقع لدعم نمو الأعمال.",
  alternates: { canonical: "/ar", languages: { en: "/", ar: "/ar" } },
};

const projects = [
  { client: "Dofdaa Pharmacy", line: "محتوى توعوي وحملات عروض", image: "/home/stack/dofdaa.jpg", href: "/partners/dofdaa-pharmacy" },
  { client: "Stylo Stationery", line: "حملة موسمية للمستلزمات المكتبية", image: "/home/stack/stylo.jpg", href: "/partners/stylo-stationary" },
  { client: "Ghareeb Lighting", line: "محتوى بصري للأضاءة والديكور", image: "/home/stack/ghareeb.jpg", href: "/partners/ghareeb-lighting" },
  { client: "Royal Pets", line: "محتوى وحملات لقطاع رعاية الحيوانات", image: "/home/work/royal-pets.jpg", href: "/partners/royal-pets" },
];

const services = [
  { title: "التسويق والاستراتيجية", details: "استراتيجية المحتوى وإدارة منصات التواصل والتسويق بالأداء والحملات الإعلانية.", slug: "social-media-management" },
  { title: "الإبداع والإنتاج", details: "الهوية البصرية، التصوير، إنتاج الفيديو، تغطية الفعاليات والإعلانات الخارجية.", slug: "media-production" },
  { title: "تصميم وتطوير المواقع", details: "مواقع متجاوبة تعرض خدماتك بوضوح وتمنح الزوار طريقاً سهلاً للتواصل.", slug: "website-development" },
  { title: "تطوير التطبيقات", details: "تطبيقات مخصصة للأعمال وتجارب العملاء مبنية على احتياج واضح.", slug: "app-development" },
  { title: "الأنظمة المخصصة وCRM", details: "أنظمة تتبع العملاء والمتابعات واللوحات وسير العمل الداخلي.", slug: "custom-systems-crm" },
];

export default function ArabicHomePage() {
  return (
    <div lang="ar" dir="rtl" className="min-h-screen overflow-x-hidden bg-white pb-24 text-black md:pb-0">
      <Navbar />
      <main>
        <section id="home" className="overflow-hidden bg-[#faf9f6] px-5 pb-16 pt-28 text-center md:px-8 md:pb-24 md:pt-36">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-bold tracking-wide text-yellow-800">نموّك هو هدفنا</p>
            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-black leading-[1.2] tracking-tight sm:text-5xl md:text-7xl">
              تسويق ومواقع إلكترونية لدعم نمو أعمالك
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-black/70 md:text-xl">
              نحن وكالة تسويق تعتمد على الاستراتيجية، مقرّنا الإسكندرية في مصر. نخطط الحملات، ونصنع المحتوى، ونطوّر المواقع لمساعدة الأعمال على جذب العملاء وزيادة الاستفسارات.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#contact" className="inline-flex min-h-12 items-center justify-center rounded-full bg-yellow-400 px-6 py-3 font-bold text-black hover:bg-black hover:text-yellow-400">اطلب عرض سعر</a>
              <a href="#work" className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/20 px-6 py-3 font-bold text-black hover:bg-black hover:text-white">شاهد أعمالنا</a>
            </div>
            <div className="relative mx-auto mt-12 h-[190px] max-w-4xl sm:h-[260px]">
              {projects.slice(0, 3).map((project, index) => (
                <Link
                  key={project.client}
                  href={project.href}
                  className="absolute top-1/2 h-44 w-32 -translate-y-1/2 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:h-60 sm:w-44"
                  style={{ right: `${12 + index * 25}%`, transform: `translateY(-50%) rotate(${(index - 1) * 7}deg)` }}
                >
                  <Image src={project.image} alt={`${project.client} — ${project.line}`} fill sizes="(max-width: 640px) 128px, 176px" className="object-cover" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-28">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-yellow-800">أعمال مختارة</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-black leading-tight md:text-5xl">مشاريع حقيقية لعلامات تجارية متنوعة</h2>
          <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {projects.map((project) => (
              <Link key={project.client} href={project.href} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100">
                  <Image src={project.image} alt={`${project.client}: ${project.line}`} fill sizes="(max-width: 768px) 46vw, 260px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="mt-3 font-bold">{project.client}</h3>
                <p className="mt-1 text-sm leading-relaxed text-black/60">{project.line}</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="services" className="bg-[#f7f6f2] px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-yellow-800">خدماتنا</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-black leading-tight md:text-5xl">استراتيجية واضحة، وإبداع، وتنفيذ متكامل</h2>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {services.map((service) => (
                <article key={service.title} className="rounded-3xl border border-black/10 bg-white p-6 md:p-8">
                  <h3 className="text-xl font-black">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-black/65">{service.details}</p>
                  <Link href={`/ar/services/${service.slug}`} className="mt-5 inline-flex min-h-11 items-center font-bold underline decoration-yellow-500 decoration-2 underline-offset-4">اكتشف المزيد</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-2 md:px-6 md:py-28">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-yellow-800">من نحن</p>
            <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">شريك نموّك من الإسكندرية إلى العالم</h2>
          </div>
          <div>
            <p className="leading-8 text-black/70">
              نبدأ بفهم أهدافك وجمهورك، ثم نبني نطاق عمل مناسباً ونحوّل الخطة إلى حملات ومحتوى ومواقع. نعمل مع عملائنا كشركاء على المدى الطويل، وتُحدّد تكلفة الخدمات وفق احتياجات كل مشروع.
            </p>
            <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center font-semibold underline decoration-yellow-500 decoration-2 underline-offset-4">{SITE.location}</a>
          </div>
        </section>

        <section className="bg-black px-5 py-12 text-white md:px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-yellow-400">قريباً في المتجر</p>
              <h2 className="mt-2 text-2xl font-black">Cleaning Business Profit Tracker</h2>
              <p className="mt-2 text-white/65">49 دولاراً أمريكياً · المعاينة قريباً، ويمكنك الاستفسار الآن</p>
            </div>
            <Link href="/ar/shop/cleaning-business-profit-tracker" className="inline-flex min-h-12 items-center rounded-full bg-yellow-400 px-6 py-3 font-bold text-black">اعرف المزيد</Link>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-28">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-yellow-800">اطلب عرض سعر</p>
              <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">أخبرنا عن مشروعك وما تريد تحقيقه</h2>
              <p className="mt-4 leading-relaxed text-black/65">شاركنا وسيلة للتواصل ونوع الخدمة ووصفاً مختصراً للمشروع. سنساعدك في تحديد الخطوة التالية.</p>
              <a href={whatsappHref("مرحباً Deals Origin، أود الاستفسار عن خدمات الوكالة.")} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center rounded-full border border-[#25D366] px-5 py-3 font-bold">تواصل عبر واتساب</a>
            </div>
            <ArabicQuoteForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
