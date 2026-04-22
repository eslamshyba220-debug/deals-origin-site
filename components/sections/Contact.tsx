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
      className="py-20 md:py-28 bg-white relative overflow-hidden isolate border-t border-black/[0.05]"
    >
      {/* ✅ Background octobac – Grayscale for light theme */}
      <div
        className="
          hidden md:block
          absolute top-60 right-0
          w-[500px] h-[500px]
          bg-[url('/octobac.png')]
          bg-no-repeat bg-contain
          opacity-[0.05]
          grayscale
          pointer-events-none
          z-0
        "
      />

      <div className="mx-auto max-w-6xl px-6 relative z-10">
        <FadeUp>
          <p className="text-yellow-600 tracking-[0.28em] uppercase text-sm font-black">
            Contact
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-black text-black uppercase tracking-tighter">
            Let’s build your <span className="text-yellow-500">next campaign.</span>
          </h2>
          <p className="mt-4 text-black/60 max-w-2xl font-medium">
            Send us a message and we’ll get back to you.
          </p>
        </FadeUp>

        <div className="mt-10 grid lg:grid-cols-3 gap-6">
          {/* Info Card */}
          <FadeUp delay={0.05}>
            <div className="rounded-[2rem] border border-black/10 bg-gray-50/50 p-8 shadow-sm">
              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-yellow-500 text-black grid place-items-center shadow-lg shadow-yellow-500/20">
                  <Mail size={22} strokeWidth={2.5} />
                </div>
                <div>
                  <div className="text-xs font-black uppercase text-black/40 tracking-wider">Email</div>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-bold text-black hover:text-yellow-600 transition"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="mt-8 flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-black text-yellow-500 grid place-items-center shadow-lg shadow-black/10">
                  <Phone size={22} strokeWidth={2.5} />
                </div>
                <div>
                  <div className="text-xs font-black uppercase text-black/40 tracking-wider">WhatsApp</div>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-black hover:text-yellow-600 transition"
                  >
                    +{SITE.whatsappNumber}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="mt-8 flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-white border border-black/10 text-black grid place-items-center shadow-sm">
                  <MapPin size={22} strokeWidth={2.5} />
                </div>
                <div>
                  <div className="text-xs font-black uppercase text-black/40 tracking-wider">Location</div>
                  <a
                    href={SITE.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-black hover:text-yellow-600 transition"
                  >
                    {SITE.location}
                  </a>
                </div>
              </div>

              <div className="my-8 h-px bg-black/[0.05]" />

              {/* Action Buttons */}
              <div className="grid gap-3">
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center justify-center w-full rounded-full bg-black text-yellow-500 font-black uppercase tracking-widest text-xs py-4 hover:bg-yellow-500 hover:text-black transition-all shadow-xl shadow-black/5"
                >
                  Email us
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full rounded-full bg-[#25D366] text-white font-black uppercase tracking-widest text-xs py-4 hover:opacity-90 transition-all shadow-xl shadow-green-500/10"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </FadeUp>

          {/* Form Card */}
          <FadeUp delay={0.1}>
            <div className="lg:col-span-2 rounded-[2.5rem] border border-black/10 bg-white p-8 md:p-10 shadow-sm">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Message sent! (Demo)");
                }}
                className="grid md:grid-cols-2 gap-6"
              >
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-black tracking-widest">Full Name</label>
                  <input
                    required
                    className="w-full rounded-2xl bg-gray-50 border border-black/10 px-5 py-4 outline-none focus:border-yellow-500 transition-colors text-black font-medium placeholder:text-black/20"
                    placeholder="Your name"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase text-black tracking-widest">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full rounded-2xl bg-gray-50 border border-black/10 px-5 py-4 outline-none focus:border-yellow-500 transition-colors text-black font-medium placeholder:text-black/20"
                    placeholder="you@email.com"
                  />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-black uppercase text-black tracking-widest">Your Project Details</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full rounded-3xl bg-gray-50 border border-black/10 px-5 py-4 outline-none focus:border-yellow-500 transition-colors resize-none text-black font-medium placeholder:text-black/20"
                    placeholder="Tell us about your brand goals..."
                  />
                </div>

                <div className="md:col-span-2 flex items-center justify-between gap-6 flex-wrap pt-4">
                  <p className="text-[10px] text-black/40 font-bold uppercase tracking-tighter max-w-[250px]">
                    By submitting, you agree to be contacted by Deals Origin for professional inquiry.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 rounded-full bg-yellow-500 text-black font-black uppercase tracking-[0.2em] px-10 py-5 hover:bg-black hover:text-yellow-500 transition-all shadow-2xl shadow-yellow-500/20 group"
                  >
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    Send Message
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