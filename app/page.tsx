import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// استيراد السكاشن الأساسية
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Partners from "@/components/sections/Partners";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Contact from "@/components/sections/Contact";

// استيراد سكاشن التوسع المستقبلي (Coming Soon)
import AcademySection from "@/components/sections/AcademySection";
import AssetsSection from "@/components/AssetsSection";

export const metadata: Metadata = {
  title: "Deals Origin | Digital Marketing & Creative Agency",
  description: "A result-driven digital marketing agency based in Alexandria, Egypt. Specialized in Media Production, Web Designing, Paid Ads, and Brand Strategy to turn attention into measurable revenue.",
  keywords: [
    "Deals Origin",
    "Deals Origin Marketing",
    "Digital Marketing Agency Egypt",
    "Media Production Alexandria",
    "Web Designing Next.js",
    "Paid Ads Specialist",
    "Brand Strategy",
    "Social Media Campaigns",
    "Performance Marketing",
    "Content Creation",
  ],
  openGraph: {
    title: "Deals Origin | Architecting Digital Dominance",
    description: "Transforming brands through cinematic content and strategic digital growth.",
    url: "https://www.dealsorigin.com",
    siteName: "Deals Origin",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Deals Origin Agency Branding" }],
    locale: "en_US",
    type: "website",
  },
  alternates: { canonical: "https://www.dealsorigin.com" },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black selection:bg-yellow-400 selection:text-black overflow-x-hidden">
      
      {/* 1. القائمة العلوية */}
      <Navbar /> 
      
      {/* 2. القسم الرئيسي (Hero) */}
      <Hero />
      
      {/* 3. من نحن (About) */}
      <About />
      
      {/* 4. خدماتنا (Services) */}
      <Services />

      {/* 5. عملائنا والشركاء (Partners) */}
      <Partners />
      
      {/* 6. معرض الأعمال (Work) */}
      <Work />

      {/* 7. سكشن القوالب للمصممين - Coming Soon */}
      <AssetsSection />

      {/* 8. سكشن الأكاديمية والكورسات - Coming Soon */}
      <AcademySection />
      
      {/* 9. التواصل (Contact) */}
      <Contact />

      {/* 10. التذييل (Footer) */}
      <Footer />
      
    </main>
  );
}