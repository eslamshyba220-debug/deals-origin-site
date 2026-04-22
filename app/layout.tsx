import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react"; 
import { SpeedInsights } from "@vercel/speed-insights/next"; 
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
  description: "Deals Origin is a premium media production and digital marketing agency specializing in cinematic storytelling, branding, and high-performance digital strategies.",
  keywords: [
    "Media Production", 
    "Digital Marketing Agency", 
    "Cinematography", 
    "Branding", 
    "Deals Origin", 
    "Video Marketing", 
    "Social Media Strategy"
  ],
  authors: [{ name: "Deals Origin Team" }],
  creator: "Deals Origin",
  metadataBase: new URL("https://www.dealsorigin.com"),
  
  openGraph: {
    title: "Deals Origin - Marketing",
    description: "Transforming visions into reality through elite media production and marketing.",
    url: "https://www.dealsorigin.com",
    siteName: "Deals Origin",
    images: [
      {
        url: "/og-image.jpg", 
        width: 1200,
        height: 630,
        alt: "Deals Origin - Media Production Excellence",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  
  twitter: {
    card: "summary_large_image",
    title: "Deals Origin - Marketing",
    description: "Cinematic storytelling and strategic marketing.",
    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/mylogo.png?v=5", 
    shortcut: "/mylogo.png?v=5",
    apple: "/mylogo.png?v=5",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // تم حذف كلمة dark لإيقاف الثيم الليلي الإجباري
    <html lang="en" className="scroll-smooth">
      {/* تعديل الـ body:
          - bg-white: لجعل الخلفية بيضاء بالكامل
          - text-black: لجعل النص الأساسي أسود
          - selection: تم تعديل لون التحديد ليكون خلفية صفراء ونص أسود كما طلبت
      */}
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black selection:bg-yellow-400 selection:text-black`}>
        {children}
        <Analytics /> 
        <SpeedInsights />
      </body>
    </html>
  );
}