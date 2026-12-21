"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import { SITE } from "@/config/site";

const services = [
  "التسويق والاستراتيجية",
  "إدارة مواقع التواصل الاجتماعي",
  "التسويق بالأداء والإعلانات",
  "الإبداع والإنتاج الإعلامي",
  "تصميم وتطوير المواقع",
  "تطوير التطبيقات",
  "الأنظمة المخصصة وأنظمة إدارة العملاء",
  "فريق استقبال الفعاليات",
  "خدمة أخرى / لم أحدد بعد",
];

export default function ArabicQuoteForm() {
  const [status, setStatus] = useState("");
  const [service, setService] = useState("");
  const serviceFromUrl = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("popstate", onChange);
      return () => window.removeEventListener("popstate", onChange);
    },
    () => new URLSearchParams(window.location.search).get("service") || "",
    () => ""
  );
  const serviceLabels: Record<string, string> = {
    "website-development": "تصميم وتطوير المواقع",
    "social-media-management": "إدارة مواقع التواصل الاجتماعي",
    "performance-marketing": "التسويق بالأداء والإعلانات",
    "branding-creative-direction": "الإبداع والإنتاج الإعلامي",
    "media-production": "الإبداع والإنتاج الإعلامي",
    "event-production-coverage": "تغطية وإنتاج الفعاليات",
    "event-ushers": "فريق استقبال الفعاليات",
    "outdoor-advertising": "الإعلانات الخارجية",
    "printing-production": "الطباعة والإنتاج",
    "app-development": "تطوير التطبيقات",
    "custom-systems-crm": "الأنظمة المخصصة وأنظمة إدارة العملاء",
  };
  const selectedService = service || serviceLabels[serviceFromUrl] || "";

  const prepareEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = "طلب عرض سعر لخدمات Deals Origin";
    const body = [
      `الاسم: ${formData.get("name")}`,
      `البريد الإلكتروني أو الهاتف: ${formData.get("contact")}`,
      `الخدمة المطلوبة: ${formData.get("service")}`,
      "",
      `تفاصيل المشروع: ${formData.get("details")}`,
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`سيتم فتح تطبيق البريد لديك برسالة جاهزة إلى ${SITE.email}. أرسل الرسالة من تطبيقك لإتمام الإرسال.`);
  };

  return (
    <form onSubmit={prepareEmail} className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-bold">
        الاسم
        <input name="name" required autoComplete="name" className="rounded-xl border border-black/15 bg-white px-4 py-3 font-normal" />
      </label>
      <label className="grid gap-2 text-sm font-bold">
        البريد الإلكتروني أو رقم الهاتف
        <input name="contact" required minLength={5} autoComplete="email" className="rounded-xl border border-black/15 bg-white px-4 py-3 font-normal" />
      </label>
      <label className="grid gap-2 text-sm font-bold sm:col-span-2">
        الخدمة التي تهمك
        <select name="service" required value={selectedService} onChange={(event) => setService(event.target.value)} className="rounded-xl border border-black/15 bg-white px-4 py-3 font-normal">
          <option value="" disabled>اختر الخدمة</option>
          {selectedService && !services.includes(selectedService) && <option value={selectedService}>{selectedService}</option>}
          {services.map((service) => <option key={service}>{service}</option>)}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-bold sm:col-span-2">
        نبذة عن مشروعك
        <textarea name="details" required minLength={8} rows={4} className="resize-y rounded-xl border border-black/15 bg-white px-4 py-3 font-normal" />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-black/55">النموذج يجهّز رسالة بريد فقط؛ لن تُرسل إلا بعد إرسالها من تطبيق البريد لديك.</p>
        <button type="submit" className="min-h-12 rounded-full bg-yellow-400 px-6 py-3 font-bold text-black hover:bg-black hover:text-yellow-400">اطلب عرض سعر</button>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-black/70 sm:col-span-2">{status}</p>
    </form>
  );
}
