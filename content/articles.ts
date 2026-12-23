/*
 * Tips & Tricks articles. Set `approved: true` once the team signs an article off.
 * Unapproved articles appear locally and on preview deployments, marked as
 * drafts, and are never served on the production deployment.
 */
type ArticleText = {
  title: string;
  summary: string;
  intro: string;
  sections: { title: string; text: string; points?: string[] }[];
  /** Call to action shown at the end of the article, linking to `service`. */
  serviceLink?: { heading: string; text: string; label: string };
};

export type Article = {
  slug: string;
  approved: boolean;
  /** Slug of the related page under /services (and /ar/services). */
  service?: string;
  en: ArticleText;
  ar: ArticleText;
};

const allArticles: Article[] = [
  {
    slug: "how-to-prepare-artwork-for-professional-printing",
    approved: false,
    service: "printing-production",
    en: {
      title: "How to Prepare Artwork for Professional Printing",
      summary: "Final dimensions, bleed, image quality, and what to confirm with your printer before you send the file.",
      intro:
        "A design that looks perfect on screen can still come back from the printer cropped, blurry, or off-colour. Most of these problems come from a few details in the file. Check them before you send your artwork and you avoid reprints, delays, and surprises.",
      sections: [
        {
          title: "1. Start with the final dimensions",
          text: "Set up your document at the exact size the item will be after it is cut, known as the trim size. Changing the size later often stretches images or pushes text out of place.",
          points: [
            "Confirm the trim size and units (millimetres or inches) with the printer before you start.",
            "Work at 100% scale. For very large items such as banners and billboards, ask whether the printer prefers a scaled file, for example 1:10.",
            "For folded items such as brochures and menus, ask for the printer’s template so panels and folds sit in the right place.",
          ],
        },
        {
          title: "2. Add bleed and keep a safe margin",
          text: "Printers cut sheets with a small tolerance, so anything that runs to the edge of your design needs to extend past the trim line. This extra area is called bleed.",
          points: [
            "Extend backgrounds, photos, and colour blocks into the bleed area. 3 mm on each side is common, but use the amount your printer asks for.",
            "Keep text, logos, and other important content inside a safe margin of at least 3–5 mm from the trim line.",
            "Export the final PDF with the bleed included and crop marks turned on if the printer requests them.",
          ],
        },
        {
          title: "3. Check image quality at the printed size",
          text: "Images that look sharp on a phone may not have enough detail for print. What matters is the resolution at the size the image will actually be printed.",
          points: [
            "For items viewed up close, such as business cards, flyers, and brochures, aim for around 300 ppi at final size.",
            "Large-format pieces viewed from a distance can use lower resolution. Ask the printer what they recommend for your item.",
            "Avoid enlarging small images or screenshots from the web, which makes them blurry or pixelated.",
            "Use vector files (AI, EPS, SVG, or PDF) for logos and icons so they stay crisp at any size.",
          ],
        },
        {
          title: "4. Confirm these details with your printer",
          text: "Every printer works a little differently. A short conversation before you send the file saves a lot of back and forth.",
          points: [
            "Preferred file format, for example a print-ready PDF, and any PDF standard they use.",
            "Colour mode and profile. Most print uses CMYK, so bright on-screen RGB colours may print duller. Ask about brand colours that must match exactly.",
            "Bleed, safe margin, and whether they want crop marks.",
            "Whether fonts should be embedded or converted to outlines.",
            "Paper or material, finish (matte, gloss, lamination), quantity, and delivery date.",
            "How proofs are shared and approved before the full run is printed.",
          ],
        },
        {
          title: "5. Do a final review before you approve",
          text: "Once the job is printed, any mistake is printed too. Read everything one more time: names, phone numbers, addresses, prices, and dates. Scan any QR codes and test any web addresses. If possible, print a copy at home at actual size to check text size and layout.",
        },
      ],
      serviceLink: {
        heading: "Want us to handle it for you?",
        text: "Our Printing & Production team can prepare your files, coordinate with the printer, and follow the job through to delivery.",
        label: "Explore Printing & Production",
      },
    },
    ar: {
      title: "كيف تجهّز تصميمك للطباعة الاحترافية",
      summary: "المقاس النهائي، ومساحة القص الزائدة، وجودة الصور، وما يجب الاتفاق عليه مع المطبعة قبل إرسال الملف.",
      intro:
        "قد يبدو التصميم مثالياً على الشاشة، ثم يعود من المطبعة مقصوصاً أو باهتاً أو بألوان مختلفة. أغلب هذه المشكلات سببها تفاصيل بسيطة في الملف. راجعها قبل الإرسال لتتجنب إعادة الطباعة والتأخير والمفاجآت.",
      sections: [
        {
          title: "1. ابدأ بالمقاس النهائي",
          text: "جهّز الملف بالمقاس الفعلي للمطبوعة بعد القص. تغيير المقاس لاحقاً قد يشوّه الصور أو يحرّك النصوص من أماكنها.",
          points: [
            "اتفق مع المطبعة على المقاس النهائي ووحدة القياس (بالمليمتر أو البوصة) قبل أن تبدأ.",
            "صمّم بمقياس 100%. وفي المطبوعات الكبيرة مثل البنرات واللوحات الإعلانية، اسأل المطبعة إن كانت تفضّل ملفاً مصغّراً بنسبة محددة مثل 1:10.",
            "في المطبوعات التي تُطوى مثل البروشورات وقوائم الطعام، اطلب قالب المطبعة حتى تقع الأجزاء والطيّات في مكانها الصحيح.",
          ],
        },
        {
          title: "2. أضف مساحة القص الزائدة واترك هامشاً آمناً",
          text: "تقص المطابع الأوراق بهامش خطأ بسيط، لذلك يجب أن يمتد أي عنصر يصل إلى حافة التصميم إلى ما بعد خط القص. تُسمّى هذه المساحة الإضافية مساحة القص الزائدة (Bleed).",
          points: [
            "مدّ الخلفيات والصور ومساحات الألوان داخل مساحة القص الزائدة. المعتاد 3 مم من كل جانب، لكن التزم بما تطلبه المطبعة.",
            "أبقِ النصوص والشعارات والعناصر المهمة داخل هامش آمن لا يقل عن 3 إلى 5 مم من خط القص.",
            "صدّر ملف PDF النهائي متضمناً مساحة القص الزائدة، مع علامات القص إذا طلبتها المطبعة.",
          ],
        },
        {
          title: "3. راجع جودة الصور بالمقاس المطبوع",
          text: "الصورة التي تبدو واضحة على الهاتف قد لا تحتوي على تفاصيل كافية للطباعة. المهم هو دقة الصورة بالمقاس الذي ستُطبع به فعلاً.",
          points: [
            "في المطبوعات التي تُرى عن قرب، مثل الكروت الشخصية والفلايرز والبروشورات، استهدف دقة تقارب 300 بكسل في البوصة بالمقاس النهائي.",
            "المطبوعات الكبيرة التي تُرى من مسافة تحتاج إلى دقة أقل. اسأل المطبعة عن الدقة المناسبة لمطبوعتك.",
            "تجنّب تكبير الصور الصغيرة أو لقطات الشاشة المأخوذة من الإنترنت، لأنها تظهر مشوّشة أو مكسّرة.",
            "استخدم ملفات فيكتور (AI أو EPS أو SVG أو PDF) للشعارات والأيقونات حتى تبقى حادة بأي مقاس.",
          ],
        },
        {
          title: "4. اتفق مع المطبعة على هذه التفاصيل",
          text: "لكل مطبعة طريقتها في العمل، ومحادثة قصيرة قبل إرسال الملف توفّر عليك كثيراً من المراجعات.",
          points: [
            "صيغة الملف المفضّلة، مثل ملف PDF جاهز للطباعة، وأي معيار PDF تعتمده المطبعة.",
            "نظام الألوان وملف الألوان. أغلب الطباعة تتم بنظام CMYK، لذلك قد تظهر ألوان الشاشة الزاهية (RGB) أهدأ عند الطباعة. اسأل عن ألوان العلامة التي يجب أن تطابق تماماً.",
            "مساحة القص الزائدة والهامش الآمن، وهل تحتاج المطبعة إلى علامات القص.",
            "هل يجب تضمين الخطوط في الملف أم تحويلها إلى مسارات.",
            "نوع الورق أو الخامة، والتشطيب (مطفي أو لامع أو سلوفان)، والكمية، وموعد التسليم.",
            "طريقة إرسال البروفة واعتمادها قبل طباعة الكمية كاملة.",
          ],
        },
        {
          title: "5. راجع كل شيء قبل الاعتماد",
          text: "بعد الطباعة، أي خطأ في الملف سيُطبع أيضاً. اقرأ كل شيء مرة أخيرة: الأسماء وأرقام الهواتف والعناوين والأسعار والتواريخ. امسح رموز QR وجرّب الروابط. وإن أمكن، اطبع نسخة في المنزل بالمقاس الفعلي لتتأكد من حجم الخط وتوزيع العناصر.",
        },
      ],
      serviceLink: {
        heading: "تريد أن نتولى ذلك عنك؟",
        text: "يمكن لفريق الطباعة والإنتاج لدينا تجهيز ملفاتك، والتنسيق مع المطبعة، ومتابعة العمل حتى التسليم.",
        label: "تعرّف على خدمة الطباعة والإنتاج",
      },
    },
  },
  {
    slug: "what-to-include-in-a-website-brief",
    approved: false,
    service: "website-development",
    en: {
      title: "What to Include in a Website Brief",
      summary: "Goals, audience, pages, content, features, reference sites, and timeline: the details that lead to an accurate quote.",
      intro:
        "A clear brief is the fastest way to get an accurate quote and a website that does what you need. It doesn’t have to be long or technical. It just needs to answer the questions your web team will ask anyway. Use the sections below as a checklist.",
      sections: [
        {
          title: "1. Business goals",
          text: "Start with what the website should achieve for your business. Goals shape every decision, from page structure to the main buttons.",
          points: [
            "What should visitors do on the site: call, book, request a quote, buy, or visit your location?",
            "How will you know the site is working, for example more enquiries, more bookings, or fewer repeated questions by phone?",
            "If you are replacing an existing site, what isn’t working about it today?",
          ],
        },
        {
          title: "2. Target audience",
          text: "Describe who the site is for. A clinic’s patients, a factory’s trade buyers, and a restaurant’s diners all need different things.",
          points: [
            "Who are your main customers, and where are they located?",
            "Which languages does the site need, for example Arabic, English, or both?",
            "What questions do customers usually ask before they buy or book?",
          ],
        },
        {
          title: "3. Page list",
          text: "List the pages you expect. A rough list is enough, and your web team can suggest changes.",
          points: [
            "Typical pages include Home, About, Services or Products, a page for each main service, Portfolio, FAQs, and Contact.",
            "Note any pages you need for legal or practical reasons, such as Privacy Policy, Terms, or Careers.",
          ],
        },
        {
          title: "4. Content",
          text: "Content is often what delays a website the most. Be clear about what you already have and what you need help with.",
          points: [
            "Text: do you have it, or do you need copywriting?",
            "Photos and videos: do you have your own, or do you need a photo or video shoot?",
            "Brand assets: logo files, brand colours, and fonts.",
            "Who will review and approve the content on your side?",
          ],
        },
        {
          title: "5. Required features",
          text: "List the things the site needs to do, not just show. Features have the biggest effect on cost and timeline.",
          points: [
            "Contact or quote forms, WhatsApp buttons, and maps.",
            "Online booking, payments, or an online store.",
            "Customer accounts, dashboards, or an area for staff.",
            "Connections to tools you already use, such as a CRM, email marketing, or analytics.",
            "Whether your team needs to update content themselves.",
          ],
        },
        {
          title: "6. Reference sites",
          text: "Share two or three websites you like, and say what you like about each: the layout, the colours, how easy it is to find information, or a specific feature. Websites you don’t like are useful too. References help the team understand your taste much faster than descriptions alone.",
        },
        {
          title: "7. Timeline and budget",
          text: "Share your ideal launch date and whether it is fixed, for example because of an opening, an event, or a campaign. A budget range, even a rough one, helps your web team recommend the right scope instead of guessing. Also mention who makes the final decisions, so feedback rounds move quickly.",
        },
      ],
      serviceLink: {
        heading: "Ready to plan your website?",
        text: "Send us your brief, or the parts you have so far, and we’ll help you shape the rest and prepare a tailored quote.",
        label: "Explore Website Design & Development",
      },
    },
    ar: {
      title: "ما الذي تكتبه في موجز مشروع موقعك الإلكتروني؟",
      summary: "الأهداف والجمهور والصفحات والمحتوى والوظائف والمواقع المرجعية والجدول الزمني: التفاصيل التي تساعدك على الحصول على عرض سعر دقيق.",
      intro:
        "الموجز الواضح هو أسرع طريق للحصول على عرض سعر دقيق وموقع يحقق ما تحتاجه فعلاً. لا يلزم أن يكون طويلاً أو تقنياً، يكفي أن يجيب عن الأسئلة التي سيطرحها فريق التطوير على أي حال. استخدم الأقسام التالية كقائمة مراجعة.",
      sections: [
        {
          title: "1. أهداف النشاط",
          text: "ابدأ بما تريد أن يحققه الموقع لنشاطك، فالأهداف تحدد كل قرار بعدها، من ترتيب الصفحات إلى الأزرار الرئيسية.",
          points: [
            "ما الذي تريد أن يفعله الزائر: الاتصال، أو الحجز، أو طلب عرض سعر، أو الشراء، أو زيارة مقرك؟",
            "كيف ستعرف أن الموقع ناجح؟ مثلاً زيادة الاستفسارات أو الحجوزات، أو تقليل الأسئلة المتكررة عبر الهاتف.",
            "إذا كان لديك موقع حالي، ما الذي لا يعمل فيه بشكل جيد اليوم؟",
          ],
        },
        {
          title: "2. الجمهور المستهدف",
          text: "صِف لمن صُمّم الموقع. مرضى العيادة، وتجار الجملة لدى المصنع، وزبائن المطعم، لكل منهم احتياجات مختلفة.",
          points: [
            "من هم عملاؤك الأساسيون، وأين يقيمون؟",
            "ما اللغات التي يحتاجها الموقع: العربية أم الإنجليزية أم كلتاهما؟",
            "ما الأسئلة التي يطرحها العملاء عادةً قبل الشراء أو الحجز؟",
          ],
        },
        {
          title: "3. قائمة الصفحات",
          text: "اكتب الصفحات التي تتوقعها. تكفي قائمة مبدئية، وسيقترح عليك فريق التطوير ما يلزم من تعديلات.",
          points: [
            "من الصفحات المعتادة: الرئيسية، ومن نحن، والخدمات أو المنتجات، وصفحة لكل خدمة رئيسية، ومعرض الأعمال، والأسئلة الشائعة، وتواصل معنا.",
            "اذكر أي صفحات تحتاجها لأسباب قانونية أو عملية، مثل سياسة الخصوصية أو الشروط والأحكام أو الوظائف.",
          ],
        },
        {
          title: "4. المحتوى",
          text: "المحتوى هو أكثر ما يؤخر إطلاق المواقع عادةً، لذلك وضّح ما لديك بالفعل وما تحتاج فيه إلى مساعدة.",
          points: [
            "النصوص: هل هي جاهزة، أم تحتاج إلى كتابة محتوى؟",
            "الصور والفيديو: هل لديك موادك الخاصة، أم تحتاج إلى جلسة تصوير؟",
            "عناصر الهوية: ملفات الشعار وألوان العلامة والخطوط.",
            "من سيراجع المحتوى ويعتمده من جانبك؟",
          ],
        },
        {
          title: "5. الوظائف المطلوبة",
          text: "اذكر ما يجب أن يقوم به الموقع، لا ما يعرضه فقط. فالوظائف هي الأكثر تأثيراً في التكلفة والمدة.",
          points: [
            "نماذج التواصل أو طلب عرض السعر، وأزرار واتساب، والخرائط.",
            "الحجز أو الدفع الإلكتروني، أو متجر إلكتروني.",
            "حسابات للعملاء، أو لوحة تحكم، أو مساحة خاصة بالموظفين.",
            "الربط بأدوات تستخدمها بالفعل، مثل نظام إدارة العملاء أو التسويق عبر البريد أو أدوات التحليلات.",
            "هل يحتاج فريقك إلى تعديل المحتوى بنفسه؟",
          ],
        },
        {
          title: "6. مواقع مرجعية",
          text: "شارك موقعين أو ثلاثة تعجبك، ووضّح ما يعجبك في كل منها: التصميم، أو الألوان، أو سهولة الوصول إلى المعلومة، أو وظيفة معينة. المواقع التي لا تعجبك مفيدة أيضاً. فالأمثلة توضح ذوقك للفريق أسرع بكثير من الوصف وحده.",
        },
        {
          title: "7. الجدول الزمني والميزانية",
          text: "حدد موعد الإطلاق المناسب لك، وهل هو موعد ثابت بسبب افتتاح أو فعالية أو حملة. ونطاق الميزانية، ولو تقريبياً، يساعد فريق التطوير على اقتراح النطاق المناسب بدلاً من التخمين. واذكر أيضاً من يملك القرار النهائي حتى تسير جولات المراجعة بسرعة.",
        },
      ],
      serviceLink: {
        heading: "جاهز للتخطيط لموقعك؟",
        text: "أرسل لنا الموجز، أو ما جهّزته منه حتى الآن، وسنساعدك في استكمال الباقي وإعداد عرض سعر مناسب لمشروعك.",
        label: "تعرّف على خدمة تصميم وتطوير المواقع",
      },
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
