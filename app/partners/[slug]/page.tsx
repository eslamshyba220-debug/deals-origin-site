import Image from "next/image";
import Link from "next/link";

const PARTNERS: Record<string, any> = {
  "dofdaa-pharmacy": {
    name: "Dofdaa Pharmacy",
    industry: "Pharmaceutical & Healthcare",
    services: ["Social Media Marketing", "Product Photography", "Brand Growth"],
    logo: "/brands/1.jpg",
    heroImage: "/partners/dofdaa-cover.jpg",
    overview: "Dofdaa Pharmacy needed to transform from a local pharmacy into a trusted digital health advisor. The challenge was to balance promotional offers with high-value medical tips that build long-term loyalty.",
    work: ["Created an 'Expert Advice' content series.", "Professional product photography.", "Fast-response system.", "Seasonal health campaigns."],
    results: ["45% Increase in online engagement", "3x Growth in monthly inquiries", "Established a premium brand image"]
  },
  "royal-pets": {
    name: "Royal Pets",
    industry: "Pet Care & Veterinary",
    services: ["Content Creation", "Community Management", "Paid Ads"],
    logo: "/brands/2.jpg",
    heroImage: "/partners/royal-pets-cover.jpg",
    overview: "Royal Pets aimed to become the go-to destination for pet lovers. We focused on emotional storytelling, highlighting the bond between pets and owners.",
    work: ["Visual storytelling through reels.", "Community building strategies.", "Targeted Meta Ads.", "Influencer collaborations."],
    results: ["Significant increase in clinic bookings", "200% growth in organic reach", "Highly engaged community"]
  },
  "ghareeb-lighting": {
    name: "Ghareeb Lighting",
    industry: "Luxury Lighting & Home Decor",
    services: ["Media Production", "Branding", "Social Media Management"],
    logo: "/brands/3.jpg",
    heroImage: "/partners/ghareeb-cover.jpg",
    overview: "Ghareeb is a name synonymous with luxury. Our task was to capture the intricate details of their chandeliers through high-end cinematography.",
    work: ["Produced cinematic product videos.", "Curated a 'Gallery-style' feed.", "Developed a luxury brand voice.", "Targeted ads for interior designers."],
    results: ["Market leader positioning", "Higher conversion on premium collections", "Increased B2B partnerships"]
  },
  "healegend-medical": {
    name: "Healegend Center",
    industry: "Specialized Medical Care",
    services: ["Full Digital Marketing", "Photography", "Strategy"],
    logo: "/brands/4.jpg",
    heroImage: "/partners/healegend-cover.jpg",
    overview: "A specialized medical center requiring a sensitive yet professional marketing approach focusing on patient success stories.",
    work: ["Documented patient journeys.", "SEO-optimized content strategy.", "Professional clinic photography.", "Educational webinars."],
    results: ["Top-rated center in its specialty", "Consistent flow of high-quality leads", "Strong digital credibility"]
  },
  "forsha-academy": {
    name: "Forsha Academy",
    industry: "Education & Skill Development",
    services: ["Lead Generation", "Social Media Marketing"],
    logo: "/brands/5.jpg",
    heroImage: "/partners/forsha-cover.jpg",
    overview: "Forsha wanted to scale their student enrollments. We built a conversion-focused funnel that turned interest into registered students.",
    work: ["Developed a lead magnet strategy.", "High-converting ad creatives.", "Managed student community groups.", "Automated follow-up systems."],
    results: ["Record-breaking enrollment numbers", "Lowered cost-per-lead by 30%", "Dominant presence in the niche"]
  },
  "dr-gamal-alsawah": {
    name: "Dr. Gamal Al-Sawah",
    industry: "Primary Care Consultant",
    services: ["Personal Branding", "Content Creation"],
    logo: "/brands/6.jpg",
    heroImage: "/partners/gamal-sawah-cover.jpg",
    overview: "Elevating the digital presence of a reputable consultant. We focused on humanizing the brand and making medical advice accessible.",
    work: ["Daily medical tips in video format.", "Personal brand photography.", "Managing patient testimonials.", "Strategic Facebook presence."],
    results: ["Increased clinic appointments", "Stronger personal authority", "Wide organic reach for videos"]
  },
  "dabka-aljabal": {
    name: "Dabka Al-Jabal",
    industry: "Restaurant & Hospitality",
    services: ["Food Photography", "Social Media Management"],
    logo: "/brands/7.jpg",
    heroImage: "/partners/dabka-cover.jpg",
    overview: "Dabka Al-Jabal is all about the experience. We used vibrant social media tactics to make their menu irresistible.",
    work: ["High-speed food cinematography.", "Influencer tasting events.", "Strategic weekend promotions.", "Engaging customer content."],
    results: ["Consistent 'Fully Booked' status", "Viral reach on food content", "35% increase in delivery orders"]
  },
  "dr-asmaa-gomaa": {
    name: "Dr. Asmaa Gomaa",
    industry: "Clinical Nutritionist",
    services: ["Strategy", "Social Media", "Media Production"],
    logo: "/brands/8.jpg",
    heroImage: "/partners/asmaa-gomaa-cover.jpg",
    overview: "Dr. Asmaa needed a lifestyle-focused brand that moved away from traditional dieting talk towards 'Healthy Living'.",
    work: ["Healthy recipe video production.", "Lifestyle-oriented content pillars.", "Success story montages.", "Interactive diet challenges."],
    results: ["Massive growth in consultations", "High engagement from health audience", "Successful digital program launch"]
  },
  "brothers-steel": {
    name: "Brothers Steel",
    industry: "Steel & Industrial Trade",
    services: ["B2B Marketing", "Corporate Branding"],
    logo: "/brands/9.jpg",
    heroImage: "/partners/brothers-steel-cover.jpg",
    overview: "Industrial marketing requires a professional and robust image. We helped them stand out in a competitive B2B market.",
    work: ["Corporate brand identity refresh.", "Showcasing large-scale projects.", "B2B targeted advertising.", "Professional industrial photography."],
    results: ["Increased B2B contract inquiries", "Stronger corporate credibility", "Modernized digital footprint"]
  },
  "toothtown-dental": {
    name: "ToothTown Dental",
    industry: "Pediatric Dentistry",
    services: ["Social Media", "Video Production"],
    logo: "/brands/12.jpg",
    heroImage: "/partners/toothtown-cover.jpg",
    overview: "Making the dentist fun for kids through a friendly, colorful, and fear-free environment using creative media.",
    work: ["'Behind the scenes' fun videos.", "Parent education content series.", "Vibrant clinic visuals.", "Managing patient reviews."],
    results: ["Highly trusted by parents", "Consistent new patient growth", "Strongest pediatric brand locally"]
  },
  "healthy-cookware": {
    name: "Healthy Cookware",
    industry: "Premium Kitchenware",
    services: ["E-commerce Marketing", "Product Shooting"],
    logo: "/brands/13.jpg",
    heroImage: "/partners/cookware-cover.jpg",
    overview: "Selling quality through visuals. We showcased durability and health benefits through lifestyle cooking content.",
    work: ["High-end product photography.", "Cooking demonstration videos.", "Performance-based Ads.", "Collaborations with home chefs."],
    results: ["Direct boost in e-commerce sales", "Lowered cost per purchase", "High return on ad spend (ROAS)"]
  }
};

export default async function PartnerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const partner = PARTNERS[slug];

  // ده عشان لو الصورة مش بتظهر في الـ Local عندك يطبع لك الـ slug الغلط في الـ Terminal
  if (!partner) {
    console.log("Missing Slug:", slug);
    return <div className="min-h-screen bg-black text-white flex items-center justify-center font-bold tracking-widest uppercase">Case Study Coming Soon...</div>;
  }

  return (
    <main className="bg-black text-white min-h-screen">
      
      {/* 🖼️ Hero Image - واضحة 100% وبمقاس موبايل مظبوط */}
      <section className="relative w-full aspect-[4/3] md:aspect-auto md:h-[75vh] border-b border-white/5 overflow-hidden">
        <Image 
          src={partner.heroImage} 
          alt={partner.name} 
          fill 
          priority
          className="object-cover opacity-100 z-0 transition-transform duration-1000" 
        />
      </section>

      {/* 🏷️ Header Section */}
      <section className="relative z-10 bg-black">
        <div className="mx-auto max-w-5xl px-6 py-10 md:py-16 w-full">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
             {/* Logo - مقاس ثابت وشيك */}
             <div className="rounded-2xl border border-white/10 bg-white p-3 shadow-xl flex-shrink-0">
               <Image 
                 src={partner.logo} 
                 alt={`${partner.name} Logo`} 
                 width={160} 
                 height={80} 
                 className="h-10 md:h-14 w-auto object-contain" 
               />
             </div>
             {/* Name & Industry */}
             <div className="space-y-2">
                <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none">{partner.name}</h1>
                <p className="text-yellow-400 font-bold uppercase tracking-[0.3em] text-[10px] md:text-sm">{partner.industry}</p>
             </div>
          </div>
        </div>
      </section>

      {/* 📝 Content Grid */}
      <div className="mx-auto max-w-5xl px-6 py-16 grid md:grid-cols-3 gap-12 md:gap-16 border-t border-white/5">
        <div className="md:col-span-2 space-y-16">
          <section>
            <h2 className="text-xl md:text-2xl font-black border-l-4 border-yellow-400 pl-6 mb-8 uppercase tracking-tight">The Challenge</h2>
            <p className="text-white/70 leading-relaxed text-lg md:text-xl font-light italic">"{partner.overview}"</p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-black border-l-4 border-yellow-400 pl-6 mb-8 uppercase tracking-tight">Strategic Execution</h2>
            <ul className="grid gap-4">
              {partner.work.map((item: string, i: number) => (
                <li key={i} className="flex gap-5 p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-all group">
                  <span className="text-yellow-400 font-black text-xl opacity-50 group-hover:opacity-100">0{i+1}</span>
                  <span className="text-white/80 text-lg leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 📊 Sidebar Impact */}
        <aside className="space-y-10">
          <div className="rounded-[2.5rem] bg-yellow-400 p-8 md:p-10 text-black shadow-2xl shadow-yellow-400/20 transform md:-translate-y-20">
             <h2 className="text-2xl font-black uppercase mb-6 leading-none tracking-tighter">The Impact</h2>
             <ul className="space-y-5">
               {partner.results.map((r: string, i: number) => (
                 <li key={i} className="font-extrabold flex gap-3 text-lg leading-tight">
                   <span className="opacity-30">•</span> {r}
                 </li>
               ))}
             </ul>
          </div>
          
          <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-8">
             <h3 className="font-black uppercase text-xs tracking-widest mb-6 text-white/40">Services</h3>
             <div className="flex flex-wrap gap-2">
               {partner.services.map((s: string) => (
                 <span key={s} className="text-[10px] font-bold px-4 py-2 rounded-full border border-white/10 bg-black text-white/70 uppercase">{s}</span>
               ))}
             </div>
          </div>
        </aside>
      </div>

      {/* 🚀 CTA */}
      <section className="py-24 bg-white/[0.02] text-center border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8">Ready to Scale?</h2>
          <Link 
            href="/#contact" 
            className="inline-block px-12 py-5 rounded-full bg-yellow-400 text-black font-black uppercase text-sm tracking-widest hover:bg-white hover:scale-105 transition-all"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </main>
  );
}