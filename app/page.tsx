import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Partners from "@/components/sections/Partners";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* 1. القائمة العلوية */}
      <Navbar /> 
      
      {/* 2. القسم الرئيسي (Hero) */}
      <Hero />
      
      {/* 3. من نحن (About Us) - لتعريف العميل بالشركة أولاً */}
      <About />
      
      {/* 4. خدماتنا (Services) - ماذا نقدم؟ */}
      <Services />

      {/* 5. عملائنا (Partners) - من وثق بنا؟ */}
      <Partners />
      
      {/* 6. أعمالنا (Work/Portfolio) - نماذج من الشغل */}
      <Work />
      
      {/* 7. التواصل (Contact) - دعوة لاتخاذ إجراء */}
      <Contact />

      <Footer />
    </main>
  );
}