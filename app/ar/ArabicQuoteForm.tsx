"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import { SITE } from "@/config/site";
import { quoteServiceFromSlug, quoteServices } from "@/content/quote-services";
import { submitQuote, type QuoteStatus } from "@/components/submitQuote";

const fieldNames: Record<string, string> = {
  name: "الاسم",
  contact: "بريد إلكتروني أو رقم هاتف صحيح",
  service: "الخدمة المطلوبة",
  details: "نبذة عن المشروع (8 أحرف على الأقل)",
};

export default function ArabicQuoteForm() {
  const [status, setStatus] = useState<QuoteStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [service, setService] = useState("");
  const serviceFromUrl = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("popstate", onChange);
      return () => window.removeEventListener("popstate", onChange);
    },
    () => new URLSearchParams(window.location.search).get("service") || "",
    () => ""
  );
  const selectedService = service || quoteServiceFromSlug(serviceFromUrl);

  const sendRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    setStatusMessage("جارٍ إرسال طلبك…");

    const result = await submitQuote(form, "ar");
    if (result.ok) {
      form.reset();
      setService("");
      setStatus("success");
      setStatusMessage("شكراً لك، تم إرسال طلبك بنجاح. سنتواصل معك لتحديد الخطوات التالية.");
      return;
    }

    setStatus("error");
    if (result.error === "validation") {
      const missing = (result.fields ?? []).map((field) => fieldNames[field]).filter(Boolean);
      setStatusMessage(missing.length ? `يرجى مراجعة النموذج وإكمال: ${missing.join("، ")}.` : "يرجى مراجعة النموذج والمحاولة مرة أخرى.");
    } else {
      setStatusMessage(`تعذّر إرسال طلبك الآن. حاول مرة أخرى، أو تواصل معنا عبر واتساب أو على ${SITE.email}.`);
    }
  };

  return (
    <form onSubmit={sendRequest} aria-busy={status === "sending"} className="grid gap-4 sm:grid-cols-2">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="ar-quote-company">الشركة</label>
        <input id="ar-quote-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="grid gap-2 text-sm font-bold">
        الاسم
        <input name="name" required autoComplete="name" className="rounded-xl border border-black/15 bg-white px-4 py-3 font-normal" />
      </label>
      <label className="grid gap-2 text-sm font-bold">
        البريد الإلكتروني أو رقم الهاتف
        <input name="contact" required minLength={5} autoComplete="email" dir="ltr" className="rounded-xl border border-black/15 bg-white px-4 py-3 text-right font-normal" />
      </label>
      <label className="grid gap-2 text-sm font-bold sm:col-span-2">
        الخدمة التي تهمك
        <select name="service" required value={selectedService} onChange={(event) => setService(event.target.value)} className="rounded-xl border border-black/15 bg-white px-4 py-3 font-normal">
          <option value="" disabled>اختر الخدمة</option>
          {quoteServices.map((option) => <option key={option.value} value={option.value}>{option.ar}</option>)}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-bold sm:col-span-2">
        نبذة عن مشروعك
        <textarea name="details" required minLength={8} maxLength={5000} rows={4} className="resize-y rounded-xl border border-black/15 bg-white px-4 py-3 font-normal" />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-black/55">يصل طلبك مباشرةً إلى فريقنا، ونستخدم بياناتك للرد عليك فقط.</p>
        <button type="submit" disabled={status === "sending"} className="min-h-12 rounded-full bg-yellow-400 px-6 py-3 font-bold text-black hover:bg-black hover:text-yellow-400 disabled:cursor-wait disabled:opacity-60 disabled:hover:bg-yellow-400 disabled:hover:text-black">
          {status === "sending" ? "جارٍ الإرسال…" : "اطلب عرض سعر"}
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`text-sm sm:col-span-2 ${
          status === "success"
            ? "rounded-xl bg-green-50 px-4 py-3 font-semibold text-green-800"
            : status === "error"
              ? "rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-800"
              : "text-black/70"
        }`}
      >
        {statusMessage}
      </p>
    </form>
  );
}
