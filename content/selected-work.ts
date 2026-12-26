/*
 * Homepage "Selected Work": 3–4 of the strongest projects, one per client and
 * service, chosen for the quality of the visual. Every line describes work
 * already documented elsewhere on the site (case studies, service galleries,
 * content/billboards.ts). Do not add results or metrics without an approved source.
 *
 * `imageClass` sets the crop. Check it at 360–430 px wide: the frame is 4:3.
 */
type Text = { en: string; ar: string };

export type SelectedProject = {
  name: Text;
  service: Text;
  line: Text;
  image: string;
  alt: Text;
  imageClass: string;
  /** Optional frame colour behind images shown with object-contain. */
  frame?: string;
  href: { en: string; ar: string };
};

export const selectedWork: SelectedProject[] = [
  {
    name: { en: "SUN Oncology Center", ar: "مركز صن لعلاج الأورام" },
    service: { en: "Social media campaigns", ar: "حملات السوشيال ميديا" },
    line: {
      en: "Pink October and Movember awareness campaigns that turn sensitive medical topics into clear, hopeful content.",
      ar: "حملات توعية لأكتوبر الوردي وموفمبر تقدّم موضوعات طبية حساسة بأسلوب واضح ومليء بالأمل.",
    },
    image: "/partners/sun-oncology-center-cover.jpg",
    alt: {
      en: "SUN Oncology Center awareness campaign posts designed by Deals Origin",
      ar: "منشورات حملات التوعية لمركز صن لعلاج الأورام من تصميم Deals Origin",
    },
    imageClass: "object-cover object-center",
    href: { en: "/partners/sun-oncology-center", ar: "/ar/partners/sun-oncology-center" },
  },
  {
    name: { en: "Dr. Gamal El-Sawah", ar: "د. جمال السواح" },
    service: { en: "Website design & development", ar: "تصميم وتطوير المواقع" },
    line: {
      en: "A bilingual website with light and dark modes for a consultant in primary care and early cancer detection.",
      ar: "موقع ثنائي اللغة بوضعين فاتح وداكن لاستشاري الرعاية الأولية والكشف المبكر عن الأورام.",
    },
    image: "/home/selected/gamal-elsawah-website.png",
    alt: {
      en: "Homepage of the Dr. Gamal El-Sawah website built by Deals Origin",
      ar: "الصفحة الرئيسية لموقع د. جمال السواح من تطوير Deals Origin",
    },
    imageClass: "object-contain object-center",
    frame: "bg-[#020617]",
    href: { en: "/services/website-development", ar: "/ar/services/website-development" },
  },
  {
    name: { en: "EndoEgypt 2025", ar: "EndoEgypt 2025" },
    service: { en: "Event photography & coverage", ar: "تصوير وتغطية الفعاليات" },
    line: {
      en: "On-site photo coverage of the 9th Annual International Congress of GIT Endoscopy.",
      ar: "تغطية فوتوغرافية في الموقع للمؤتمر الدولي السنوي التاسع لمناظير الجهاز الهضمي.",
    },
    image: "/services/event-production-coverage/10.jpg",
    alt: {
      en: "Speakers and organisers on stage at EndoEgypt 2025, photographed by Deals Origin",
      ar: "المتحدثون والمنظمون على المسرح في مؤتمر EndoEgypt 2025 بعدسة Deals Origin",
    },
    imageClass: "object-cover object-center",
    href: { en: "/services/event-production-coverage", ar: "/ar/services/event-production-coverage" },
  },
  {
    name: { en: "Al Hal Maa Amira", ar: "الحل مع أميرة" },
    service: { en: "Outdoor advertising", ar: "الإعلانات الخارجية" },
    line: {
      en: "A rooftop billboard announcing the TV programme and its weekly airtime.",
      ar: "لوحة إعلانية أعلى مبنى تعلن عن البرنامج التلفزيوني وموعد عرضه الأسبوعي.",
    },
    image: "/services/outdoor-advertising/1.jpg",
    alt: {
      en: "Rooftop billboard for the TV programme Al Hal Maa Amira",
      ar: "لوحة إعلانية أعلى مبنى لبرنامج «الحل مع أميرة»",
    },
    imageClass: "object-cover object-[50%_34%]",
    href: { en: "/services/outdoor-advertising", ar: "/ar/services/outdoor-advertising" },
  },
];
