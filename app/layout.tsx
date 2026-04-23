import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react"; 
import { SpeedInsights } from "@vercel/speed-insights/next"; 
import MobileNav from "@/components/MobileNav"; 
import "./globals.css"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Deals Origin - Marketing",
    template: "%s | Deals Origin - Marketing"
  },
  description: "Deals Origin is a premium media production and digital marketing agency specializing in cinematic storytelling and strategic digital growth.",
  
  manifest: "/manifest.json",
  metadataBase: new URL("https://www.dealsorigin.com"),
  
  openGraph: {
    title: "Deals Origin - Marketing",
    description: "Transforming visions into reality through elite media production and marketing.",
    url: "https://www.dealsorigin.com",
    siteName: "Deals Origin",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },

  icons: {
    icon: [
      { url: "/mylogo.png?v=5" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" }
    ],
    apple: [
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" }
    ],
  },

  appleWebApp: {
    capable: true,
    statusBarStyle: "default", // غيرناها لـ default عشان تضمن ثبات السكرول في Safari
    title: "Deals Origin",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* - شيلنا أي قيود على الـ height من هنا عشان نسمح بالـ Scrolling الطبيعي.
          - الـ overflow-x-hidden موجود في الـ CSS عشان يمنع الاهتزاز العرضي فقط.
      */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black selection:bg-yellow-400 selection:text-black`}>
        
        {/* المحتوى الرئيسي للموقع */}
        <main>
          {children}
        </main>

        {/* شريط التنقل السفلي للموبايل */}
        <MobileNav /> 

        <Analytics /> 
        <SpeedInsights />
      </body>
    </html>
  );
}