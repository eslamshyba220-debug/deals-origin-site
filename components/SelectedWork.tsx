import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { selectedWork } from "@/content/selected-work";

const copy = {
  en: {
    eyebrow: "Selected work",
    heading: "Real work for real businesses",
    view: "View project",
    all: "View All Work",
    allHref: "/work",
  },
  ar: {
    eyebrow: "أعمال مختارة",
    heading: "أعمال حقيقية لعلامات تجارية حقيقية",
    view: "شاهد المشروع",
    all: "شاهد كل الأعمال",
    allHref: "/ar/work",
  },
};

/**
 * Image-led cards for the strongest projects (content/selected-work.ts).
 * On /work the heading becomes the page's h1 and the "View All Work" action is hidden.
 */
export default function SelectedWork({
  lang,
  asPage = false,
}: {
  lang: "en" | "ar";
  asPage?: boolean;
}) {
  const t = copy[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const Heading = asPage ? "h1" : "h2";
  const CardHeading = asPage ? "h2" : "h3";

  return (
    <section
      id={asPage ? undefined : "work"}
      className="scroll-mt-20 border-t border-black/[0.06] bg-white py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <p className={`text-sm font-bold text-yellow-800 ${lang === "en" ? "uppercase tracking-[0.2em]" : ""}`}>
          {t.eyebrow}
        </p>
        <Heading className="mt-3 max-w-3xl text-3xl font-black leading-tight tracking-tight text-black md:text-5xl">
          {t.heading}
        </Heading>

        <ul className="mt-8 grid gap-x-6 gap-y-10 md:mt-12 md:grid-cols-2 md:gap-y-12">
          {selectedWork.map((project) => (
            <li key={project.image}>
              <Link href={project.href[lang]} className="group block rounded-3xl outline-offset-4">
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-3xl border border-black/[0.06] ${project.frame ?? "bg-gray-100"}`}
                >
                  <Image
                    src={project.image}
                    alt={project.alt[lang]}
                    fill
                    sizes="(max-width: 768px) 92vw, 560px"
                    className={`${project.imageClass} transition-transform duration-700 ease-out motion-reduce:transition-none md:group-hover:scale-[1.03]`}
                  />
                </div>
                <p className="mt-4 text-sm font-bold text-yellow-800">{project.service[lang]}</p>
                <CardHeading className="mt-1 text-2xl font-black leading-tight tracking-tight text-black">
                  {project.name[lang]}
                </CardHeading>
                <p className="mt-2 leading-relaxed text-black/65">{project.line[lang]}</p>
                <span className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-black underline decoration-yellow-500 decoration-2 underline-offset-4 group-hover:text-yellow-800">
                  {t.view}
                  <Arrow size={16} aria-hidden className="transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {!asPage && (
          <div className="mt-12 flex justify-center md:mt-14">
            <Link
              href={t.allHref}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-black px-7 py-3.5 text-base font-bold text-yellow-400 transition-colors hover:bg-yellow-500 hover:text-black sm:w-auto"
            >
              {t.all}
              <Arrow size={18} aria-hidden />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
