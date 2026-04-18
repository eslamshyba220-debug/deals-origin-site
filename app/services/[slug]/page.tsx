"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion"; 

import Navbar from "@/components/Navbar"; 
import Footer from "@/components/Footer";

const WHATSAPP_NUMBER = "201010701150";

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
  { title: "Healegend CD", url: "https://healegendcd.vercel.app/", img: "web-1.jpg" },
  { title: "Almajd Physical Therapy", url: "https://www.almajdphysicaltherapy.com/", img: "web-2.jpg" },
  { title: "Jamal Clinic", url: "https://jamal-clinic-six.vercel.app/", img: "web-3.jpg" },
];

const services: Record<string, any> = {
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
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg"]
  },
  "printing-production": {
    title: "Printing & Production",
    subtitle: "High-quality printed materials that reflect your brand identity offline.",
    paragraph: "We provide printing solutions for all your brand materials, ensuring consistency and high-quality production across all touchpoints.",
    points: ["Flyers & brochures", "Business cards", "Packaging materials", "Branding prints", "Production supervision"],
    outcomes: ["Consistent brand identity offline", "Professional printed materials", "Stronger brand perception"],
    noGallery: true // تم تفعيل هذا الخيار لإخفاء الصور تماماً لهذه الخدمة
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
    title: "Website Development",
    subtitle: "Modern, responsive websites designed to represent your brand and convert visitors.",
    paragraph: "We design and develop websites that reflect your brand identity while ensuring smooth user experience and clear communication of your services.",
    points: ["Responsive development", "Content structuring", "Basic SEO setup", "Performance optimization", "Website Design", "Website Creation"],
    outcomes: ["Better user experience", "Increased credibility", "Higher conversion potential", "Professional online presence"],
    webProjects: WEB_PROJECTS 
  }
};

function SmallBtn({ href, children, variant = "ghost", external }: any) {
  const base = "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold transition-all";
  const styles = variant === "yellow" ? "bg-yellow-400 text-black hover:bg-yellow-300 shadow-lg shadow-yellow-400/20" : "border border-white/15 bg-white/5 text-white hover:bg-white/10";
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className={`${base} ${styles}`}>
      {children}
    </a>
  );
}

export default function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params);
  const data = services[slug];

  if (!data) return <div className="bg-black min-h-screen text-white grid place-items-center font-black uppercase tracking-widest">Service Not Found</div>;

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I'm interested in ${data.title}`;

  return (
    <div className="bg-black text-white selection:bg-yellow-400 selection:text-black">
      <Navbar />

      <main className="min-h-screen relative overflow-hidden isolate pt-32 pb-20">
        <div className="absolute -right-60 top-0 w-[1000px] h-[1000px] bg-[url('/octobac.png')] bg-no-repeat bg-contain opacity-[0.05] pointer-events-none -z-10" />

        <div className="mx-auto max-w-7xl px-6">
          <div className="border-b border-white/10 pb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Link href="/#services" className="text-yellow-400 text-sm font-bold tracking-widest uppercase mb-4 block hover:translate-x-[-5px] transition-transform">
                ← All Services
              </Link>
              <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] max-w-4xl">
                {data.title.split(' ')[0]} <br/>
                <span className="text-yellow-400">{data.title.split(' ').slice(1).join(' ')}</span>
              </h1>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-10">
                <p className="text-xl md:text-2xl text-white/60 max-w-2xl font-medium leading-relaxed">
                  {data.subtitle}
                </p>
                <div className="flex-shrink-0">
                  <SmallBtn href={whatsappLink} external variant="yellow">Start Project</SmallBtn>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-20 grid lg:grid-cols-3 gap-12">
             <div className="lg:col-span-2 space-y-12">
                <section>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-yellow-400" /> Service Overview
                  </h2>
                  <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light">{data.paragraph}</p>
                </section>

                <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-[2rem]">
                    <h3 className="text-xl font-bold text-yellow-400 mb-6">Expected Outcomes</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {data.outcomes.map((o: string) => (
                        <div key={o} className="flex items-center gap-3 text-white/70 font-medium bg-white/5 p-4 rounded-xl border border-white/5">
                          <span className="text-yellow-400 text-lg">✓</span> {o}
                        </div>
                      ))}
                    </div>
                </div>
             </div>

             <aside className="bg-yellow-400 text-black p-8 rounded-[2rem] h-fit lg:sticky lg:top-28 shadow-xl shadow-yellow-400/10">
                <h3 className="text-xl font-black uppercase mb-6 tracking-tighter">Key Inclusions</h3>
                <ul className="space-y-4">
                  {data.points.map((p: string) => (
                    <li key={p} className="flex gap-3 items-start font-bold border-b border-black/10 pb-3">
                      <span className="mt-1 leading-none text-xl">•</span> {p}
                    </li>
                  ))}
                </ul>
             </aside>
          </div>

          {/* القسم التالي يظهر فقط إذا لم يكن خيار إخفاء المعرض مفعلاً */}
          {!data.noGallery && (
            <div className="mt-32">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                  Selected <span className="text-yellow-400">Work</span>
                </h2>
                <div className="h-[2px] flex-grow mx-8 bg-white/10 mb-4 hidden md:block" />
                <p className="text-white/40 font-mono text-sm uppercase tracking-[0.2em]">
                  [{ (data.gallery?.length || data.videos?.length || data.webProjects?.length || 0) } Items]
                </p>
              </div>

              {data.webProjects ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {data.webProjects.map((project: any, index: number) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group"
                      >
                        <a href={project.url} target="_blank" rel="noreferrer" className="block relative">
                          <div className="bg-zinc-800 h-8 rounded-t-xl flex items-center px-4 gap-2 border-x border-t border-white/10">
                            <div className="flex gap-1.5">
                              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                            </div>
                            <div className="flex-grow flex justify-center">
                              <div className="bg-black/20 text-[10px] text-white/40 px-6 py-1 rounded-full font-mono truncate max-w-[200px]">{project.url.replace('https://', '')}</div>
                            </div>
                          </div>
                          <div className="relative overflow-hidden border-x border-b border-white/10 rounded-b-xl aspect-video bg-zinc-900 shadow-2xl group-hover:border-yellow-400/40 transition-all duration-500">
                            <img 
                              src={`/services/website-development/${project.img}`} 
                              alt={project.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                <span className="bg-yellow-400 text-black px-6 py-2 rounded-full font-bold text-sm uppercase">Visit Live Site ↗</span>
                            </div>
                          </div>
                        </a>
                        <div className="mt-6 flex justify-between items-center">
                          <h4 className="text-xl font-black uppercase tracking-tight">{project.title}</h4>
                          <span className="text-[10px] font-mono text-white/30 tracking-widest uppercase">Development / Design</span>
                        </div>
                      </motion.div>
                    ))}
                </div>
              ) : data.videos ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                  {data.videos.map((url: string, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="flex flex-col items-center"
                    >
                      <div className="relative group w-full max-w-[280px] aspect-[9/16] rounded-[2.5rem] border-[8px] border-zinc-900 bg-zinc-950 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] outline outline-1 outline-white/10 hover:outline-yellow-400/40 transition-all duration-500">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-zinc-900 rounded-b-2xl z-20 flex justify-center items-start pt-1">
                          <div className="w-8 h-1 bg-zinc-800 rounded-full" />
                        </div>
                        <iframe 
                          src={url} 
                          className="w-full h-full scale-[1.02]" 
                          frameBorder="0" 
                          allowFullScreen 
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        />
                        <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5 rounded-[2rem] z-30" />
                      </div>
                      <div className="mt-6 flex flex-col items-center gap-1">
                          <span className="text-[10px] font-black text-yellow-400 uppercase tracking-widest bg-yellow-400/10 px-3 py-1 rounded-full">Creative Reel</span>
                          <span className="text-xs font-bold text-white/40 uppercase">Project #{index + 1}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className={slug === "event-production-coverage" || slug === "outdoor-advertising" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"}>
                  {data.gallery?.map((imgName: string, index: number) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className={`relative group rounded-2xl overflow-hidden border border-white/10 hover:border-yellow-400/50 transition-all bg-white/5 ${slug !== "event-production-coverage" && slug !== "outdoor-advertising" ? "break-inside-avoid mb-4" : ""}`}
                    >
                      <img 
                        src={`/services/${slug}/${imgName}`} 
                        alt={`Project ${index + 1}`} 
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest mb-1">Visual Work</span>
                            <span className="text-xs font-bold text-white uppercase tracking-tighter">View Detail</span>
                          </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
              
              <div className="mt-24 flex flex-col items-center justify-center border-t border-white/5 pt-12">
                <div className="w-1 h-12 bg-gradient-to-b from-yellow-400 to-transparent mb-6" />
                <p className="text-white/20 text-[10px] font-mono uppercase tracking-[0.4em]">End of Portfolio Gallery</p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}