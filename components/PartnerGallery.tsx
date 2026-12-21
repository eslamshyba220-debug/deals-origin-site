"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PartnerImage, PartnerReel } from "@/content/partners";

type Lang = "en" | "ar";

const text = {
  en: {
    heading: "Selected Work",
    reels: "Reels",
    image: (name: string, i: number, n: number) => `${name} — work sample ${i} of ${n}`,
    open: "Open larger",
    reel: (name: string, i: number) => `${name} — reel ${i}`,
    close: "Close",
    previous: "Previous image",
    next: "Next image",
  },
  ar: {
    heading: "من أعمالنا",
    reels: "الريلز",
    image: (name: string, i: number, n: number) => `${name} — نموذج ${i} من ${n}`,
    open: "عرض بحجم أكبر",
    reel: (name: string, i: number) => `${name} — ريل ${i}`,
    close: "إغلاق",
    previous: "الصورة السابقة",
    next: "الصورة التالية",
  },
};

const headingClass = (lang: Lang) =>
  lang === "ar" ? "text-lg font-black text-black/60" : "text-sm font-black uppercase tracking-[0.4em] text-black/40";

function Posts({ posts, name, lang }: { posts: PartnerImage[]; name: string; lang: Lang }) {
  const t = text[lang];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : posts[index];

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
    document.documentElement.style.setProperty("overflow", "hidden", "important");
  };
  const onClosed = () => {
    setIndex(null);
    document.documentElement.style.removeProperty("overflow");
  };
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + posts.length) % posts.length));
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    // In right-to-left pages the next image is on the left.
    const forward = lang === "ar" ? "ArrowLeft" : "ArrowRight";
    step(e.key === forward ? 1 : -1);
  };

  const control =
    "inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-yellow-500 hover:text-black transition-colors";

  return (
    <>
      <ul className="grid grid-cols-2 items-start gap-3 md:gap-6 lg:grid-cols-3">
        {posts.map((post, i) => (
          <li key={post.src}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`${t.image(name, i + 1, posts.length)} — ${t.open}`}
              className="block w-full cursor-zoom-in rounded-2xl border border-white/10 bg-neutral-950 p-1.5 shadow-lg transition-transform duration-300 hover:-translate-y-1 md:rounded-3xl md:p-2.5"
            >
              <Image
                src={post.src}
                alt=""
                width={post.width}
                height={post.height}
                sizes="(max-width: 1023px) 48vw, 400px"
                className="h-auto w-full rounded-xl md:rounded-2xl"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={onClosed}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        aria-label={t.heading}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-4 text-white open:flex open:flex-col open:items-center open:justify-center open:gap-4"
      >
        {current && index !== null && (
          <>
            <Image
              key={current.src}
              src={current.src}
              alt={t.image(name, index + 1, posts.length)}
              width={current.width}
              height={current.height}
              sizes="100vw"
              className="h-auto min-h-0 w-auto max-w-full rounded-2xl object-contain"
              style={{ maxHeight: "calc(100dvh - 7rem)" }}
            />
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => step(-1)} aria-label={t.previous} className={control}>
                <ChevronLeft aria-hidden className="rtl:rotate-180" />
              </button>
              <span dir="ltr" aria-live="polite" className="min-w-16 text-center text-sm font-bold">
                {index + 1} / {posts.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label={t.next} className={control}>
                <ChevronRight aria-hidden className="rtl:rotate-180" />
              </button>
              <button type="button" onClick={() => dialogRef.current?.close()} aria-label={t.close} className={control}>
                <X aria-hidden />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

function Reels({ reels, name, lang }: { reels: PartnerReel[]; name: string; lang: Lang }) {
  const listRef = useRef<HTMLUListElement>(null);
  const pauseOthers = (playing: HTMLVideoElement) =>
    listRef.current?.querySelectorAll("video").forEach((video) => {
      if (video !== playing) video.pause();
    });

  return (
    <ul ref={listRef} className="grid max-w-3xl grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:gap-6">
      {reels.map((reel, i) => (
        <li key={reel.video} className="rounded-3xl border border-white/10 bg-neutral-950 p-2 shadow-lg md:p-2.5">
          <video
            src={reel.video}
            poster={reel.poster}
            preload="none"
            playsInline
            controls
            aria-label={text[lang].reel(name, i + 1)}
            onPlay={(e) => pauseOthers(e.currentTarget)}
            className="aspect-[9/16] w-full rounded-2xl bg-black object-cover"
          />
        </li>
      ))}
    </ul>
  );
}

/** "Selected Work" for a partner page. Renders nothing when there is nothing to show. */
export default function PartnerGallery({
  posts = [],
  reels = [],
  name,
  lang = "en",
}: {
  posts?: PartnerImage[];
  reels?: PartnerReel[];
  name: string;
  lang?: Lang;
}) {
  if (!posts.length && !reels.length) return null;
  const t = text[lang];

  return (
    <div className="mx-auto max-w-7xl space-y-20 px-5 pb-32 md:px-8">
      {posts.length > 0 && (
        <section className="space-y-10">
          <h2 className={headingClass(lang)}>{t.heading}</h2>
          <Posts posts={posts} name={name} lang={lang} />
        </section>
      )}
      {reels.length > 0 && (
        <section className="space-y-10">
          <h2 className={headingClass(lang)}>{t.reels}</h2>
          <Reels reels={reels} name={name} lang={lang} />
        </section>
      )}
    </div>
  );
}
