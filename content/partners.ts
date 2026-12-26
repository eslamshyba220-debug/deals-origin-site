import type { PartnerSlug } from "./partner-slugs";

export type PartnerImage = { src: string; width: number; height: number };
export type PartnerReel = { video: string; poster: string };

/** Same fields the original app/partners/* pages use, once per language. */
type PartnerText = {
  name: string;
  industry: string;
  services: string[];
  overview: string;
  work: string[];
  /** What Deals Origin delivered, shown in the case study sidebar. */
  delivered: string[];
};

export type Partner = {
  slug: PartnerSlug;
  logo: PartnerImage;
  heroImage: string;
  en: PartnerText;
  ar: PartnerText;
  posts: PartnerImage[];
  reels: PartnerReel[];
};

export const partners: Partner[] = [
  {
    slug: "sun-oncology-center",
    logo: { src: "/partners/sun-oncology-center/logo.png", width: 1587, height: 349 },
    heroImage: "/partners/sun-oncology-center-cover.jpg",
    en: {
      name: "SUN Oncology Center",
      industry: "Oncology & Cancer Care",
      services: [
        "Content planning",
        "Social media design",
        "Media production",
        "Video editing & motion graphics",
        "Captions",
        "Account management"
      ],
      overview: "Awareness campaigns and doctor videos for a specialized oncology center.",
      work: [
        "Turning sensitive medical topics into clear, hopeful awareness content — including Pink October and Movember campaigns."
      ],
      delivered: [
        "Pink October and Movember awareness campaigns",
        "Doctor videos with editing and motion graphics",
        "Content planning, captions, and account management"
      ]
    },
    ar: {
      name: "المركز التخصصي العالمي لعلاج الأورام (صن)",
      industry: "علاج الأورام",
      services: [
        "تخطيط المحتوى",
        "تصميم السوشيال ميديا",
        "الإنتاج الإعلامي",
        "مونتاج وموشن جرافيك",
        "كتابة الكابشن",
        "إدارة الحسابات"
      ],
      overview: "حملات توعية وفيديوهات للأطباء لمركز متخصص في علاج الأورام.",
      work: [
        "تحويل موضوعات طبية حساسة لمحتوى توعوي واضح ومليان أمل، ومنها حملات أكتوبر الوردي وموفمبر."
      ],
      delivered: [
        "حملات توعية لأكتوبر الوردي وموفمبر",
        "فيديوهات للأطباء بمونتاج وموشن جرافيك",
        "تخطيط المحتوى وكتابة الكابشن وإدارة الحسابات"
      ]
    },
    posts: [
      { src: "/partners/sun-oncology-center/posts/01.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/02.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/03.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/04.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/05.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/06.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/07.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/08.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/09.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/10.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/11.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/12.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/13.jpg", width: 880, height: 1100 },
      { src: "/partners/sun-oncology-center/posts/14.jpg", width: 880, height: 1100 }
    ],
    reels: [
      { video: "/partners/sun-oncology-center/reels/reel-1.mp4", poster: "/partners/sun-oncology-center/reels/reel-1-poster.jpg" },
      { video: "/partners/sun-oncology-center/reels/reel-2.mp4", poster: "/partners/sun-oncology-center/reels/reel-2-poster.jpg" }
    ]
  },
  {
    slug: "elite-clinic",
    logo: { src: "/partners/elite-clinic/logo.png", width: 438, height: 276 },
    heroImage: "/partners/elite-clinic-cover.jpg",
    en: {
      name: "Elite Clinic",
      industry: "Aesthetics & Dermatology",
      services: [
        "Social media design",
        "Media production",
        "Video editing",
        "Account management"
      ],
      overview: "Premium offer, before & after and doctor content for an aesthetic clinic.",
      work: [
        "A refined visual identity across posts and videos that makes every offer feel premium and trustworthy."
      ],
      delivered: [
        "Offer, before-and-after, and doctor content",
        "Post design and video editing in one premium visual style",
        "Account management"
      ]
    },
    ar: {
      name: "إيليت كلينك — مركز د. فردوس أبو مضاوي",
      industry: "تجميل وجلدية",
      services: [
        "تصميم السوشيال ميديا",
        "الإنتاج الإعلامي",
        "مونتاج الفيديو",
        "إدارة الحسابات"
      ],
      overview: "محتوى عروض وقبل وبعد وفيديوهات أطباء لعيادة تجميل.",
      work: [
        "هوية بصرية راقية في البوستات والفيديوهات تخلي كل عرض شكله مميز وموثوق."
      ],
      delivered: [
        "محتوى عروض وقبل وبعد وفيديوهات للأطباء",
        "تصميم البوستات ومونتاج الفيديو بهوية بصرية راقية واحدة",
        "إدارة الحسابات"
      ]
    },
    posts: [
      { src: "/partners/elite-clinic/posts/01.jpg", width: 1080, height: 1350 },
      { src: "/partners/elite-clinic/posts/02.jpg", width: 1080, height: 1350 },
      { src: "/partners/elite-clinic/posts/03.jpg", width: 1080, height: 1350 },
      { src: "/partners/elite-clinic/posts/04.jpg", width: 1080, height: 1350 },
      { src: "/partners/elite-clinic/posts/05.jpg", width: 1080, height: 1350 },
      { src: "/partners/elite-clinic/posts/06.jpg", width: 1080, height: 1350 },
      { src: "/partners/elite-clinic/posts/07.jpg", width: 1080, height: 1350 },
      { src: "/partners/elite-clinic/posts/08.jpg", width: 1090, height: 1350 }
    ],
    reels: [
      { video: "/partners/elite-clinic/reels/reel-1.mp4", poster: "/partners/elite-clinic/reels/reel-1-poster.jpg" },
      { video: "/partners/elite-clinic/reels/reel-2.mp4", poster: "/partners/elite-clinic/reels/reel-2-poster.jpg" }
    ]
  },
  {
    slug: "prima-life-clinic",
    logo: { src: "/partners/prima-life-clinic/logo.png", width: 1096, height: 445 },
    heroImage: "/partners/prima-life-clinic-cover.jpg",
    en: {
      name: "Prima Life Clinic",
      industry: "Aesthetics Clinic",
      services: [
        "Social media design",
        "Social media management",
        "Media production"
      ],
      overview: "Social content, offers and shooting for an aesthetic clinic.",
      work: [
        "Warm gold-and-brown offer cards and real clinic footage that build trust and drive bookings."
      ],
      delivered: [
        "Gold-and-brown offer cards",
        "Photo and video shot at the clinic",
        "Social media management"
      ]
    },
    ar: {
      name: "بريما لايف كلينك",
      industry: "عيادة تجميل",
      services: [
        "تصميم السوشيال ميديا",
        "إدارة السوشيال ميديا",
        "الإنتاج الإعلامي"
      ],
      overview: "محتوى سوشيال وعروض وتصوير لعيادة تجميل.",
      work: [
        "كروت عروض بالجولد والبني وتصوير حقيقي من العيادة لبناء الثقة وزيادة الحجوزات."
      ],
      delivered: [
        "كروت عروض بالجولد والبني",
        "تصوير صور وفيديو داخل العيادة",
        "إدارة السوشيال ميديا"
      ]
    },
    posts: [
      { src: "/partners/prima-life-clinic/posts/01.jpg", width: 1080, height: 1350 },
      { src: "/partners/prima-life-clinic/posts/02.jpg", width: 1080, height: 1350 },
      { src: "/partners/prima-life-clinic/posts/03.jpg", width: 1080, height: 1350 },
      { src: "/partners/prima-life-clinic/posts/04.jpg", width: 1080, height: 1350 },
      { src: "/partners/prima-life-clinic/posts/05.jpg", width: 1080, height: 1350 },
      { src: "/partners/prima-life-clinic/posts/06.jpg", width: 1080, height: 1350 },
      { src: "/partners/prima-life-clinic/posts/07.jpg", width: 1080, height: 1350 },
      { src: "/partners/prima-life-clinic/posts/08.jpg", width: 1080, height: 1350 },
      { src: "/partners/prima-life-clinic/posts/09.jpg", width: 1080, height: 1350 },
      { src: "/partners/prima-life-clinic/posts/10.jpg", width: 1080, height: 1350 },
      { src: "/partners/prima-life-clinic/posts/11.jpg", width: 1080, height: 1350 }
    ],
    reels: [
      { video: "/partners/prima-life-clinic/reels/reel-1.mp4", poster: "/partners/prima-life-clinic/reels/reel-1-poster.jpg" },
      { video: "/partners/prima-life-clinic/reels/reel-2.mp4", poster: "/partners/prima-life-clinic/reels/reel-2-poster.jpg" }
    ]
  },
  {
    slug: "al-ahram-home",
    logo: { src: "/partners/al-ahram-home/logo.png", width: 1525, height: 552 },
    heroImage: "/partners/al-ahram-home-cover.jpg",
    en: {
      name: "Al-Ahram Home",
      industry: "Home & Kitchenware Retail",
      services: [
        "Social media design",
        "Campaign creative",
        "Product content"
      ],
      overview: "Product posts and seasonal campaigns for a home and kitchenware store.",
      work: [
        "Making every product the star — new arrivals, Red Friday and offer campaigns built to sell."
      ],
      delivered: [
        "Product posts for new arrivals",
        "Red Friday and seasonal offer campaigns",
        "Campaign creative built around each product"
      ]
    },
    ar: {
      name: "الأهرام هوم",
      industry: "أدوات منزلية ومطابخ",
      services: [
        "تصميم السوشيال ميديا",
        "تصميم الحملات",
        "محتوى المنتجات"
      ],
      overview: "بوستات منتجات وحملات موسمية لمحل أدوات منزلية.",
      work: [
        "كل منتج هو البطل: وصل حديثًا، ريد فرايداي، وحملات عروض معمولة عشان تبيع."
      ],
      delivered: [
        "بوستات المنتجات الجديدة",
        "حملات ريد فرايداي والعروض الموسمية",
        "تصميمات حملات تجعل كل منتج هو البطل"
      ]
    },
    posts: [
      { src: "/partners/al-ahram-home/posts/01.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/02.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/03.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/04.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/05.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/06.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/07.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/08.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/09.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/10.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/11.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/12.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/13.jpg", width: 1100, height: 1100 },
      { src: "/partners/al-ahram-home/posts/14.jpg", width: 1100, height: 1100 }
    ],
    reels: []
  },
  {
    slug: "dr-amr-rayan",
    logo: { src: "/partners/dr-amr-rayan/logo.png", width: 735, height: 743 },
    heroImage: "/partners/dr-amr-rayan-cover.jpg",
    en: {
      name: "Dr. Amr Rayan",
      industry: "Cardiothoracic Surgery",
      services: [
        "Social media design",
        "Social media management",
        "Media production",
        "Website development"
      ],
      overview: "Social content, shooting and a personal website for a cardiothoracic surgeon.",
      work: [
        "Simple metaphors that explain complex heart and chest surgery to patients."
      ],
      delivered: [
        "Posts that explain heart and chest surgery in simple terms",
        "Shooting and media production",
        "A personal website"
      ]
    },
    ar: {
      name: "د. عمرو ريان",
      industry: "جراحة القلب والصدر",
      services: [
        "تصميم السوشيال ميديا",
        "إدارة السوشيال ميديا",
        "الإنتاج الإعلامي",
        "تطوير المواقع"
      ],
      overview: "محتوى سوشيال وتصوير وموقع شخصي لاستشاري جراحة القلب والصدر.",
      work: [
        "تشبيهات بسيطة بتشرح عمليات القلب والصدر المعقدة للمريض."
      ],
      delivered: [
        "بوستات تشرح عمليات القلب والصدر للمريض ببساطة",
        "التصوير والإنتاج الإعلامي",
        "موقع شخصي"
      ]
    },
    posts: [
      { src: "/partners/dr-amr-rayan/posts/01.jpg", width: 1080, height: 1350 },
      { src: "/partners/dr-amr-rayan/posts/02.jpg", width: 1080, height: 1350 },
      { src: "/partners/dr-amr-rayan/posts/03.jpg", width: 1080, height: 1350 },
      { src: "/partners/dr-amr-rayan/posts/04.jpg", width: 1080, height: 1350 },
      { src: "/partners/dr-amr-rayan/posts/05.jpg", width: 1080, height: 1350 },
      { src: "/partners/dr-amr-rayan/posts/06.jpg", width: 1080, height: 1350 }
    ],
    reels: []
  },
  {
    slug: "clinica-slim",
    logo: { src: "/partners/clinica-slim/logo.png", width: 684, height: 195 },
    heroImage: "/partners/clinica-slim-cover.jpg",
    en: {
      name: "Clinica Slim",
      industry: "Slimming & Nutrition Clinic",
      services: [
        "Social media design",
        "Media production"
      ],
      overview: "Social media posts and shooting for a slimming clinic.",
      work: [
        "Clear, motivating designs that keep the clinic consistent on every platform."
      ],
      delivered: [
        "Social media post designs",
        "Photo shoots for the clinic",
        "One consistent look across platforms"
      ]
    },
    ar: {
      name: "كلينكا سليم",
      industry: "عيادة تخسيس وتغذية",
      services: [
        "تصميم السوشيال ميديا",
        "الإنتاج الإعلامي"
      ],
      overview: "بوستات سوشيال ميديا وتصوير لعيادة تخسيس.",
      work: [
        "تصاميم واضحة ومحفزة تخلي العيادة ثابتة الشكل على كل المنصات."
      ],
      delivered: [
        "تصميم بوستات السوشيال ميديا",
        "جلسات تصوير للعيادة",
        "شكل ثابت على كل المنصات"
      ]
    },
    posts: [
      { src: "/partners/clinica-slim/posts/01.jpg", width: 1100, height: 1100 },
      { src: "/partners/clinica-slim/posts/02.jpg", width: 1100, height: 1100 },
      { src: "/partners/clinica-slim/posts/03.jpg", width: 1100, height: 1100 },
      { src: "/partners/clinica-slim/posts/04.jpg", width: 1100, height: 1100 },
      { src: "/partners/clinica-slim/posts/05.jpg", width: 1100, height: 1100 },
      { src: "/partners/clinica-slim/posts/06.jpg", width: 1100, height: 1100 },
      { src: "/partners/clinica-slim/posts/07.jpg", width: 1100, height: 1100 }
    ],
    reels: []
  },
  {
    slug: "tharaa-agency",
    logo: { src: "/partners/tharaa-agency/logo.png", width: 524, height: 556 },
    heroImage: "/partners/tharaa-agency-cover.jpg",
    en: {
      name: "Tharaa Agency",
      industry: "Marketing Agency · Saudi Arabia",
      services: [
        "Logo design",
        "Brand guidelines",
        "Social media templates",
        "Brand mockups"
      ],
      overview: "A full brand identity for a marketing agency in Saudi Arabia.",
      work: [
        "One clear system — logo, guidelines, social templates and real-world mockups — so the brand looks the same everywhere."
      ],
      delivered: [
        "Logo design",
        "Brand guidelines",
        "Social media templates",
        "Brand mockups"
      ]
    },
    ar: {
      name: "ثراء إيجنسي",
      industry: "وكالة تسويق — السعودية",
      services: [
        "تصميم اللوجو",
        "دليل الهوية",
        "تمبلتات السوشيال ميديا",
        "موكابات البراند"
      ],
      overview: "هوية بصرية كاملة لوكالة تسويق في السعودية.",
      work: [
        "نظام واحد واضح: لوجو، دليل هوية، تمبلتات سوشيال، وموكابات حقيقية، عشان البراند يبان بنفس الشكل في كل مكان."
      ],
      delivered: [
        "تصميم اللوجو",
        "دليل الهوية",
        "تمبلتات السوشيال ميديا",
        "موكابات البراند"
      ]
    },
    posts: [
      { src: "/partners/tharaa-agency/posts/01.jpg", width: 1080, height: 1350 },
      { src: "/partners/tharaa-agency/posts/02.jpg", width: 1080, height: 1350 },
      { src: "/partners/tharaa-agency/posts/03.jpg", width: 1080, height: 1350 },
      { src: "/partners/tharaa-agency/posts/04.jpg", width: 1080, height: 1350 },
      { src: "/partners/tharaa-agency/posts/05.jpg", width: 1080, height: 1350 },
      { src: "/partners/tharaa-agency/posts/06.jpg", width: 1080, height: 1350 },
      { src: "/partners/tharaa-agency/posts/07.jpg", width: 770, height: 1080 },
      { src: "/partners/tharaa-agency/posts/08.jpg", width: 1350, height: 759 },
      { src: "/partners/tharaa-agency/posts/09.jpg", width: 1350, height: 760 }
    ],
    reels: []
  }
];

export const findPartner = (slug: string) => partners.find((partner) => partner.slug === slug);
