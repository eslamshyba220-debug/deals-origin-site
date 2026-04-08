"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { SITE } from "@/config/site";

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

  return (
    <section
      id="contact"
      className="
        py-20 md:py-28
        border-t border-white/10
        relative overflow-hidden isolate
      "
    >
      {/* ✅ Background octobac – Desktop only (RIGHT + smaller) */}
      <div
        className="
          hidden md:block
          absolute top-60 right-0
          w-[500px] h-[500px]
          bg-[url('/octobac.png')]
          bg-no-repeat bg-contain
          opacity-[0.30]
          pointer-events-none
          z-0
        "
      />

      <div className="mx-auto max-w-6xl px-6 relative z-10">
        <FadeUp>
          <p className="text-yellow-400 tracking-[0.28em] uppercase text-sm">
            Contact
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white">
            Let’s build your next campaign.
          </h2>
          <p className="mt-4 text-white/70 max-w-2xl">
            Send us a message and we’ll get back to you.
          </p>
        </FadeUp>

        <div className="mt-10 grid lg:grid-cols-3 gap-6">
          {/* Info */}
          <FadeUp delay={0.05}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              {/* Email */}
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-yellow-400/15 border border-yellow-400/25 grid place-items-center">
                  <Mail className="text-yellow-300" size={20} />
                </div>
                <div>
                  <div className="text-sm text-white/60">Email</div>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-semibold text-white hover:text-yellow-300 transition"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="mt-5 flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-yellow-400/15 border border-yellow-400/25 grid place-items-center">
                  <Phone className="text-yellow-300" size={20} />
                </div>
                <div>
                  <div className="text-sm text-white/60">WhatsApp</div>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white hover:text-yellow-300 transition"
                  >
                    +{SITE.whatsappNumber}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="mt-5 flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-yellow-400/15 border border-yellow-400/25 grid place-items-center">
                  <MapPin className="text-yellow-300" size={20} />
                </div>
                <div>
                  <div className="text-sm text-white/60">Location</div>
                  <a
                    href={SITE.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white hover:text-yellow-300 transition"
                  >
                    {SITE.location}
                  </a>
                </div>
              </div>

              <div className="mt-6 h-px bg-white/10" />

              {/* Buttons */}
              <div className="mt-6 grid gap-3">
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center justify-center w-full rounded-full bg-yellow-400 text-black font-semibold py-3 hover:opacity-90 transition"
                >
                  Email us
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full rounded-full bg-green-500 text-black font-semibold py-3 hover:opacity-90 transition"
                >
                  WhatsApp
                </a>

                <a
                  href={SITE.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full rounded-full bg-white/10 text-white font-semibold py-3 hover:bg-white/15 transition"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </FadeUp>

          {/* Form */}
          <FadeUp delay={0.1}>
            <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 p-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Message sent! (Demo)");
                }}
                className="grid md:grid-cols-2 gap-4"
              >
                <div>
                  <label className="text-sm text-white/70">Full Name</label>
                  <input
                    required
                    className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-yellow-400/40 text-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="text-sm text-white/70">Email</label>
                  <input
                    required
                    type="email"
                    className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-yellow-400/40 text-white"
                    placeholder="you@email.com"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-sm text-white/70">Message</label>
                  <textarea
                    required
                    rows={5}
                    className="mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-yellow-400/40 resize-none text-white"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <div className="md:col-span-2 flex items-center justify-between gap-4 flex-wrap">
                  <p className="text-xs text-white/50">
                    By submitting, you agree to be contacted by Deals Origin.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-yellow-400 text-black font-semibold px-6 py-3 hover:opacity-90 transition"
                  >
                    <Send size={18} />
                    Send
                  </button>
                </div>
              </form>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}