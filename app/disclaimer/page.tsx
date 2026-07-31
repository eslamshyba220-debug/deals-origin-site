import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Disclaimer",
};

export default function DisclaimerPage() {
  const disclaimer = readFileSync(
    join(process.cwd(), "app", "disclaimer", "disclaimer.txt"),
    "utf8",
  );

  return (
    <main className="min-h-screen bg-white text-black selection:bg-yellow-400 selection:text-black overflow-x-hidden">
      <Navbar />

      <article className="mx-auto w-full max-w-4xl px-6 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:px-10 lg:pb-28 lg:pt-40">
        <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-7 text-black/80 sm:text-base sm:leading-8">
          {disclaimer}
        </pre>
      </article>

      <Footer />
    </main>
  );
}
