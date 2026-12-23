"use client";

import React, { FormEvent, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  Facebook,
  Instagram,
  Palette,
  Pin,
} from "lucide-react";
import { SITE } from "@/config/site";
import { quoteServiceFromSlug, quoteServices } from "@/content/quote-services";
import { submitQuote, type QuoteStatus } from "@/components/submitQuote";

/* ============ TikTok Icon Component ============ */
const TikTokIcon = ({ size = 18 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const fieldNames: Record<string, string> = {
  name: "your name",
  contact: "a valid email address or phone number",
  service: "a service",
  details: "a few project details (at least 8 characters)",
};

/* ============ FadeUp ============ */
function FadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Contact() {
  const whatsappLink = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    SITE.whatsappMessage
  )}`;
  const [service, setService] = useState("");
  const [status, setStatus] = useState<QuoteStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const serviceFromUrl = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("popstate", onChange);
      return () => window.removeEventListener("popstate", onChange);
    },
    () => new URLSearchParams(window.location.search).get("service") || "",
    () => ""
  );
  const selectedService = service || quoteServiceFromSlug(serviceFromUrl);

  const submitEnquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    setStatusMessage("Sending your request…");

    const result = await submitQuote(form, "en");
    if (result.ok) {
      form.reset();
      setService("");
      setStatus("success");
      setStatusMessage("Thank you, your request has been sent. We’ll be in touch with next steps.");
      return;
    }

    setStatus("error");
    if (result.error === "validation") {
      const missing = (result.fields ?? []).map((field) => fieldNames[field]).filter(Boolean);
      setStatusMessage(
        missing.length ? `Please check the form and add ${missing.join(", ")}.` : "Please check the form and try again."
      );
    } else {
      setStatusMessage(
        `We couldn’t send your request just now. Please try again, or reach us on WhatsApp or at ${SITE.email}.`
      );
    }
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/deals-origin",
      icon: Linkedin,
    },
    {
      name: "Behance",
      href: "https://www.behance.net/dealsorigin",
      icon: Palette,
    },
    {
      name: "Pinterest",
      href: "https://pin.it/vQfpN6LTJ",
      icon: Pin,
    },
    {
      name: "Deals Facebook",
      href: "https://www.facebook.com/profile.php?id=61579050420969",
      icon: Facebook,
    },
    {
      name: "Deals Events Facebook",
      href: "https://www.facebook.com/profile.php?id=61583961086236",
      icon: Facebook,
    },
    {
      name: "Instagram Deals",
      href: "https://www.instagram.com/deals__origin/",
      icon: Instagram,
    },
    {
      name: "Instagram Events",
      href: "https://www.instagram.com/deals_origin_events/",
      icon: Instagram,
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/@dealsorigin?is_from_webapp=1&sender_device=pc",
      icon: TikTokIcon,
    },
  ];

  return (
    <section
      id="contact"
      className="bg-white py-20 md:py-28 border-t border-black/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <FadeUp>
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-yellow-700">
            Request a Quote
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-black tracking-tight text-black max-w-3xl">
            Tell us what you need. We&rsquo;ll reply with a plan and a quote.
          </h2>
          <p className="mt-4 text-base md:text-lg text-black/65 max-w-2xl">
            Share a few details about your business and goals — marketing, a website, or both.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-[#25D366] px-5 py-2.5 text-sm font-bold text-black hover:bg-[#25D366] transition-colors"
          >
            <Phone size={16} aria-hidden />
            Prefer to chat? WhatsApp us
          </a>
        </FadeUp>

        <div className="mt-10 md:mt-12 grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Form */}
          <div className="lg:col-span-2 lg:order-1">
            <FadeUp delay={0.05}>
              <div className="rounded-3xl border border-black/10 bg-white p-6 md:p-10">
                <form
                  onSubmit={submitEnquiry}
                  aria-busy={status === "sending"}
                  className="grid md:grid-cols-2 gap-5 md:gap-6"
                >
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="quote-company">Company</label>
                    <input id="quote-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="quote-name" className="text-sm font-bold text-black">Full name</label>
                    <input
                      id="quote-name"
                      name="name"
                      autoComplete="name"
                      required
                      className="w-full rounded-2xl bg-gray-50 border border-black/15 px-5 py-4 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/30 transition text-black placeholder:text-black/35"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="quote-contact" className="text-sm font-bold text-black">Email or phone number</label>
                    <input
                      id="quote-contact"
                      name="contact"
                      type="text"
                      autoComplete="email"
                      minLength={5}
                      pattern="([^\\s@]+@[^\\s@]+\\.[^\\s@]+)|([+]?[0-9() .-]{7,})"
                      title="Enter a valid email address or phone number."
                      required
                      className="w-full rounded-2xl bg-gray-50 border border-black/15 px-5 py-4 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/30 transition text-black placeholder:text-black/35"
                      placeholder="you@email.com or +20 100 000 0000"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <label htmlFor="quote-service" className="text-sm font-bold text-black">Service you&rsquo;re interested in</label>
                    <select
                      id="quote-service"
                      name="service"
                      value={selectedService}
                      onChange={(event) => setService(event.target.value)}
                      required
                      className="w-full rounded-2xl bg-gray-50 border border-black/15 px-5 py-4 text-black focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/30"
                    >
                      <option value="">Choose a service</option>
                      {quoteServices.map((option) => (
                        <option key={option.value} value={option.value}>{option.en}</option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <label htmlFor="quote-details" className="text-sm font-bold text-black">Project details</label>
                    <textarea
                      id="quote-details"
                      name="details"
                      required
                      rows={5}
                      className="w-full rounded-2xl bg-gray-50 border border-black/15 px-5 py-4 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/30 transition resize-none text-black placeholder:text-black/35"
                      minLength={8}
                      maxLength={5000}
                      placeholder="What does your business do, and what would you like help with?"
                    />
                  </div>

                  <div className="md:col-span-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-black/55 max-w-xs">
                      Your request is sent directly to our team. We use your details only to reply.
                    </p>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-500 text-black font-bold text-base px-7 py-4 hover:bg-black hover:text-yellow-500 transition-colors disabled:cursor-wait disabled:opacity-60 disabled:hover:bg-yellow-500 disabled:hover:text-black"
                    >
                      <Send size={18} aria-hidden />
                      {status === "sending" ? "Sending…" : "Request a Quote"}
                    </button>
                  </div>
                  <p
                    role="status"
                    aria-live="polite"
                    className={`md:col-span-2 text-sm ${
                      status === "success"
                        ? "rounded-2xl bg-green-50 px-4 py-3 font-semibold text-green-800"
                        : status === "error"
                          ? "rounded-2xl bg-red-50 px-4 py-3 font-semibold text-red-800"
                          : "text-black/70"
                    }`}
                  >
                    {statusMessage}
                  </p>
                </form>
              </div>
            </FadeUp>
          </div>

          {/* Direct contact */}
          <div className="lg:order-2">
            <FadeUp delay={0.1}>
              <div className="rounded-3xl bg-black text-white p-6 md:p-8">
                <p className="text-sm font-bold text-yellow-400">Prefer WhatsApp?</p>
                <p className="mt-2 text-white/75 text-sm leading-relaxed">
                  Send us a message and we&rsquo;ll pick it up from there.
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-black font-bold py-3.5 hover:opacity-90 transition-opacity"
                >
                  <Phone size={18} aria-hidden />
                  WhatsApp +{SITE.whatsappNumber}
                </a>
                <a
                  href="tel:+201010701150"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 py-3.5 text-sm font-bold text-white hover:border-yellow-400 hover:text-yellow-400 transition-colors"
                >
                  <Phone size={17} aria-hidden />
                  Call Us
                </a>

                <div className="mt-8 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail size={18} className="text-yellow-400 mt-0.5 shrink-0" aria-hidden />
                    <div>
                      <div className="text-white/55">Email</div>
                      <a href={`mailto:${SITE.email}`} className="font-semibold text-white hover:text-yellow-400 break-all">
                        {SITE.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-yellow-400 mt-0.5 shrink-0" aria-hidden />
                    <div>
                      <div className="text-white/55">Office</div>
                      <a
                        href={SITE.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-white hover:text-yellow-400"
                      >
                        {SITE.location}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15">
                  <div className="text-sm text-white/55 mb-3">Follow our work</div>
                  <div className="flex flex-wrap gap-2">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.name}
                          title={social.name}
                          className="h-10 w-10 rounded-full border border-white/20 text-white grid place-items-center hover:bg-yellow-500 hover:border-yellow-500 hover:text-black transition-colors"
                        >
                          <Icon size={17} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
