"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion"; 

import Navbar from "@/components/Navbar"; 
import Footer from "@/components/Footer";
import CaptionedGallery from "@/components/CaptionedGallery";
import { billboards } from "@/content/billboards";
import { printWork } from "@/content/print-work";

const MEDIA_VIDEOS = [
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F900597372667371%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2361059134319004%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2416100018832577%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1537515723999416%2F&show_text=false&width=295&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F754345431082379%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F792196570611137%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F907370252121334%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F777055328592151%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2348964902285625%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2138107107029758%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F25756029324096359%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1614270713198583%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1408105687786373%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1478920913884327%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F926581159755547%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1269625421781908%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F896956859853957%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1611795866815671%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F26665394099732043%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1464607394998569%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F4034906983474091%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F961384642943150%2F&show_text=false&width=267&t=0",
  "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1266094749066050%2F&show_text=false&width=267&t=0"
];

const WEB_PROJECTS = [
  { title: "Healegend Center", href: "/partners/healegend-medical", img: "web-1.jpg" },
  { title: "Almajd Physical Therapy", img: "web-2.jpg" },
  { title: "Jamal Clinic", img: "web-3.jpg" },
];

type WebProject = (typeof WEB_PROJECTS)[number];
type ServiceData = {
  title: string;
  subtitle: string;
  paragraph: string;
  points: string[];
  outcomes: string[];
  gallery?: string[];
  galleryTitle?: [string, string];
  videos?: string[];
  webProjects?: WebProject[];
  noGallery?: boolean;
};

const services: Record<string, ServiceData> = {
  "social-media-management": {
    title: "Social Media Management",
    subtitle: "We turn your social media into a consistent growth engine for your brand.",
    paragraph: "We manage your brand’s presence across social platforms with a clear strategy, consistent content, and performance-driven execution.",
    points: ["Content strategy & monthly planning", "Post & reel creation", "Caption writing & publishing", "Content calendar management", "Performance monitoring"],
    outcomes: ["Strong and consistent online presence", "Increased engagement and audience growth", "Better brand positioning", "Continuous content improvement"],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg", "16.jpg"]
  },
  "performance-marketing": {
    title: "Performance Marketing",
    subtitle: "Data-driven campaigns focused on real results, not just reach.",
    paragraph: "We create and manage targeted advertising campaigns designed to attract the right audience and drive measurable business results.",
    points: ["Campaign strategy & setup", "Audience targeting", "Ad creatives & copywriting", "Budget optimization", "Performance tracking"],
    outcomes: ["Increased leads and conversions", "Better return on ad spend", "Targeted audience reach", "Scalable campaign growth"],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]
  },
  "branding-creative-direction": {
    title: "Branding & Creative Direction",
    subtitle: "Building a clear and memorable identity for your brand.",
    paragraph: "We help define how your brand looks, sounds, and communicates to create a strong and consistent identity across all platforms.",
    points: ["Visual direction", "Content tone & messaging", "Creative guidelines", "Brand positioning"],
    outcomes: ["Clear and consistent brand identity", "Stronger brand recognition", "Improved communication with audience", "More professional brand image"],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]
  },
  "outdoor-advertising": {
    title: "Outdoor Advertising",
    subtitle: "Strategic outdoor campaigns that maximize your brand’s visibility.",
    paragraph: "We help brands reach a wider audience through outdoor advertising solutions such as billboards and large-scale brand placements.",
    points: ["Billboard planning & placement", "Creative direction", "Campaign coordination", "Location strategy"],
    outcomes: ["Increased brand awareness", "High visibility campaigns", "Wider audience reach"],
    // Installed boards are in content/billboards.ts; these are artwork and placement visuals.
    galleryTitle: ["Campaign", "Designs"],
    gallery: ["2.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg"]
  },
  "printing-production": {
    title: "Printing & Production",
    subtitle: "High-quality printed materials that reflect your brand identity offline.",
    paragraph: "We provide printing solutions for all your brand materials, ensuring consistency and high-quality production across all touchpoints.",
    points: ["Flyers & brochures", "Business cards", "Packaging materials", "Branding prints", "Production supervision"],
    outcomes: ["Consistent brand identity offline", "Professional printed materials", "Stronger brand perception"],
    noGallery: true 
  },
  "event-production-coverage": {
    title: "Event Production & Coverage",
    subtitle: "From planning to coverage, we bring your events to life and capture every moment.",
    paragraph: "We handle event production and on-ground coverage to ensure your brand is represented professionally and your event content is captured for maximum impact.",
    points: ["Event planning support", "Behind-the-scenes content", "Photo & video coverage", "Reels & highlight videos", "Product & lifestyle content", "On-ground coordination"],
    outcomes: ["Professional event execution", "High-quality content for social media", "Increased brand visibility", "Memorable audience experience"],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg"]
  },
  "media-production": {
    title: "Media Production",
    subtitle: "High-quality visual storytelling that resonates.",
    paragraph: "Professional video and photo production tailored for all digital platforms, from product shoots to brand documentaries.",
    points: ["Product photography", "Commercial videography", "Post-production", "Motion graphics"],
    outcomes: ["Premium visual assets", "Stronger emotional connection", "Professional brand look"],
    videos: MEDIA_VIDEOS
  },
  "website-development": {
    title: "Website Design & Development",
    subtitle: "Modern, responsive websites designed to represent your brand and convert visitors.",
    paragraph: "We design and develop websites that reflect your brand identity while ensuring smooth user experience and clear communication of your services.",
    points: ["Responsive development", "Content structuring", "Basic SEO setup", "Performance optimization", "Website Design", "Website Creation"],
    outcomes: ["Better user experience", "Increased credibility", "Higher conversion potential", "Professional online presence"],
    webProjects: WEB_PROJECTS 
  },
  "app-development": {
    title: "App Development",
    subtitle: "Purpose-built apps for your customers, your staff, or both.",
    paragraph: "For businesses that need more than a website: customer apps for booking, ordering, or accounts, and staff apps for day-to-day operations. Tell us the platform, the users, and the main task the app should handle, and we’ll prepare a tailored quote.",
    points: ["Mobile app discovery and planning", "Interface and experience design", "Cross-platform or platform-specific development", "API and third-party integrations", "Testing and launch support"],
    outcomes: ["A clear path from idea to launch", "Better customer or staff workflows", "A maintainable application built around your users"],
    noGallery: true
  },
  "custom-systems-crm": {
    title: "Custom Systems & CRM Development",
    subtitle: "Custom CRMs, dashboards, and business workflows built around how your team works.",
    paragraph: "For teams that have outgrown spreadsheets and scattered chats. For example: a CRM that records every lead and its source, reminders so follow-ups aren’t missed, and a dashboard that reports on sales and team activity.",
    points: ["CRM and lead tracking", "Follow-up and task workflows", "Dashboards and operational reporting", "Role-based access and integrations", "Custom approvals and business automation"],
    outcomes: ["A single view of leads and operations", "More consistent follow-ups", "Clearer reporting and accountable workflows"],
    noGallery: true
  }
};

function SmallBtn({
  href,
  children,
  variant = "ghost",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "ghost" | "yellow";
  external?: boolean;
}) {
  const base = "inline-flex items-center justify-center rounded-full px-8 py-4 text-xs font-black uppercase tracking-widest transition-all";
  const styles = variant === "yellow" 
    ? "bg-yellow-500 text-black hover:bg-black hover:text-yellow-500 shadow-xl shadow-yellow-500/20" 
    : "border border-black/10 bg-white text-black hover:bg-black hover:text-white shadow-sm";
  
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className={`${base} ${styles}`}>
      {children}
    </a>
  );
}

// تعديل السطر 124: استخدام النوع Promise المتوافق مع Next.js 15
export default function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  // فك الـ Promise باستخدام React.use()
  const unwrappedParams = React.use(params);
  const slug = unwrappedParams.slug?.toLowerCase(); 
  const data = services[slug || ""];

  if (!data) {
    return (
      <div className="bg-white min-h-screen text-black grid place-items-center">
        <div className="text-center">
          <h1 className="font-black text-4xl uppercase mb-4">Service Not Found</h1>
          <Link href="/" className="text-yellow-600 font-bold underline">Back to Home</Link>
        </div>
      </div>
    );
  }

  const quoteHref = `/?service=${encodeURIComponent(slug || data.title)}#contact`;
  const whatsappLink = `https://wa.me/201010701150?text=${encodeURIComponent(
    `Hello Deals Origin, I want to inquire about ${data.title}.`
  )}`;

  return (
    <div className="bg-white text-black selection:bg-yellow-400 selection:text-black">
      <Navbar />

      <main className="min-h-screen relative overflow-hidden isolate pt-32 pb-20">
        <div className="absolute -right-60 top-0 w-[1000px] h-[1000px] bg-[url('/octobac.png')] bg-no-repeat bg-contain opacity-[0.03] grayscale pointer-events-none -z-10" />

        <div className="mx-auto max-w-7xl px-6">
          <div className="border-b border-black/5 pb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Link href="/#services" className="text-yellow-600 text-xs font-black tracking-widest uppercase mb-6 block hover:translate-x-2 transition-transform">
                ← All Services
              </Link>
              <h1 className="text-[2.5rem] min-[400px]:text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] max-w-4xl break-words">
                {data.title.split(' ')[0]} <br/>
                <span className="text-yellow-500">{data.title.split(' ').slice(1).join(' ')}</span>
              </h1>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-10">
                <p className="text-xl md:text-2xl text-black/60 max-w-2xl font-medium leading-relaxed">
                  {data.subtitle}
                </p>
                <div className="flex flex-wrap gap-3 flex-shrink-0">
                  <SmallBtn href={quoteHref} variant="yellow">Request a Quote</SmallBtn>
                  <SmallBtn href={whatsappLink} external>WhatsApp us</SmallBtn>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-20 grid lg:grid-cols-3 gap-12">
             <div className="lg:col-span-2 space-y-12">
                <section>
                  <h2 className="text-sm font-black uppercase tracking-[0.3em] text-black/30 mb-6 flex items-center gap-3">
                    <span className="w-12 h-[1px] bg-yellow-500" /> Overview
                  </h2>
                  <p className="text-xl md:text-3xl text-black font-bold leading-tight">{data.paragraph}</p>
                </section>

                <div className="bg-gray-50 border border-black/[0.08] p-8 md:p-10 rounded-[2.5rem] shadow-sm">
                    <h3 className="text-xs font-black uppercase text-yellow-600 mb-8 tracking-widest">Growth Outcomes</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {data.outcomes.map((o) => (
                        <div key={o} className="flex items-center gap-4 text-black font-bold bg-white p-5 rounded-2xl border border-black/[0.05] shadow-sm hover:shadow-md transition-all">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-yellow-500 text-black text-[10px] flex items-center justify-center">✓</span> 
                          {o}
                        </div>
                      ))}
                    </div>
                </div>
             </div>

             <aside className="bg-black text-white p-10 rounded-[2.5rem] h-fit lg:sticky lg:top-28 shadow-2xl shadow-black/10">
                <h3 className="text-xl font-black uppercase mb-8 tracking-tighter text-yellow-500">Service Scope</h3>
                <ul className="space-y-5">
                  {data.points.map((p) => (
                    <li key={p} className="flex gap-4 items-start font-bold border-b border-white/10 pb-4 last:border-0">
                      <span className="text-yellow-500">→</span> {p}
                    </li>
                  ))}
                </ul>
             </aside>
          </div>

          {slug === "event-production-coverage" && (
            <section id="ushers" className="mt-24 scroll-mt-24 rounded-[2.5rem] bg-[#f7f6f2] p-8 md:p-12">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-yellow-700">Ushers</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-black uppercase tracking-tight md:text-6xl">Guest-facing support for a smoother event.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-black/65">
                Our ushers welcome your guests, support registration, and guide people around the venue, working to your event plan.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Guest reception", "Registration support", "On-site guidance"].map((item) => (
                  <span key={item} className="rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-bold">{item}</span>
                ))}
              </div>
              <Link href="/?service=event-ushers#contact" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-yellow-500 px-6 py-3 font-bold text-black">
                Request Ushers
              </Link>
            </section>
          )}

          {slug === "outdoor-advertising" && (
            <section className="mt-32">
              <h2 className="mb-12 border-l-4 border-yellow-500 pl-6 text-4xl font-black uppercase tracking-tighter md:text-7xl">
                Our <span className="text-yellow-500">Billboards</span>
              </h2>
              <CaptionedGallery items={billboards} lang="en" />
            </section>
          )}

          {slug === "printing-production" && printWork.length > 0 && (
            <section className="mt-32">
              <h2 className="mb-12 border-l-4 border-yellow-500 pl-6 text-4xl font-black uppercase tracking-tighter md:text-7xl">
                Our <span className="text-yellow-500">Print Work</span>
              </h2>
              <CaptionedGallery items={printWork} lang="en" />
            </section>
          )}

          {!data.noGallery && (
            <div className="mt-32">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4 border-l-4 border-yellow-500 pl-6">
                <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter">
                  {data.galleryTitle?.[0] ?? "The"} <span className="text-yellow-500">{data.galleryTitle?.[1] ?? "Work"}</span>
                </h2>
                <p className="text-black/40 font-black text-xs uppercase tracking-[0.3em]">
                  {data.gallery?.length || data.videos?.length || data.webProjects?.length || 0} ITEMS
                </p>
              </div>

              {data.webProjects ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {data.webProjects.map((project) => (
                      <motion.div key={project.title} className="group">
                          <div className="bg-black h-10 rounded-t-[1.5rem] flex items-center px-6 gap-3 border border-black/10">
                            <div className="flex gap-2">
                              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                            </div>
                          </div>
                          <div className="relative overflow-hidden border-x border-b border-black/10 rounded-b-[1.5rem] aspect-video shadow-2xl group-hover:border-yellow-500 transition-all duration-500">
                            <Image
                              src={`/services/website-development/${project.img}`}
                              alt={`Website screenshot: ${project.title}`}
                              fill
                              sizes="(max-width: 1024px) 92vw, 560px"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                        <h4 className="mt-6 text-2xl font-black uppercase tracking-tighter">{project.title}</h4>
                        {project.href && (
                          <Link href={project.href} className="mt-2 inline-flex min-h-11 items-center text-sm font-bold underline decoration-yellow-500 decoration-2 underline-offset-4">
                            Read the Healegend Center case study
                          </Link>
                        )}
                      </motion.div>
                    ))}
                </div>
              ) : data.videos ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {data.videos.map((url, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div className="relative w-full max-w-[280px] aspect-[9/16] rounded-[3rem] border-[12px] border-black bg-black overflow-hidden shadow-2xl hover:scale-[1.02] transition-transform">
                        <iframe src={url} className="w-full h-full" frameBorder="0" allowFullScreen />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={slug === "event-production-coverage" || slug === "outdoor-advertising" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" : "columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"}>
                  {data.gallery?.map((imgName, index) => (
                    <motion.div key={index} 
                      className={`relative group rounded-[2rem] overflow-hidden border border-black/[0.08] bg-gray-50 shadow-sm hover:shadow-xl transition-all duration-500 ${slug !== "event-production-coverage" && slug !== "outdoor-advertising" ? "break-inside-avoid mb-6" : ""}`}
                    >
                      <Image
                        src={`/services/${slug}/${imgName}`}
                        alt={`${data.title} portfolio project ${index + 1}`}
                        width={1000}
                        height={1000}
                        sizes="(max-width: 768px) 92vw, (max-width: 1200px) 45vw, 320px"
                        className="h-auto w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <div className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl bg-yellow-400 p-8 md:p-12">
          <h2 className="text-2xl md:text-4xl font-black">A tailored scope starts with a conversation.</h2>
          <p className="mt-3 max-w-2xl text-black/75">Tell us about your goals and we&rsquo;ll shape a quote around the work you need.</p>
          <Link href={quoteHref} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-black px-6 py-3 font-bold text-white hover:bg-white hover:text-black transition-colors">
            Request a Quote
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}