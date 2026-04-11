"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "201010701150";
const EMAIL = "info@dealsorigin.com";

const services: Record<string, any> = {
  "media-production": {
    title: "Media Production",
    subtitle: "High-end visual storytelling that captures attention.",
    heroImage: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=600&auto=format&fit=crop",
    paragraph: "Professional video production and photography are the core of modern marketing. We create cinematic content that tells your story and builds an emotional connection with your audience.",
    points: ["Professional Cinematography", "Creative Post-Production", "Color Grading", "Studio Photography"],
    outcomes: ["Cinematic Brand Look", "Higher Viral Potential", "Premium Content Library"],
  },
  "web-designing": {
    title: "Web Designing & Dev",
    subtitle: "High-performance websites built for conversion.",
    heroImage: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=600&auto=format&fit=crop",
    paragraph: "We don't just build websites; we create digital experiences. Our sites are fast, mobile-first, and optimized using Next.js to ensure your visitors turn into customers.",
    points: ["Next.js & React Development", "Custom UI/UX Design", "E-commerce Solutions", "SEO Optimization"],
    outcomes: ["Fast Load Times", "Professional Digital Home", "Better Conversion Rates"],
  },
  "content-creation": {
    title: "Content Creation",
    subtitle: "Crafting the messages that define your brand.",
    heroImage: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=600&auto=format&fit=crop",
    paragraph: "Content is king. We handle everything from scriptwriting to visual assets, ensuring every piece of content aligns with your brand's unique identity and business goals.",
    points: ["Daily Content Assets", "Video Scriptwriting", "Graphic Design", "Social Media Templates"],
    outcomes: ["Consistent Posting", "Clear Brand Voice", "Higher Audience Engagement"],
  },
  "paid-ads": {
    title: "Paid Ads Management",
    subtitle: "Strategic multi-platform advertising for maximum ROI.",
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1460925895917-afdab027d52f?q=80&w=600&auto=format&fit=crop",
    paragraph: "Stop guessing with your ad budget. We build data-driven campaigns across Google, Meta, and TikTok to ensure you reach the right people at the right time.",
    points: ["Strategic Targeting", "Conversion Tracking", "Budget Optimization", "Retargeting Funnels"],
    outcomes: ["Measurable Sales", "Lower Acquisition Costs", "Direct Revenue Growth"],
  },
  "brand-strategy": {
    title: "Brand Strategy & Positioning",
    subtitle: "Defining where you stand in a crowded market.",
    heroImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop",
    paragraph: "Success starts with a roadmap. We analyze your competitors and market trends to find your unique selling point, ensuring your brand stands out and stays relevant.",
    points: ["Competitor Analysis", "Market Research", "Unique Selling Point (USP)", "Brand Roadmap"],
    outcomes: ["Clear Market Edge", "Stronger Differentiation", "Long-term Scalability"],
  },
  "social-media-audits": {
    title: "Social Media Audits",
    subtitle: "Deep-dive analysis to fix what's not working.",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab027d52f?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
    paragraph: "An audit is a health check for your online presence. We identify bottlenecks in your funnel and provide actionable steps to improve your performance instantly.",
    points: ["Profile Optimization", "Engagement Analysis", "Funnel Check", "Performance Reports"],
    outcomes: ["Fixed Growth Issues", "Clear Action Plan", "Improved Channel Health"],
  },
  "content-marketing": {
    title: "Content Marketing",
    subtitle: "Value-driven content that sells without being 'salesy'.",
    heroImage: "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop",
    paragraph: "We help you build authority by providing value. Our content marketing strategy focuses on solving your customers' problems and positioning you as the go-to expert.",
    points: ["Blog & Article Strategy", "Educational Videos", "Newsletter Marketing", "Authority Building"],
    outcomes: ["High Customer Trust", "Organic Traffic Growth", "Thought Leadership"],
  },
  "social-media-growth": {
    title: "Social Media Growth",
    subtitle: "Rapidly expanding your reach and community.",
    heroImage: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1496200186974-4293800e2c20?q=80&w=600&auto=format&fit=crop",
    paragraph: "Growth isn't just about numbers; it's about the right numbers. We use viral tactics and engagement strategies to grow an audience that actually cares about your brand.",
    points: ["Follower Acquisition", "Viral Hook Testing", "Community Engagement", "Trend Monitoring"],
    outcomes: ["Larger Community", "Better Viral Potential", "Wider Brand Awareness"],
  },
  "meta-ads-management": {
    title: "Meta Ads Management",
    subtitle: "Dominating Facebook and Instagram advertising.",
    heroImage: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop",
    secondaryImage: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=600&auto=format&fit=crop",
    paragraph: "Maximize your presence on the world's most powerful social platforms. We specialize in Meta's algorithm to ensure your ads are shown to your ideal customers.",
    points: ["FB & IG Campaign Setup", "Pixel Integration", "Ad Creative Testing", "Scaling Strategy"],
    outcomes: ["Higher ROAS", "Precise Targeting", "Daily Lead Flow"],
  }
};

function SmallBtn({ href, children, variant = "ghost", external }: any) {
  const base = "inline-flex items-center justify-center rounded-full px-4 py-2 text-xs md:text-sm font-semibold transition";
  const styles = variant === "yellow" ? "bg-yellow-400 text-black hover:bg-yellow-300" : "border border-white/15 bg-white/5 text-white hover:bg-white/10";
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className={`${base} ${styles}`}>
      {children}
    </a>
  );
}

const FadeIn = ({ children }: { children: React.ReactNode }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: "easeOut" }}>
    {children}
  </motion.div>
);

export default function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params);
  const data = services[slug];
  const titleSafe = data?.title ?? "Deals Origin Services";
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Deals Origin, I want to discuss: ${titleSafe}`)}`;
  const emailLink = `mailto:${EMAIL}?subject=${encodeURIComponent(`Inquiry about ${titleSafe}`)}`;

  if (!data) {
    return (
      <main className="min-h-screen bg-black text-white grid place-items-center">
        <div className="text-center">
          <h1 className="text-4xl font-black">404</h1>
          <p className="mt-2 text-white/60">Service not found.</p>
          <Link href="/#services" className="mt-6 inline-block text-yellow-300 underline">← Back</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden isolate">
      <div className="absolute -right-60 top-20 w-[500px] h-[500px] md:w-[1200px] md:h-[1200px] bg-[url('/octobac.png')] bg-no-repeat bg-contain opacity-[0.08] pointer-events-none z-0" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <motion.div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div>
            <Link href="/#services" className="text-xs md:text-sm text-yellow-300 hover:underline uppercase tracking-widest font-medium">← All Services</Link>
            <h1 className="mt-3 text-4xl md:text-6xl font-black uppercase leading-none text-white tracking-tighter">
              {data.title.split(' ')[0]} <br/>
              <span className="text-yellow-400">{data.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="mt-4 text-white/70 text-lg md:text-xl max-w-xl font-medium">{data.subtitle}</p>
          </div>
          <div className="flex gap-2.5 sm:flex-col lg:flex-row">
            <SmallBtn href={emailLink}>Contact via Email</SmallBtn>
            <SmallBtn href={whatsappLink} external variant="yellow">Discuss on WhatsApp</SmallBtn>
          </div>
        </motion.div>

        <motion.div className="mt-12 relative aspect-[21/9] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
          <Image src={data.heroImage} alt={data.title} fill className="object-cover" priority sizes="100vw" />
        </motion.div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <FadeIn>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400"/> Service Overview
                </h2>
                <p className="mt-5 text-white/80 leading-relaxed text-lg italic border-l-4 border-yellow-400/50 pl-6">"{data.paragraph}"</p>
              </div>
            </FadeIn>
            <FadeIn>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                  <h2 className="text-xl font-bold text-white">Expected Outcomes</h2>
                  <ul className="mt-6 space-y-4 text-white/70">
                    {data.outcomes.map((o: string) => (
                      <li key={o} className="flex gap-3 text-sm font-medium">
                        <span className="mt-1.5 h-1.5 w-1.5 bg-yellow-400 rounded-full" /> {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/3] sm:aspect-auto">
                  <Image src={data.secondaryImage} alt="Process" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
              </div>
            </FadeIn>
          </div>
          <FadeIn>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 h-full">
              <h2 className="text-xl font-bold text-white">Key Inclusions</h2>
              <ul className="mt-6 space-y-3.5 text-white/70">
                {data.points.map((p: string) => (
                  <li key={p} className="flex gap-3 items-start text-sm bg-white/[0.03] border border-white/5 rounded-xl p-3.5">
                    <span className="mt-1 h-3.5 w-3.5 border-2 border-yellow-400 rounded-md grid place-items-center">
                      <span className="h-1.5 w-1.5 bg-yellow-400 rounded-sm"/>
                    </span> {p}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </main>
  );
}