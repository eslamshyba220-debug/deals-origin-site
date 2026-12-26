import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaptionedGallery from "@/components/CaptionedGallery";
import { billboards } from "@/content/billboards";
import { printWork } from "@/content/print-work";

type Service = {
  title: string;
  audience: string;
  description: string;
  deliverables: string[];
  process: string;
  image: string;
  alt: string;
};

const services: Record<string, Service> = {
  "social-media-management": {
    title: "إدارة مواقع التواصل الاجتماعي",
    audience: "للأعمال التي تحتاج إلى حضور منتظم وواضح على المنصات الاجتماعية.",
    description: "نربط خطة المحتوى بأهداف نشاطك والجمهور الذي تريد الوصول إليه، ثم نتولى التخطيط والتنفيذ والمتابعة.",
    deliverables: ["استراتيجية وخطة محتوى", "تصميم المنشورات وإنتاج الفيديو القصير", "كتابة النصوص وجدولة النشر", "متابعة الأداء وتحسين الخطة"],
    process: "نبدأ بفهم نشاطك وأهدافك، ونعتمد نطاق العمل والتقويم الشهري، ثم ننتج المحتوى ونراجعه معك قبل النشر.",
    image: "/home/stack/dofdaa.jpg",
    alt: "حملة محتوى لصيدلية دوفدع",
  },
  "performance-marketing": {
    title: "التسويق بالأداء والإعلانات",
    audience: "للأعمال التي تريد الوصول إلى الجمهور المناسب من خلال حملات إعلانية مدفوعة.",
    description: "نخطط الإعلانات ونجهز المواد الإبداعية ونراقب أداء الحملة وفق الأهداف والميزانية المعتمدة.",
    deliverables: ["تخطيط الحملة وإعدادها", "تحديد الجمهور والرسائل", "إنتاج النصوص والمواد الإعلانية", "متابعة الأداء وتعديلات التحسين"],
    process: "نراجع أهدافك والعرض والجمهور، ثم نقترح نطاقاً وميزانية للحملة، ونتفق على مؤشرات المتابعة قبل الإطلاق.",
    image: "/services/performance-marketing/1.jpg",
    alt: "عينة من أعمال التسويق بالأداء",
  },
  "branding-creative-direction": {
    title: "الهوية والتوجيه الإبداعي",
    audience: "للشركات التي تطلق علامة جديدة أو تحتاج إلى توحيد مظهرها ورسائلها.",
    description: "نساعد على بناء اتجاه بصري ورسائل متناسقة تعكس شخصية العلامة عبر نقاط التواصل المختلفة.",
    deliverables: ["تحديد الاتجاه الإبداعي", "مبادئ الهوية البصرية", "نبرة الكتابة والرسائل", "إرشادات استخدام الهوية"],
    process: "نبدأ بمراجعة نشاطك والجمهور والمنافسين، ثم نطور اتجاهات إبداعية ونعتمد ما يناسب أهداف العلامة.",
    image: "/services/branding-creative-direction/1.jpg",
    alt: "عينة من أعمال الهوية والتوجيه الإبداعي",
  },
  "media-production": {
    title: "الإنتاج الإعلامي",
    audience: "للشركات التي تحتاج إلى صور وفيديو أصلي لحملاتها وقنواتها الرقمية.",
    description: "نخطط وننتج مواد مرئية تناسب هوية العلامة واستخدامها على المنصات المختلفة.",
    deliverables: ["تصوير المنتجات ونمط الحياة", "إنتاج الفيديو التجاري", "التصوير والمونتاج", "نسخ مناسبة للمنصات الرقمية"],
    process: "نحدد الفكرة والاستخدام والمواقع والجدول، ثم ننتج المادة ونسلم النسخ المتفق عليها.",
    image: "/home/work/eisno-workshop.jpg",
    alt: "تغطية مصورة لورشة EISNO",
  },
  "event-production-coverage": {
    title: "إنتاج الفعاليات وتغطيتها",
    audience: "للشركات والمنظمين الذين يحتاجون إلى دعم الإنتاج وتوثيق فعالياتهم.",
    description: "نساعد في تنظيم جوانب الإنتاج وتغطية الحدث بصور وفيديو صالحين للاستخدام في المحتوى.",
    deliverables: ["تنسيق الإنتاج في الموقع", "تصوير فوتوغرافي وفيديو", "مقاطع قصيرة وملخصات", "محتوى خلف الكواليس"],
    process: "نراجع برنامج الفعالية ومتطلبات التغطية، ونحدد فريق العمل والتسليمات، ثم ننفذ التغطية ونسلم المواد.",
    image: "/home/work/endoegypt-congress.jpg",
    alt: "تغطية مؤتمر EndoEgypt 2025",
  },
  "outdoor-advertising": {
    title: "الإعلانات الخارجية",
    audience: "للأعمال التي تريد الظهور عبر اللوحات والمساحات الإعلانية الخارجية.",
    description: "ننسق تخطيط الحملة واتجاهها الإبداعي ومواضع الإعلان وفق السوق والهدف.",
    deliverables: ["تخطيط المواقع", "توجيه التصميم الإبداعي", "تنسيق تنفيذ الحملة", "متابعة متطلبات الإنتاج"],
    process: "نحدد الجمهور والموقع والمدة، ثم نعد التصميم وننسق التنفيذ ضمن نطاق معتمد.",
    image: "/home/stack/elmaliwany-outdoor.jpg",
    alt: "إعلان خارجي لأعمال الديكور المنزلي",
  },
  "printing-production": {
    title: "الطباعة والإنتاج",
    audience: "للشركات التي تحتاج إلى مواد مطبوعة متناسقة مع هوية علامتها.",
    description: "ننسق إنتاج المطبوعات التجارية مع مراعاة الاستخدام والهوية وجودة التسليم.",
    deliverables: ["كتيبات ومنشورات", "بطاقات ومواد تعريفية", "تغليف ومطبوعات للعلامة", "متابعة الإنتاج"],
    process: "نراجع نوع المادة والكمية والاستخدام، ثم نحدد المواصفات والجدول ونعتمد النسخة قبل الطباعة.",
    image: "/services/branding-creative-direction/2.jpg",
    alt: "عينة من مواد العلامة المطبوعة",
  },
  "website-development": {
    title: "تصميم وتطوير المواقع",
    audience: "للشركات التي تحتاج إلى موقع واضح وسهل الاستخدام يعرض خدماتها ويستقبل الاستفسارات.",
    description: "نصمم ونطور مواقع متجاوبة تعكس هوية عملك وتعرض المعلومات الأساسية بوضوح.",
    deliverables: ["تصميم تجربة وصفحات الموقع", "تطوير متجاوب", "تنظيم المحتوى", "إعدادات أساسية لمحركات البحث", "تحسين الأداء"],
    process: "نحدد الجمهور والصفحات والوظائف المطلوبة، ثم نشارك التصميم، ونعتمد المحتوى، ونبني الموقع ونتحقق منه قبل الإطلاق.",
    image: "/services/website-development/web-1.jpg",
    alt: "لقطة شاشة لموقع Healegend Center",
  },
  "app-development": {
    title: "تطوير التطبيقات",
    audience: "للشركات التي تحتاج إلى تطبيق مخصص لعملائها أو لفريق عملها.",
    description: "نصمم ونطور تطبيقات للعملاء مثل الحجز والطلبات والحسابات، وتطبيقات للموظفين لإدارة العمل اليومي.",
    deliverables: ["تحليل فكرة التطبيق ونطاقه", "تصميم واجهات وتجربة الاستخدام", "تطوير التطبيق وربطه بالأنظمة الأخرى", "الاختبار ودعم الإطلاق"],
    process: "نراجع المنصة والمستخدمين وسيناريو الاستخدام والأهداف، ثم نقترح النطاق وخطة التنفيذ ونحدد التكلفة بعد تأكيد المتطلبات.",
    image: "/mylogo.png",
    alt: "تطوير تطبيقات مخصصة من Deals Origin",
  },
  "custom-systems-crm": {
    title: "الأنظمة المخصصة وتطوير أنظمة إدارة العملاء",
    audience: "للشركات التي تحتاج إلى تتبع العملاء والمتابعات والتقارير وسير عمل داخلي واضح.",
    description: "نطوّر أنظمة إدارة علاقات العملاء ولوحات التحكم وسير العمل بما يناسب فريقك، من تتبع العملاء المحتملين والمتابعات إلى التقارير التشغيلية.",
    deliverables: ["أنظمة تتبع العملاء المحتملين والمتابعات", "لوحات متابعة وتقارير", "صلاحيات وسير عمل مخصص", "ربط الأنظمة والتكاملات", "أتمتة إجراءات داخلية عملية"],
    process: "نرسم رحلة العمل والبيانات والأدوار أولاً، ثم نحدد النسخة العملية ونبنيها ونراجعها مع فريقك.",
    image: "/mylogo.png",
    alt: "أنظمة مخصصة ولوحات تحكم من Deals Origin",
  },
};

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: "الخدمة غير موجودة" };
  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: `/ar/services/${slug}`,
      languages: { en: `/services/${slug}`, ar: `/ar/services/${slug}` },
    },
  };
}

export default async function ArabicServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = services[slug];
  if (!service) notFound();

  return (
    <div lang="ar" dir="rtl" className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-6 md:pt-36">
        <Link href="/ar#services" className="inline-flex min-h-11 items-center font-bold text-black/60">العودة إلى الخدمات</Link>
        <div className="mt-7 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl bg-gray-100 sm:min-h-[420px]">
            <Image src={service.image} alt={service.alt} fill priority sizes="(max-width: 1024px) 92vw, 560px" className={service.image === "/mylogo.png" ? "object-contain p-20" : "object-cover"} />
          </div>
          <div>
            <p className="text-sm font-bold text-yellow-800">خدمة مخصصة حسب احتياجك</p>
            <h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">{service.title}</h1>
            <p className="mt-5 text-lg leading-8 text-black/70">{service.description}</p>
            <p className="mt-5 text-sm font-bold">لمن تناسب؟</p>
            <p className="mt-2 leading-7 text-black/65">{service.audience}</p>
            <Link href={`/ar?service=${encodeURIComponent(slug)}#contact`} className="mt-7 inline-flex min-h-12 items-center rounded-full bg-yellow-400 px-6 py-3 font-bold hover:bg-black hover:text-yellow-400">
              اطلب عرض سعر لهذه الخدمة
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <section className="rounded-3xl bg-[#f7f6f2] p-7 md:p-9">
            <h2 className="text-2xl font-black">ما الذي نقدمه؟</h2>
            <ul className="mt-5 space-y-3">
              {service.deliverables.map((item) => <li key={item} className="flex gap-3 leading-7"><span className="text-yellow-700" aria-hidden>•</span>{item}</li>)}
            </ul>
          </section>
          <section className="rounded-3xl bg-black p-7 text-white md:p-9">
            <h2 className="text-2xl font-black text-yellow-400">كيف نعمل؟</h2>
            <p className="mt-5 leading-8 text-white/75">{service.process}</p>
            <p className="mt-4 text-sm leading-7 text-white/55">نحدد السعر بعد فهم نطاق المشروع والاحتياجات.</p>
          </section>
        </div>
        {slug === "outdoor-advertising" && (
          <section className="mt-16">
            <h2 className="mb-8 text-3xl font-black md:text-4xl">لوحاتنا الإعلانية</h2>
            <CaptionedGallery items={billboards} lang="ar" />
          </section>
        )}
        {slug === "printing-production" && printWork.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-8 text-3xl font-black md:text-4xl">أعمالنا المطبوعة</h2>
            <CaptionedGallery items={printWork} lang="ar" />
          </section>
        )}
        {slug === "event-production-coverage" && (
          <section id="ushers" className="mt-12 scroll-mt-24 rounded-3xl bg-[#f7f6f2] p-7 md:p-10">
            <p className="text-sm font-bold text-yellow-800">فريق استقبال الضيوف</p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">دعم يسهّل تجربة الضيوف في الفعالية.</h2>
            <p className="mt-4 max-w-3xl leading-8 text-black/65">يستقبل فريقنا ضيوفك ويدعم التسجيل ويرشد الحضور داخل الموقع وفق خطة فعاليتك.</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
              {["استقبال الضيوف", "دعم التسجيل", "الإرشاد داخل الموقع"].map((item) => (
                <span key={item} className="rounded-full border border-black/15 bg-white px-4 py-2">{item}</span>
              ))}
            </div>
            <Link href="/ar?service=event-ushers#contact" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-yellow-400 px-6 py-3 font-bold">
              اطلب فريق الاستقبال
            </Link>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
