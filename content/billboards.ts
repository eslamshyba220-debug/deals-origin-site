/*
 * Photos of installed boards only. Campaign names are read from the boards
 * themselves. Add `area` and `handled` once the team confirms them, and do not
 * mention booking availability without confirmation.
 */
type Text = { en: string; ar: string };

export type GalleryItem = {
  src: string;
  title: Text;
  detail: Text;
  area?: Text;
  handled?: Text;
};

export const billboards: GalleryItem[] = [
  {
    src: "/services/outdoor-advertising/1.jpg",
    title: { en: "Al Hal Maa Amira", ar: "الحل مع أميرة" },
    detail: { en: "Rooftop billboard for a TV programme", ar: "لوحة إعلانية أعلى مبنى لبرنامج تلفزيوني" },
  },
  {
    src: "/services/outdoor-advertising/3.jpg",
    title: { en: "Almajd Physical Therapy", ar: "مركز المجد للعلاج الطبيعي" },
    detail: { en: "Street-level sign for a physical therapy centre", ar: "لوحة على مستوى الشارع لمركز علاج طبيعي" },
  },
  {
    src: "/services/outdoor-advertising/4.jpg",
    title: { en: "قرية كمنه", ar: "قرية كمنه" },
    detail: { en: "Large-format billboard for a grill restaurant", ar: "لوحة إعلانية كبيرة لمطعم مشويات" },
  },
  {
    src: "/services/outdoor-advertising/5.jpg",
    title: { en: "Candy Club", ar: "Candy Club" },
    detail: { en: "Street sign for a grand opening", ar: "لوحة شارع لإعلان افتتاح" },
  },
];
