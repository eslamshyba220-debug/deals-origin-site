/*
 * Tips & Tricks articles. Set `approved: true` once the team signs an article off.
 * Unapproved articles appear locally and on preview deployments, marked as
 * drafts, and are never served on the production deployment.
 */
type ArticleText = {
  title: string;
  summary: string;
  intro: string;
  sections: { title: string; text: string }[];
};

export type Article = { slug: string; approved: boolean; en: ArticleText; ar: ArticleText };

const allArticles: Article[] = [
  {
    slug: "prepare-artwork-for-printing",
    approved: false,
    en: {
      title: "Preparing Artwork for Printing",
      summary: "File formats, bleed, resolution, colour, and the details to confirm before production.",
      intro: "A print-ready file reduces avoidable delays and colour or sizing surprises.",
      sections: [
        { title: "Confirm the final size and use", text: "Specify the exact trim size, quantity, material, orientation, and folding, and whether the item will be used indoors or outdoors." },
        { title: "Build with production in mind", text: "Ask your printer for the bleed and safe margins they need. Outline or embed your fonts, and export at the resolution required for the final size." },
        { title: "Check colour and output", text: "Ask which colour profile to use and how proofs are approved. Colours can shift between RGB screens and CMYK print, especially brand colours and large-format work." },
        { title: "Final review", text: "Check text, links, phone numbers, addresses, crop marks, transparent elements, and image quality before approval." },
      ],
    },
    ar: {
      title: "تجهيز التصميمات للطباعة",
      summary: "صيغ الملفات وهوامش القص والدقة والألوان والتفاصيل التي يجب تأكيدها قبل الإنتاج.",
      intro: "الملف الجاهز للطباعة يقلل التأخير ومشكلات المقاس أو الألوان.",
      sections: [
        { title: "أكّد المقاس النهائي والاستخدام", text: "حدد المقاس النهائي بعد القص والكمية والخامة والاتجاه والطيات، وما إذا كانت المطبوعة للاستخدام الداخلي أو الخارجي." },
        { title: "جهّز الملف بما يناسب الإنتاج", text: "اسأل المطبعة عن مساحة القص الزائدة (Bleed) والهوامش الآمنة المطلوبة. حوّل الخطوط إلى مسارات أو ضمّنها في الملف، وصدّره بدقة تناسب المقاس النهائي." },
        { title: "راجع الألوان", text: "اسأل عن ملف الألوان المطلوب وطريقة اعتماد العينة. قد تختلف الألوان بين الشاشة (RGB) والطباعة (CMYK)، خصوصاً ألوان العلامة والمطبوعات الكبيرة." },
        { title: "المراجعة النهائية", text: "راجع النصوص والروابط وأرقام الهواتف والعناوين وعلامات القص والعناصر الشفافة وجودة الصور قبل الاعتماد." },
      ],
    },
  },
  {
    slug: "website-project-brief",
    approved: false,
    en: {
      title: "What to Include in a Website Brief",
      summary: "A practical brief structure covering goals, audiences, content, features, and approval.",
      intro: "A useful brief gives the team enough context to make decisions without prescribing every design detail.",
      sections: [
        { title: "Business and audience", text: "Describe the business, its primary audience, location, and the action visitors should take." },
        { title: "Goals and content", text: "List measurable goals, required pages, available content, missing assets, languages, and who will approve copy." },
        { title: "Features and integrations", text: "Identify forms, booking, payments, analytics, CRM or third-party integrations, and any account or dashboard requirements." },
        { title: "Scope and decision process", text: "Define the timeline, budget range, stakeholders, feedback process, and launch responsibilities." },
      ],
    },
    ar: {
      title: "ما الذي يجب أن يتضمنه ملخص مشروع الموقع؟",
      summary: "هيكل عملي يغطي الأهداف والجمهور والمحتوى والوظائف وآلية الاعتماد.",
      intro: "الملخص الجيد يمنح الفريق السياق الكافي لاتخاذ القرارات دون فرض كل تفاصيل التصميم.",
      sections: [
        { title: "النشاط والجمهور", text: "اشرح النشاط وجمهوره الأساسي وموقعه والإجراء الذي تريد أن يتخذه الزائر." },
        { title: "الأهداف والمحتوى", text: "اذكر الأهداف القابلة للقياس والصفحات المطلوبة والمحتوى المتاح والمواد الناقصة واللغات والمسؤول عن اعتماد النصوص." },
        { title: "الوظائف والتكاملات", text: "حدد النماذج والحجز والدفع والتحليلات وربط نظام إدارة العملاء أو أي خدمات خارجية، ومتطلبات الحسابات أو لوحة التحكم إن وجدت." },
        { title: "النطاق وآلية القرار", text: "حدد الجدول الزمني ونطاق الميزانية وأصحاب القرار وآلية المراجعة ومسؤوليات الإطلاق." },
      ],
    },
  },
  {
    slug: "plan-event-staffing",
    approved: false,
    en: {
      title: "How to Plan Event Staffing",
      summary: "Plan reception, registration, guest guidance, shifts, and contingency coverage.",
      intro: "The right staffing plan makes guest flow, registration, and on-site guidance predictable.",
      sections: [
        { title: "Map guest touchpoints", text: "List arrival, reception, registration, wayfinding, VIP handling, session transitions, and closing responsibilities." },
        { title: "Define roles and shifts", text: "Give every role a clear owner, and plan shift overlaps, breaks, and backup cover." },
        { title: "Brief before arrival", text: "Share schedules, scripts, escalation contacts, the venue layout, dress code, access points, and restricted areas." },
        { title: "Prepare for changes", text: "Plan for late arrivals, queue peaks, speakers running over, and missing supplies, and agree who can make decisions on site." },
      ],
    },
    ar: {
      title: "كيف تخطط لفريق تنظيم الفعالية؟",
      summary: "تخطيط الاستقبال والتسجيل وإرشاد الضيوف والمناوبات والبدائل.",
      intro: "الخطة المناسبة للفريق تجعل حركة الضيوف والتسجيل والإرشاد داخل الموقع أكثر سلاسة.",
      sections: [
        { title: "حدد نقاط التعامل مع الضيوف", text: "اذكر الوصول والاستقبال والتسجيل والإرشاد واستقبال كبار الضيوف والانتقال بين الجلسات ومسؤوليات الختام." },
        { title: "وزّع الأدوار والمناوبات", text: "عيّن مسؤولاً واضحاً لكل دور، وخطط لتداخل المناوبات وفترات الراحة والبدلاء." },
        { title: "أطلع الفريق على التفاصيل قبل الوصول", text: "شارك الجدول ونصوص الترحيب وجهات الاتصال عند الطوارئ وخريطة المكان وقواعد الزي ونقاط الدخول والمناطق المقيدة." },
        { title: "استعد للتغييرات", text: "ضع خطة للتأخير وأوقات الذروة وتجاوز المتحدثين لوقتهم ونقص المستلزمات، وحدد من يملك القرار في الموقع." },
      ],
    },
  },
];

const showDrafts = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";

export const articles = allArticles.filter((article) => article.approved || showDrafts);
export const approvedArticles = allArticles.filter((article) => article.approved);
export const findArticle = (slug: string) => articles.find((article) => article.slug === slug);
