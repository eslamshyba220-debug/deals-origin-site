import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react"; 
import { SpeedInsights } from "@vercel/speed-insights/next"; 
import MobileNav from "@/components/MobileNav"; 
import "./globals.css"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap', // يسرع ظهور النص فوراً
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "Deals Origin — Your Growth Is Our Deal",
    template: "%s | Deals Origin"
  },
  description: "A strategy-first marketing agency in Alexandria, Egypt. Campaigns, creative production, and websites for growing businesses.",
  manifest: "/manifest.json",
  metadataBase: new URL("https://www.dealsorigin.com"),
  openGraph: {
    title: "Deals Origin — Your Growth Is Our Deal",
    description: "Strategy-first marketing, creative production, and websites for growing businesses.",
    url: "https://www.dealsorigin.com",
    siteName: "Deals Origin",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: [{ url: "/mylogo.png?v=5" }, { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/icon-192x192.png", sizes: "192x192", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black selection:bg-yellow-400 selection:text-black`}>
        <main>{children}</main>
        <MobileNav /> 
        <Analytics /> 
        <SpeedInsights />
      </body>
    </html>
  );
}