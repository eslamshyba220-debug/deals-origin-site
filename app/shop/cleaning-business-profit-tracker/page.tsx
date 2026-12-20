import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE, whatsappHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Cleaning Business Profit Tracker — $49 USD",
  description: "Enquire about the Cleaning Business Profit Tracker from Deals Origin. $49 USD. Checkout is not yet available.",
  alternates: {
    canonical: "/shop/cleaning-business-profit-tracker",
    languages: {
      en: "/shop/cleaning-business-profit-tracker",
      ar: "/ar/shop/cleaning-business-profit-tracker",
    },
  },
};

const productName = "Cleaning Business Profit Tracker";
const enquiry = `Hello Deals Origin, I want to enquire about the ${productName} ($49 USD).`;

const faqs = [
  {
    question: "Can I buy it directly on this site?",
    answer: "Not yet. Payment and digital delivery have not been enabled. Contact us first and we will confirm the current purchase process.",
  },
  {
    question: "What does the tracker include, and which software do I need?",
    answer: "The workbook has not been supplied for review yet, so its tabs, included files, and software compatibility are not confirmed. We will publish those details after checking the actual product.",
  },
  {
    question: "Can I see a sample before deciding?",
    answer: "A sample-data preview is pending the tracker file. Ask us on WhatsApp and we can share the preview once it is approved.",
  },
];

export default function CleaningTrackerPage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-6 md:pt-36">
        <Link href="/shop" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-black/65 hover:text-black">
          <ArrowLeft size={17} aria-hidden />
          All products
        </Link>

        <section className="mt-7 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex min-h-[340px] flex-col items-center justify-center rounded-3xl border border-dashed border-black/20 bg-[#f7f6f2] p-8 text-center">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-black/45">Preview pending</div>
            <p className="mt-4 max-w-sm text-lg font-semibold leading-relaxed text-black/70">
              The tracker workbook is not in the supplied project files. We will add a sample-data preview after reviewing the actual file.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">Digital product · manual enquiry</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">{productName}</h1>
            <p className="mt-5 text-3xl font-black">$49 <span className="text-lg font-semibold text-black/55">USD</span></p>
            <p className="mt-5 leading-relaxed text-black/70">
              We&rsquo;re preparing the first release. The product file is needed to verify who it is best for, what it tracks, which tabs or files are included, and the software requirements. We&rsquo;ll share only confirmed details.
            </p>
            <a
              href={whatsappHref(enquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-bold text-black transition-colors hover:bg-black hover:text-yellow-400"
            >
              <MessageCircle size={18} aria-hidden />
              Enquire About the Tracker
            </a>
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${productName}`)}&body=${encodeURIComponent(enquiry)}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-black underline decoration-yellow-500 decoration-2 underline-offset-4">
              Email us about the tracker
            </a>
            <p className="mt-6 text-sm leading-relaxed text-black/55">
              No checkout or payment is active. We&rsquo;ll confirm the price, delivery, and terms with you before accepting an order.
            </p>
          </div>
        </section>

        <section className="mt-20 border-t border-black/10 pt-12">
          <h2 className="text-3xl font-black tracking-tight">Frequently asked questions</h2>
          <dl className="mt-8 divide-y divide-black/10">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-6">
                <dt className="text-lg font-bold">{faq.question}</dt>
                <dd className="mt-2 max-w-3xl leading-relaxed text-black/65">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
    </div>
  );
}
