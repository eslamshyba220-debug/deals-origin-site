import Link from "next/link";
import { ArrowRight, BarChart3, Code2, Palette, Share2, Video } from "lucide-react";
import { SITE } from "@/config/site";

// Descriptions are the agency's own copy from app/services/[slug]/page.tsx.
const marketingCore = [
  {
    slug: "social-media-management",
    title: "Social Media Management",
    desc: "We manage your brand’s presence across social platforms with a clear strategy, consistent content, and performance-driven execution.",
    Icon: Share2,
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    desc: "We create and manage targeted advertising campaigns designed to attract the right audience and drive measurable business results.",
    Icon: BarChart3,
  },
  {
    slug: "branding-creative-direction",
    title: "Branding & Creative Direction",
    desc: "We help define how your brand looks, sounds, and communicates, for a consistent identity across all platforms.",
    Icon: Palette,
  },
  {
    slug: "media-production",
    title: "Media Production",
    desc: "Professional video and photo production tailored for all digital platforms, from product shoots to brand documentaries.",
    Icon: Video,
  },
];

const marketingMore = [
  { slug: "event-production-coverage", title: "Event Production & Coverage" },
  { slug: "outdoor-advertising", title: "Outdoor Advertising" },
  { slug: "printing-production", title: "Printing & Production" },
];

const softwareServices = [
  { slug: "app-development", title: "App Development" },
  { slug: "custom-systems-crm", title: "Custom Systems & CRM Development" },
];

const websiteScope = [
  "Website design",
  "Responsive development",
  "Content structuring",
  "Basic SEO setup",
  "Performance optimisation",
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-20 md:py-28 border-t border-black/[0.06]">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">Services</p>
        <h2 className="mt-3 text-3xl md:text-5xl font-black tracking-tight text-black max-w-3xl">
          Two ways we help you grow: marketing and websites
        </h2>

        <div className="mt-10 md:mt-14 grid lg:grid-cols-5 gap-6 md:gap-8">
          {/* Marketing services */}
          <div className="lg:col-span-3 rounded-3xl bg-white border border-black/10 p-6 md:p-10">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl md:text-3xl font-black tracking-tight text-black">Marketing Services</h3>
            </div>
            <p className="mt-3 text-base text-black/70 leading-relaxed max-w-xl">
              Strategy, content, and paid campaigns that keep your brand visible and bring in
              customer enquiries.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-7">
              {marketingCore.map(({ slug, title, desc, Icon }) => (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="group block">
                    <span className="flex items-center gap-3">
                      <span className="grid place-items-center h-9 w-9 rounded-xl bg-black text-yellow-400 shrink-0">
                        <Icon size={18} aria-hidden />
                      </span>
                      <span className="text-base font-bold text-black group-hover:text-yellow-700 transition-colors">
                        {title}
                      </span>
                    </span>
                    <span className="mt-2.5 block text-sm text-black/65 leading-relaxed">{desc}</span>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-black underline decoration-yellow-500 decoration-2 underline-offset-4">
                      Learn more
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-black/[0.08]">
              <p className="text-sm font-semibold text-black/50">Also available</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {marketingMore.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-flex rounded-full border border-black/15 px-4 py-2 text-sm font-semibold text-black hover:border-black transition-colors"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Website design & development */}
          <div className="lg:col-span-2 rounded-3xl bg-black text-white p-6 md:p-10 flex flex-col">
            <span className="grid place-items-center h-11 w-11 rounded-xl bg-yellow-500 text-black">
              <Code2 size={22} aria-hidden />
            </span>
            <h3 className="mt-6 text-2xl md:text-3xl font-black tracking-tight">
              Website Design &amp; Development
            </h3>
            <p className="mt-3 text-base text-white/75 leading-relaxed">
              Modern, responsive websites designed to represent your brand and convert visitors.
              We design and develop sites that reflect your identity and communicate your services
              clearly.
            </p>
            <ul className="mt-6 space-y-2.5">
              {websiteScope.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm text-white/85">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-yellow-400 shrink-0" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-sm font-semibold text-white/60">We also build</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {softwareServices.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-flex rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:border-white transition-colors"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto pt-8 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <Link
                href="/services/website-development"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-500 px-6 py-3.5 text-sm font-bold text-black hover:bg-white transition-colors"
              >
                Website projects
                <ArrowRight size={16} aria-hidden />
              </Link>
              <Link
                href={SITE.quoteHref}
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold text-white hover:border-white transition-colors"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
