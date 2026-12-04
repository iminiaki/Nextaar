import type { LandingContent } from "../types"
import { webDevelopment } from "../web-development"

const plan = (id: string) => webDevelopment.plans.find((p) => p.id === id)!
const industryPlans = [plan("launch"), plan("growth"), plan("custom"), plan("care")]

export const manufacturing: LandingContent = {
  kind: "industry",
  parent: "web-development",
  slug: "manufacturing",
  schemaType: "Website design for manufacturing and industrial companies",
  navTitle: { en: "Industrial and manufacturing", fa: "صنعتی و تولیدی", ar: "الصناعة والتصنيع" },
  keywords: { en: ["industrial website design", "manufacturing website design", "B2B industrial website", "factory website design", "product catalogue website"], fa: ["طراحی سایت صنعتی", "طراحی سایت شرکت تولیدی", "طراحی سایت کارخانه", "کاتالوگ آنلاین محصولات", "طراحی سایت B2B"], ar: ["تصميم مواقع الشركات الصناعية", "تصميم موقع مصنع", "موقع B2B صناعي", "كتالوج منتجات إلكتروني", "تصميم موقع شركة تصنيع"] },
  includedTitle: { en: "What our industrial website design includes", fa: "آنچه در طراحی سایت صنعتی تحویل می‌گیرید", ar: "ما يتضمنه تصميم مواقع الشركات الصناعية" },
  guides: { fa: [{"title": "راهنمای طراحی سایت شرکتی: صفحات ضروری و قیمت", "href": "/fa/blog/طراحی-سایت-شرکتی"}] },
  seoTitle: {
    en: "Industrial Website Design for Manufacturers",
    fa: "طراحی سایت صنعتی و سایت شرکت‌های تولیدی",
    ar: "تصميم مواقع الشركات الصناعية والتصنيعية",
  },
  metaDescription: {
    en: "Industrial website design for manufacturers: product catalogues, project references, certificates and English and Arabic export versions. From {usd:1500}.",
    fa: "طراحی سایت صنعتی برای تولیدکنندگان و شرکت‌های B2B: کاتالوگ محصول، رزومه پروژه‌ها، گواهی‌نامه‌ها و نسخه انگلیسی و عربی برای صادرات. از {usd:1500}.",
    ar: "تصميم مواقع الشركات الصناعية والمصانع: كتالوج المنتجات ومراجع المشاريع والشهادات ونسخ إنجليزية وعربية للتصدير. من {usd:1500}.",
  },
  h1: {
    en: "Industrial Website Design for Manufacturing Companies",
    fa: "طراحی سایت صنعتی برای شرکت‌های تولیدی",
    ar: "تصميم مواقع الشركات الصناعية والتصنيعية",
  },
  eyebrow: { en: "Industry: manufacturing", fa: "صنعت: صنعتی و تولیدی", ar: "القطاع: الصناعة والتصنيع" },
  intro: {
    en: "Industrial website design matters because engineers, procurement managers and foreign distributors judge a supplier by its website. We build industrial sites that present products, technical specs, projects and certificates clearly, in the languages your buyers read.",
    fa: "طراحی سایت صنعتی اهمیت دارد چون مهندسان، مدیران خرید و نمایندگان خارجی، تامین‌کننده را از روی سایتش قضاوت می‌کنند. سایتی می‌سازیم که محصولات، مشخصات فنی، پروژه‌ها و گواهی‌نامه‌ها را روشن نشان دهد، به زبانی که خریدار شما می‌خواند.",
    ar: "في تصميم مواقع الشركات الصناعية نعرف أن المهندسين ومدراء المشتريات والموزعين الأجانب يحكمون على المورد من موقعه، لذلك نعرض المنتجات والمواصفات الفنية والمشاريع والشهادات بوضوح وباللغات التي يقرأها مشتروك.",
  },
  startingUsd: 1500,
  overviewTitle: {
    en: "Your buyers want specs and proof, not slogans.",
    fa: "خریدار صنعتی مشخصات فنی و شواهد می‌خواهد، نه شعار.",
    ar: "مشتروك يريدون المواصفات والأدلة لا الشعارات.",
  },
  overview: {
    en: [
      "Industrial purchases are slow, technical and involve several people. Each of them visits your site looking for something different: a datasheet, a reference project, a standard, a factory photo or a contact in their language.",
      "We have built sites for a water desalination contractor, a steel brand, a touch-kiosk manufacturer and an automotive electronics company. The structure is always the same: products with downloadable specs, projects with scale and location, and a fast way to request a quote.",
    ],
    fa: [
      "خرید صنعتی کند و فنی است و چند نفر در آن نقش دارند. هر کدام دنبال چیز متفاوتی به سایت شما می‌آیند: دیتاشیت، پروژه مرجع، استاندارد، عکس کارخانه یا راه تماس به زبان خودش.",
      "ما برای یک پیمانکار شیرین‌سازی آب، یک برند فولاد، یک تولیدکننده کیوسک لمسی و یک شرکت الکترونیک خودرو سایت ساخته‌ایم. ساختار همیشه یکی است: محصول با مشخصات قابل دانلود، پروژه با مقیاس و محل، و راهی سریع برای استعلام قیمت.",
    ],
    ar: [
      "المشتريات الصناعية بطيئة وفنية ويشارك فيها عدة أشخاص، يبحث كل منهم في موقعك عن شيء مختلف: ورقة بيانات، أو مشروع مرجعي، أو معيار، أو صورة المصنع، أو جهة تواصل بلغته.",
      "بنينا مواقع لمقاول تحلية مياه وعلامة فولاذ ومصنّع أكشاك لمس وشركة إلكترونيات سيارات. والبنية دائماً واحدة: منتجات بمواصفات قابلة للتنزيل، ومشاريع بحجمها وموقعها، وطريقة سريعة لطلب عرض سعر.",
    ],
  },
  included: [
    {
      title: { en: "Product catalogue and datasheets", fa: "کاتالوگ محصول و دیتاشیت", ar: "كتالوج المنتجات وأوراق البيانات" },
      body: { en: "Products grouped by application, with specs tables and PDF downloads.", fa: "محصولات بر اساس کاربرد، با جدول مشخصات و فایل PDF قابل دانلود.", ar: "منتجات مصنفة حسب الاستخدام مع جداول مواصفات وملفات PDF." },
    },
    {
      title: { en: "Project references", fa: "رزومه پروژه‌ها", ar: "مراجع المشاريع" },
      body: { en: "Projects with client, location, capacity and year, shown on a map or filterable list.", fa: "پروژه‌ها با کارفرما، محل، ظرفیت و سال، روی نقشه یا فهرست قابل فیلتر.", ar: "مشاريع بالعميل والموقع والطاقة والسنة على خريطة أو قائمة قابلة للتصفية." },
    },
    {
      title: { en: "Certificates and standards", fa: "گواهی‌نامه و استاندارد", ar: "الشهادات والمعايير" },
      body: { en: "ISO, licences and approvals that procurement teams check first.", fa: "ایزو، مجوزها و تاییدیه‌هایی که واحد خرید اول از همه بررسی می‌کند.", ar: "شهادات ISO والتراخيص والموافقات التي تتحقق منها المشتريات أولاً." },
    },
    {
      title: { en: "Request for quote", fa: "فرم استعلام قیمت", ar: "طلب عرض سعر" },
      body: { en: "RFQ forms that capture quantity and specs and send them to the right team.", fa: "فرم استعلام که تعداد و مشخصات را می‌گیرد و به تیم درست می‌فرستد.", ar: "نماذج طلب عرض سعر تجمع الكمية والمواصفات وترسلها للفريق المناسب." },
    },
    {
      title: { en: "Export languages", fa: "زبان‌های صادراتی", ar: "لغات التصدير" },
      body: { en: "English and Arabic versions for distributors in the Gulf, Iraq and beyond.", fa: "نسخه انگلیسی و عربی برای نمایندگان در خلیج فارس، عراق و بازارهای دیگر.", ar: "نسخ إنجليزية وعربية للموزعين في الخليج والعراق وما بعدهما." },
    },
    {
      title: { en: "Industrial SEO", fa: "سئوی صنعتی", ar: "SEO صناعي" },
      body: { en: "Pages built around the technical terms engineers actually search.", fa: "صفحاتی که حول اصطلاحات فنی ساخته می‌شوند که مهندسان واقعا جستجو می‌کنند.", ar: "صفحات مبنية حول المصطلحات الفنية التي يبحث عنها المهندسون فعلاً." },
    },
  ],
  process: webDevelopment.process,
  plans: industryPlans,
  plansNote: webDevelopment.plansNote,
  tools: ["Next.js", "Payload CMS", "TypeScript", "PostgreSQL", "Google Search Console", "Google Analytics 4"],
  portfolioCategories: ["website"],
  portfolioSlugs: ["nvco", "steelchi", "arantouch", "techauto"],
  reviewNames: ["Mahtab Kheiri", "Sepehr Rajabi", "Saman Nooraei"],
  faqs: [
    {
      q: { en: "What does an industrial website cost?", fa: "هزینه طراحی سایت صنعتی چقدر است؟", ar: "كم تكلفة الموقع الصناعي؟" },
      a: {
        en: "From {usd:1500} for a 5-page site. Most manufacturers choose the Growth website at {usd:3500}, with a product catalogue, projects and two languages.",
        fa: "از {usd:1500} برای سایت ۵ صفحه‌ای. بیشتر تولیدکنندگان سایت رشد را با {usd:3500} انتخاب می‌کنند که کاتالوگ محصول، پروژه‌ها و دو زبان دارد.",
        ar: "من {usd:1500} لموقع من 5 صفحات. تختار معظم المصانع موقع النمو بـ {usd:3500} مع كتالوج المنتجات والمشاريع ولغتين.",
      },
    },
    {
      q: { en: "Can we publish confidential projects?", fa: "پروژه‌های محرمانه را هم می‌شود نشان داد؟", ar: "هل يمكن نشر مشاريع سرية؟" },
      a: {
        en: "Yes, without the client's name. We show the sector, capacity and scope, which is usually what buyers need.",
        fa: "بله، بدون نام کارفرما. حوزه، ظرفیت و محدوده کار را نشان می‌دهیم که معمولا همان چیزی است که خریدار لازم دارد.",
        ar: "نعم، دون اسم العميل. نعرض القطاع والطاقة والنطاق، وهو عادة ما يحتاجه المشتري.",
      },
    },
    {
      q: { en: "Can the catalogue connect to our ERP or price list?", fa: "کاتالوگ به نرم‌افزار انبار یا لیست قیمت ما وصل می‌شود؟", ar: "هل يتصل الكتالوج بنظام ERP أو قائمة الأسعار؟" },
      a: {
        en: "Yes. We can import products from a spreadsheet or sync them from your ERP on a schedule.",
        fa: "بله. محصولات را می‌توانیم از فایل اکسل وارد کنیم یا به‌صورت زمان‌بندی‌شده از نرم‌افزار شما همگام کنیم.",
        ar: "نعم. يمكننا استيراد المنتجات من جدول بيانات أو مزامنتها مجدولة من نظام ERP لديك.",
      },
    },
    {
      q: { en: "Which languages should an industrial site have?", fa: "سایت صنعتی به چه زبان‌هایی نیاز دارد؟", ar: "ما اللغات التي يحتاجها الموقع الصناعي؟" },
      a: {
        en: "Persian for the domestic market, plus English for international partners. Add Arabic if you sell to Iraq or the Gulf.",
        fa: "فارسی برای بازار داخلی و انگلیسی برای شرکای بین‌المللی. اگر به عراق یا کشورهای خلیج فارس می‌فروشید، عربی هم اضافه کنید.",
        ar: "الفارسية للسوق المحلي والإنجليزية للشركاء الدوليين، وأضف العربية إذا كنت تبيع إلى العراق أو الخليج.",
      },
    },
  ],
  cta: {
    title: { en: "Is your website as strong as your factory?", fa: "سایتتان هم‌سطح کارخانه‌تان است؟", ar: "هل موقعك بقوة مصنعك؟" },
    body: { en: "Send your current site and catalogue. We'll reply with a page plan and a fixed price.", fa: "سایت و کاتالوگ فعلی را بفرستید. نقشه صفحات و قیمت قطعی را برایتان می‌فرستیم.", ar: "أرسل موقعك وكتالوجك الحاليين، وسنرد بخطة الصفحات وسعر ثابت." },
  },
}

export const healthcare: LandingContent = {
  kind: "industry",
  parent: "web-development",
  slug: "healthcare",
  schemaType: "Website design for clinics and doctors",
  navTitle: { en: "Clinics and doctors", fa: "پزشکی و کلینیک", ar: "العيادات والأطباء" },
  keywords: { en: ["medical website design", "clinic website design", "doctor website design", "online appointment booking website", "medical SEO"], fa: ["طراحی سایت پزشکی", "طراحی سایت کلینیک", "طراحی سایت پزشک", "سایت نوبت دهی آنلاین", "سئو سایت پزشکی"], ar: ["تصميم موقع طبي", "تصميم موقع عيادة", "تصميم موقع طبيب", "حجز المواعيد عبر الإنترنت", "SEO طبي"] },
  includedTitle: { en: "What our medical website design includes", fa: "آنچه در طراحی سایت پزشکی تحویل می‌گیرید", ar: "ما يتضمنه تصميم موقع طبي لدينا" },
  seoTitle: {
    en: "Medical Website Design for Clinics and Doctors",
    fa: "طراحی سایت پزشکی برای کلینیک و پزشک",
    ar: "تصميم موقع طبي للعيادات والأطباء",
  },
  metaDescription: {
    en: "Medical website design for clinics and specialists: treatment pages patients trust, online appointments, doctor profiles and careful medical SEO. From {usd:1500}.",
    fa: "طراحی سایت پزشکی برای کلینیک و پزشک متخصص: صفحات درمان قابل اعتماد، نوبت‌دهی آنلاین، معرفی پزشکان و سئوی پزشکی اصولی. از {usd:1500}.",
    ar: "تصميم موقع طبي للعيادات والأخصائيين: صفحات علاج موثوقة وحجز مواعيد عبر الإنترنت وملفات الأطباء وSEO طبي مدروس. من {usd:1500}.",
  },
  h1: {
    en: "Medical Website Design for Clinics and Specialists",
    fa: "طراحی سایت پزشکی برای کلینیک‌ها و پزشکان متخصص",
    ar: "تصميم موقع طبي للعيادات والأخصائيين",
  },
  eyebrow: { en: "Industry: healthcare", fa: "صنعت: پزشکی و سلامت", ar: "القطاع: الرعاية الصحية" },
  intro: {
    en: "Good medical website design starts from the fact that patients research a doctor before they book. We build sites that explain treatments clearly, show who the doctors are and make booking an appointment take less than a minute.",
    fa: "در طراحی سایت پزشکی از این نکته شروع می‌کنیم که بیمار قبل از گرفتن نوبت درباره پزشک تحقیق می‌کند. سایتی می‌سازیم که روش‌های درمان را روشن توضیح دهد، پزشکان را معرفی کند و گرفتن نوبت را به کمتر از یک دقیقه برساند.",
    ar: "في تصميم موقع طبي نبدأ من أن المريض يبحث عن الطبيب قبل الحجز. نبني مواقع تشرح العلاجات بوضوح، وتعرّف بالأطباء، وتجعل حجز الموعد أقل من دقيقة.",
  },
  startingUsd: 1500,
  overviewTitle: {
    en: "In healthcare, trust is the conversion.",
    fa: "در حوزه سلامت، اعتماد همان تبدیل است.",
    ar: "في الرعاية الصحية، الثقة هي التحويل.",
  },
  overview: {
    en: [
      "Patients compare clinics on credentials, clear explanations and how easy it is to get an appointment. Google also holds medical pages to a higher standard: it looks for named authors, qualifications and accurate, up-to-date information.",
      "We built the site of an IVF and infertility specialist with treatment pages, patient education and online appointments. Every medical page we write carries the reviewing doctor's name and date, and the structure follows Google's guidance for health content.",
    ],
    fa: [
      "بیماران کلینیک‌ها را بر اساس مدارک، توضیح روشن و آسانی گرفتن نوبت مقایسه می‌کنند. گوگل هم برای صفحات پزشکی سخت‌گیرتر است و دنبال نویسنده مشخص، مدرک تخصصی و اطلاعات دقیق و به‌روز است.",
      "ما سایت یک متخصص ناباروری و IVF را با صفحات درمان، آموزش بیمار و نوبت‌دهی آنلاین ساخته‌ایم. هر صفحه پزشکی که می‌نویسیم نام پزشک بازبین و تاریخ را دارد و ساختارش طبق راهنمای گوگل برای محتوای سلامت است.",
    ],
    ar: [
      "يقارن المرضى العيادات بالمؤهلات ووضوح الشرح وسهولة الحصول على موعد. ويطبق Google معايير أعلى على الصفحات الطبية، فيبحث عن مؤلف مسمّى ومؤهلات ومعلومات دقيقة ومحدّثة.",
      "بنينا موقع أخصائي عقم وأطفال أنابيب بصفحات علاج وتثقيف للمرضى وحجز عبر الإنترنت. كل صفحة طبية نكتبها تحمل اسم الطبيب المراجع والتاريخ، وتتبع إرشادات Google للمحتوى الصحي.",
    ],
  },
  included: [
    {
      title: { en: "Treatment pages", fa: "صفحات روش‌های درمان", ar: "صفحات العلاج" },
      body: { en: "One page per treatment: who it is for, steps, recovery, cost range and FAQs.", fa: "یک صفحه برای هر درمان: برای چه کسی، مراحل، دوره بهبود، بازه هزینه و سوالات متداول.", ar: "صفحة لكل علاج: لمن هو، والخطوات، والتعافي، ونطاق التكلفة، والأسئلة الشائعة." },
    },
    {
      title: { en: "Online appointments", fa: "نوبت‌دهی آنلاین", ar: "حجز المواعيد عبر الإنترنت" },
      body: { en: "Booking forms or a full scheduling system with SMS reminders.", fa: "فرم نوبت یا سامانه کامل نوبت‌دهی با یادآوری پیامکی.", ar: "نماذج حجز أو نظام مواعيد كامل مع تذكير بالرسائل." },
    },
    {
      title: { en: "Doctor profiles", fa: "معرفی پزشکان", ar: "ملفات الأطباء" },
      body: { en: "Qualifications, memberships and medical council numbers, with Physician schema.", fa: "مدارک، عضویت‌ها و شماره نظام پزشکی، همراه اسکیمای پزشک.", ar: "المؤهلات والعضويات وأرقام الترخيص مع بيانات منظمة للطبيب." },
    },
    {
      title: { en: "Patient education", fa: "آموزش بیمار", ar: "تثقيف المرضى" },
      body: { en: "Articles reviewed by your doctors that answer the questions patients ask before booking.", fa: "مقالاتی با بازبینی پزشکان شما که به سوال‌های قبل از نوبت جواب می‌دهند.", ar: "مقالات يراجعها أطباؤك تجيب عن أسئلة المرضى قبل الحجز." },
    },
    {
      title: { en: "Local search", fa: "جستجوی محلی", ar: "البحث المحلي" },
      body: { en: "Google Business Profile, maps and reviews set up to bring nearby patients.", fa: "پروفایل گوگل بیزینس، نقشه و نظرات برای جذب بیماران نزدیک.", ar: "ملف Google التجاري والخرائط والمراجعات لجذب المرضى القريبين." },
    },
    {
      title: { en: "Privacy by default", fa: "حریم خصوصی از پیش‌فرض", ar: "الخصوصية افتراضياً" },
      body: { en: "Forms that collect only what is needed, over HTTPS, with consent-aware analytics.", fa: "فرم‌هایی که فقط اطلاعات لازم را از طریق HTTPS می‌گیرند و آنالیتیکس با رضایت کاربر.", ar: "نماذج تجمع الضروري فقط عبر HTTPS مع تحليلات تحترم الموافقة." },
    },
  ],
  process: webDevelopment.process,
  plans: industryPlans,
  plansNote: webDevelopment.plansNote,
  tools: ["Next.js", "Payload CMS", "TypeScript", "Google Business Profile", "Google Analytics 4", "Schema.org MedicalClinic"],
  portfolioCategories: ["website"],
  portfolioSlugs: ["dr-lahooti"],
  reviewNames: ["Dr. Lahouti", "Dr Ramin Ajami", "Mahtab Kheiri"],
  faqs: [
    {
      q: { en: "How much does a medical website cost?", fa: "هزینه طراحی سایت پزشکی چقدر است؟", ar: "كم تكلفة الموقع الطبي؟" },
      a: {
        en: "From {usd:1500} for a doctor's 5-page site. Clinics with several doctors, treatment pages and online booking usually choose the Growth website at {usd:3500}.",
        fa: "از {usd:1500} برای سایت ۵ صفحه‌ای یک پزشک. کلینیک‌هایی با چند پزشک، صفحات درمان و نوبت‌دهی آنلاین معمولا سایت رشد را با {usd:3500} انتخاب می‌کنند.",
        ar: "من {usd:1500} لموقع طبيب من 5 صفحات. العيادات بعدة أطباء وصفحات علاج وحجز إلكتروني تختار عادة موقع النمو بـ {usd:3500}.",
      },
    },
    {
      q: { en: "Can patients book and pay online?", fa: "بیمار می‌تواند آنلاین نوبت بگیرد و پرداخت کند؟", ar: "هل يمكن للمريض الحجز والدفع عبر الإنترنت؟" },
      a: {
        en: "Yes. We connect a booking form or calendar, payment gateway and SMS reminders, or link to the booking platform you already use.",
        fa: "بله. فرم یا تقویم نوبت، درگاه پرداخت و یادآوری پیامکی را راه‌اندازی می‌کنیم یا به سامانه نوبت‌دهی فعلی شما وصل می‌کنیم.",
        ar: "نعم. نربط نموذج حجز أو تقويماً وبوابة دفع وتذكيرات بالرسائل، أو نربط بمنصة الحجز التي تستخدمها.",
      },
    },
    {
      q: { en: "Who writes the medical content?", fa: "محتوای پزشکی را چه کسی می‌نویسد؟", ar: "من يكتب المحتوى الطبي؟" },
      a: {
        en: "Our writers draft it from your notes and interviews, and your doctor reviews and approves every page. The reviewer's name and date appear on the page.",
        fa: "نویسنده‌های ما بر اساس یادداشت‌ها و مصاحبه با شما پیش‌نویس می‌کنند و پزشک شما هر صفحه را بازبینی و تایید می‌کند. نام بازبین و تاریخ روی صفحه می‌آید.",
        ar: "يكتب كتّابنا المسودة من ملاحظاتك ومقابلاتك، ويراجع طبيبك كل صفحة ويوافق عليها، ويظهر اسم المراجع والتاريخ على الصفحة.",
      },
    },
    {
      q: { en: "Do you show before-and-after photos?", fa: "عکس قبل و بعد هم نمایش می‌دهید؟", ar: "هل تعرضون صور قبل وبعد؟" },
      a: {
        en: "Only with written patient consent and within your medical council's advertising rules. We can blur or crop images on request.",
        fa: "فقط با رضایت کتبی بیمار و در چارچوب مقررات تبلیغات نظام پزشکی. در صورت نیاز تصاویر را محو یا برش می‌دهیم.",
        ar: "فقط بموافقة المريض المكتوبة وضمن قواعد الإعلان الطبي المعمول بها، ويمكننا تمويه الصور أو قصها عند الطلب.",
      },
    },
  ],
  cta: {
    title: { en: "Want more patients to book online?", fa: "می‌خواهید بیماران بیشتری آنلاین نوبت بگیرند؟", ar: "تريد أن يحجز مرضى أكثر عبر الإنترنت؟" },
    body: { en: "Tell us about your clinic. We'll suggest the pages, the booking set-up and a fixed price.", fa: "از کلینیکتان بگویید. صفحات، روش نوبت‌دهی و قیمت قطعی را پیشنهاد می‌دهیم.", ar: "أخبرنا عن عيادتك، وسنقترح الصفحات وطريقة الحجز وسعراً ثابتاً." },
  },
}

export const realEstate: LandingContent = {
  kind: "industry",
  parent: "web-development",
  slug: "real-estate",
  schemaType: "Website design for real estate agencies and developers",
  navTitle: { en: "Real estate", fa: "املاک و ساختمان", ar: "العقارات" },
  keywords: { en: ["real estate website design", "real estate agency website", "property listing website", "real estate developer website", "property portal development"], fa: ["طراحی سایت املاک", "طراحی سایت مشاور املاک", "طراحی سایت ساختمانی", "سایت آگهی ملک", "طراحی سایت پروژه ساختمانی"], ar: ["تصميم موقع عقاري", "تصميم موقع وكالة عقارية", "موقع إعلانات عقارية", "موقع مشروع عقاري", "تطوير بوابة عقارية"] },
  includedTitle: { en: "What our real estate website design includes", fa: "آنچه در طراحی سایت املاک تحویل می‌گیرید", ar: "ما يتضمنه تصميم موقع عقاري لدينا" },
  seoTitle: {
    en: "Real Estate Website Design for Agencies",
    fa: "طراحی سایت املاک و سایت پروژه‌های ساختمانی",
    ar: "تصميم موقع عقاري للوكالات والمطورين",
  },
  metaDescription: {
    en: "Real estate website design with fast property search, map listings, developer project pages and lead routing to agents. From {usd:3500}.",
    fa: "طراحی سایت املاک با جستجوی سریع ملک، نمایش روی نقشه، صفحه پروژه برای سازندگان و ارسال درخواست به مشاور. از {usd:3500}.",
    ar: "تصميم موقع عقاري ببحث سريع عن العقارات وعرض على الخريطة وصفحات مشاريع للمطورين وتوجيه الطلبات للوكلاء. من {usd:3500}.",
  },
  h1: {
    en: "Real Estate Website Design for Agencies and Developers",
    fa: "طراحی سایت املاک برای مشاوران املاک و سازندگان",
    ar: "تصميم موقع عقاري للوكالات والمطورين",
  },
  eyebrow: { en: "Industry: real estate", fa: "صنعت: املاک و ساختمان", ar: "القطاع: العقارات" },
  intro: {
    en: "Real estate website design has one job: buyers and tenants filter dozens of listings before they call. We build property sites with fast search, clear listing pages and a direct line to the right agent, plus project sites for developers launching new buildings.",
    fa: "در طراحی سایت املاک یک نکته مهم است: خریدار و مستاجر قبل از تماس ده‌ها آگهی را فیلتر می‌کند. سایتی می‌سازیم با جستجوی سریع، صفحه آگهی روشن و ارتباط مستقیم با مشاور درست، و سایت پروژه برای سازندگانی که ساختمان تازه عرضه می‌کنند.",
    ar: "في تصميم موقع عقاري نعرف أن المشترين والمستأجرين يصفّون عشرات الإعلانات قبل الاتصال. نبني مواقع ببحث سريع وصفحات إعلان واضحة وخط مباشر للوكيل المناسب، ومواقع مشاريع للمطورين الذين يطلقون مباني جديدة.",
  },
  startingUsd: 3500,
  overviewTitle: {
    en: "Listings sell when search is fast and photos load instantly.",
    fa: "آگهی وقتی می‌فروشد که جستجو سریع و عکس‌ها فوری باشند.",
    ar: "تُباع العقارات عندما يكون البحث سريعاً والصور فورية.",
  },
  overview: {
    en: [
      "Property sites carry hundreds of large photos and many filters, which is exactly what makes template sites slow. Slow search sends buyers back to the big listing portals, where you compete with everyone.",
      "We built a regional real estate platform with advanced search, buy, sell and rent listings and paid featured ads. The same approach works for agencies that want their own lead channel and for developers that need a sales site per project.",
    ],
    fa: [
      "سایت املاک صدها عکس حجیم و فیلترهای زیاد دارد و همین سایت‌های قالبی را کند می‌کند. جستجوی کند، خریدار را به سایت‌های بزرگ آگهی برمی‌گرداند که در آن با همه رقابت می‌کنید.",
      "ما یک پلتفرم املاک استانی با جستجوی پیشرفته، آگهی خرید و فروش و اجاره و آگهی ویژه ساخته‌ایم. همین رویکرد برای دفاتر املاکی که کانال جذب مشتری خودشان را می‌خواهند و سازندگانی که برای هر پروژه سایت فروش لازم دارند، جواب می‌دهد.",
    ],
    ar: [
      "تحمل المواقع العقارية مئات الصور الكبيرة وفلاتر كثيرة، وهذا ما يجعل المواقع الجاهزة بطيئة. والبحث البطيء يعيد المشترين إلى بوابات الإعلانات الكبرى حيث تنافس الجميع.",
      "بنينا منصة عقارية إقليمية ببحث متقدم وإعلانات بيع وشراء وإيجار وإعلانات مميزة مدفوعة. والنهج نفسه يناسب الوكالات التي تريد قناة عملاء خاصة بها والمطورين الذين يحتاجون موقع مبيعات لكل مشروع.",
    ],
  },
  included: [
    {
      title: { en: "Fast property search", fa: "جستجوی سریع ملک", ar: "بحث سريع عن العقارات" },
      body: { en: "Filters for type, price, area and rooms that respond instantly, with saved searches.", fa: "فیلتر نوع، قیمت، متراژ و اتاق با پاسخ فوری و ذخیره جستجو.", ar: "فلاتر للنوع والسعر والمساحة والغرف تستجيب فوراً مع حفظ البحث." },
    },
    {
      title: { en: "Map listings", fa: "نمایش روی نقشه", ar: "الإعلانات على الخريطة" },
      body: { en: "Properties on a map with neighbourhood information.", fa: "نمایش املاک روی نقشه با اطلاعات محله.", ar: "عرض العقارات على خريطة مع معلومات الحي." },
    },
    {
      title: { en: "Listing management", fa: "مدیریت آگهی", ar: "إدارة الإعلانات" },
      body: { en: "Agents add listings and photos from their phone; featured ads can be paid online.", fa: "مشاوران از موبایل آگهی و عکس اضافه می‌کنند و آگهی ویژه آنلاین پرداخت می‌شود.", ar: "يضيف الوكلاء الإعلانات والصور من الهاتف، ويمكن دفع الإعلانات المميزة عبر الإنترنت." },
    },
    {
      title: { en: "Developer project sites", fa: "سایت پروژه سازندگان", ar: "مواقع مشاريع المطورين" },
      body: { en: "Floor plans, unit availability, progress updates and brochure downloads.", fa: "نقشه طبقات، واحدهای موجود، گزارش پیشرفت و دانلود بروشور.", ar: "مخططات الطوابق وتوفر الوحدات وتحديثات التقدم وتنزيل الكتيب." },
    },
    {
      title: { en: "Lead routing", fa: "ارسال درخواست به مشاور", ar: "توجيه الطلبات" },
      body: { en: "Enquiries go to the listing's agent by WhatsApp, SMS or CRM.", fa: "درخواست‌ها با واتس‌اپ، پیامک یا CRM به مشاور همان آگهی می‌رسد.", ar: "تصل الطلبات إلى وكيل الإعلان عبر واتساب أو الرسائل أو CRM." },
    },
    {
      title: { en: "Real estate SEO", fa: "سئوی املاک", ar: "SEO عقاري" },
      body: { en: "Neighbourhood and property-type pages built for local searches.", fa: "صفحات محله و نوع ملک برای جستجوهای محلی.", ar: "صفحات الأحياء وأنواع العقارات للبحث المحلي." },
    },
  ],
  process: webDevelopment.process,
  plans: [plan("growth"), plan("custom"), plan("care")],
  plansNote: webDevelopment.plansNote,
  tools: ["Next.js", "Payload CMS", "TypeScript", "PostgreSQL", "Mapbox / Neshan", "Google Analytics 4"],
  portfolioCategories: ["website"],
  portfolioSlugs: ["gilan-amlak"],
  reviewNames: ["Sepehr Rajabi", "Mahtab Kheiri", "Saman Nooraei"],
  faqs: [
    {
      q: { en: "How much does a real estate website cost?", fa: "هزینه طراحی سایت املاک چقدر است؟", ar: "كم تكلفة الموقع العقاري؟" },
      a: {
        en: "An agency or project site with listings starts at {usd:3500}. Portals with agent accounts, paid ads and advanced search start from {usd:8000}.",
        fa: "سایت دفتر املاک یا پروژه با بخش آگهی از {usd:3500} شروع می‌شود. پلتفرم‌هایی با حساب مشاور، آگهی پولی و جستجوی پیشرفته از {usd:8000} شروع می‌شوند.",
        ar: "يبدأ موقع الوكالة أو المشروع مع الإعلانات من {usd:3500}. والبوابات بحسابات الوكلاء والإعلانات المدفوعة والبحث المتقدم تبدأ من {usd:8000}.",
      },
    },
    {
      q: { en: "Can listings be imported from our current system?", fa: "آگهی‌ها از سامانه فعلی ما منتقل می‌شوند؟", ar: "هل يمكن استيراد الإعلانات من نظامنا الحالي؟" },
      a: {
        en: "Yes, from a spreadsheet, an export file or the old site's database, including photos.",
        fa: "بله، از فایل اکسل، خروجی سامانه یا پایگاه داده سایت قبلی، همراه عکس‌ها.",
        ar: "نعم، من جدول بيانات أو ملف تصدير أو قاعدة بيانات الموقع القديم بما فيها الصور.",
      },
    },
    {
      q: { en: "Do you build sites for a single building project?", fa: "برای یک پروژه ساختمانی تکی هم سایت می‌سازید؟", ar: "هل تبنون موقعاً لمشروع مبنى واحد؟" },
      a: {
        en: "Yes. A project site with floor plans, unit availability and a lead form is usually a Launch or Growth site and can go live in two to four weeks.",
        fa: "بله. سایت پروژه با نقشه طبقات، واحدهای موجود و فرم درخواست معمولا در قالب سایت شروع یا رشد است و در ۲ تا ۴ هفته آماده می‌شود.",
        ar: "نعم. موقع المشروع بمخططات الطوابق والوحدات المتاحة ونموذج طلب يكون عادة موقع انطلاق أو نمو، ويُطلق خلال أسبوعين إلى أربعة.",
      },
    },
  ],
  cta: {
    title: { en: "Want your own source of property leads?", fa: "کانال جذب مشتری ملک خودتان را می‌خواهید؟", ar: "تريد مصدرك الخاص لطلبات العقارات؟" },
    body: { en: "Tell us how many listings and agents you have. We'll suggest the right set-up and a fixed price.", fa: "بگویید چند آگهی و مشاور دارید. ساختار مناسب و قیمت قطعی را پیشنهاد می‌دهیم.", ar: "أخبرنا بعدد الإعلانات والوكلاء لديك، وسنقترح الإعداد المناسب وسعراً ثابتاً." },
  },
}
