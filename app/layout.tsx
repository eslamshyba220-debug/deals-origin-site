import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react"; 
import { SpeedInsights } from "@vercel/speed-insights/next"; // 1. استيراد أداة السرعة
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
  title: "deals-origin-site",
  description: "Official website for Deals Origin.",
  icons: {
    icon: "/mylogo.png?v=5", 
    shortcut: "/mylogo.png?v=5",
    apple: "/mylogo.png?v=5",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}>
        {children}
        <Analytics /> 
        <SpeedInsights /> {/* 2. إضافة أداة السرعة هنا */}
      </body>
    </html>
  );
}