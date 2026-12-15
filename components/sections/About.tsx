import Link from "next/link";
import { SITE } from "@/config/site";

const principles = [
  { t: "Strategy first", d: "Every campaign and website starts with your goals, audience, and offer." },
  { t: "Creative and paid together", d: "Content, creative production, and advertising planned as one campaign." },
  { t: "Built to bring enquiries", d: "We plan and measure the work around attracting real customers." },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-28 border-t border-black/[0.06]">
      <div className="mx-auto max-w-6xl px-5 md:px-6 grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">About Deals Origin</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-black tracking-tight text-black">
            An Alexandria agency built around your growth
          </h2>
        </div>

        <div className="lg:col-span-7">
          <p className="text-base md:text-lg text-black/75 leading-relaxed">
            We are a full-service digital marketing agency focused on performance marketing, social
            media management, and content creation for growing brands. We combine strategy, paid
            advertising, and creative production to help businesses increase visibility and generate
            qualified leads. From strategy to execution, we build marketing that turns attention
            into enquiries — and websites that give that attention somewhere to land.
          </p>

          <ul className="mt-10 grid sm:grid-cols-3 gap-6">
            {principles.map((p) => (
              <li key={p.t} className="border-t-2 border-yellow-500 pt-4">
                <p className="font-bold text-black">{p.t}</p>
                <p className="mt-2 text-sm text-black/65 leading-relaxed">{p.d}</p>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-sm text-black/60">
            Visit us at{" "}
            <a
              href={SITE.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-black underline decoration-yellow-500 decoration-2 underline-offset-4"
            >
              {SITE.location}
            </a>{" "}
            or{" "}
            <Link href={SITE.quoteHref} className="font-semibold text-black underline decoration-yellow-500 decoration-2 underline-offset-4">
              request a quote
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
