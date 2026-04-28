import dynamic from 'next/dynamic';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";

// تحميل السكاشن بذكاء (Dynamic Loading)
const About = dynamic(() => import("@/components/sections/About"), { ssr: true });
const Services = dynamic(() => import("@/components/sections/Services"), { ssr: true });
const Partners = dynamic(() => import("@/components/sections/Partners"), { ssr: true });
const Work = dynamic(() => import("@/components/sections/Work"), { ssr: true });
const AssetsSection = dynamic(() => import("@/components/AssetsSection"), { ssr: true });
const AcademySection = dynamic(() => import("@/components/sections/AcademySection"), { ssr: true });
const Contact = dynamic(() => import("@/components/sections/Contact"), { ssr: true });

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black selection:bg-yellow-400 selection:text-black overflow-x-hidden">
      <Navbar /> 
      
      <Hero />
      
      {/* السكاشن دي هتتحمل "خلف الكواليس" وده بيسرع الصفحة جداً */}
      <About />
      <Services />
      <Partners />
      <Work />
      <AssetsSection />
      <AcademySection />
      <Contact />

      <Footer />
    </main>
  );
}