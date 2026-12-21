import Image from "next/image";
import type { GalleryItem } from "@/content/billboards";

export default function CaptionedGallery({ items, lang }: { items: GalleryItem[]; lang: "en" | "ar" }) {
  return (
    <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.src}>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-black/[0.08] bg-gray-50">
              <Image
                src={item.src}
                alt={`${item.title[lang]}: ${item.detail[lang]}`}
                fill
                sizes="(max-width: 640px) 92vw, 600px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4">
              <p className="text-lg font-black">{item.title[lang]}</p>
              <p className="mt-1 leading-relaxed text-black/65">{item.detail[lang]}</p>
              {item.area && <p className="mt-1 text-sm text-black/65">{item.area[lang]}</p>}
              {item.handled && <p className="mt-1 text-sm text-black/65">{item.handled[lang]}</p>}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
