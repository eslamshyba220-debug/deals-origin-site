import type { GalleryItem } from "@/content/billboards";

/*
 * "Our Print Work" gallery on /services/printing-production and its Arabic page.
 * The section appears automatically once this list has at least one entry.
 *
 * Use only approved photos of finished print projects Deals Origin delivered
 * (no stock photos, mockups, or supplier samples). Save them in
 * public/services/printing-production/ as JPGs, about 1600px on the long edge,
 * in 4:3 landscape so they fit the gallery frame.
 *
 * For each photo:
 *   title   the printed item; add the client name only if approved for public use
 *   detail  the part Deals Origin delivered (design, print management, finishing, …)
 *
 * Example entry:
 * {
 *   src: "/services/printing-production/1.jpg",
 *   title: { en: "Tri-fold clinic brochure", ar: "بروشور ثلاثي الطي لعيادة" },
 *   detail: { en: "Design, print supervision, and delivery", ar: "التصميم ومتابعة الطباعة والتسليم" },
 * },
 */
export const printWork: GalleryItem[] = [];
