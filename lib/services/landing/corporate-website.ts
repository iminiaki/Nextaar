import type { LandingContent } from "../types"
import { webDevelopment } from "../web-development"

const plan = (id: string) => webDevelopment.plans.find((p) => p.id === id)!

export const corporateWebsite: LandingContent = {
  kind: "solution",
  parent: "web-development",
  slug: "corporate-website",
  schemaType: "Corporate website design",
  navTitle: { en: "Corporate website design", fa: "طراحی سایت شرکتی", ar: "تصميم مواقع الشركات" },
  keywords: { en: ["corporate website design", "company website design", "B2B website design", "corporate website development", "bilingual corporate website"], fa: ["طراحی سایت شرکتی", "قیمت طراحی سایت شرکتی", "شرکت طراحی سایت", "طراحی سایت شرکتی حرفه ای", "طراحی سایت اختصاصی"], ar: ["تصميم مواقع الشركات", "تصميم موقع شركة", "تصميم موقع تعريفي للشركة", "شركة تصميم مواقع", "موقع شركة ثنائي اللغة"] },
  includedTitle: { en: "What our corporate website design includes", fa: "آنچه در طراحی سایت شرکتی تحویل می‌گیرید", ar: "ما يتضمنه تصميم مواقع الشركات لدينا" },
  guides: { fa: [{"title": "راهنمای طراحی سایت شرکتی: صفحات ضروری و قیمت", "href": "/fa/blog/طراحی-سایت-شرکتی"}, {"title": "قیمت طراحی سایت ۱۴۰۵", "href": "/fa/blog/قیمت-طراحی-سایت-۱۴۰۵"}] },
  seoTitle: {
    en: "Corporate Website Design for Established Companies",
    fa: "طراحی سایت شرکتی حرفه‌ای",
    ar: "تصميم مواقع الشركات الاحترافية",
  },
  metaDescription: {
    en: "Corporate website design that earns trust with buyers and partners: fast, bilingual, SEO-ready sites your team can edit. Fixed prices from {usd:1500}.",
    fa: "طراحی سایت شرکتی سریع، دوزبانه و آماده سئو که اعتماد مدیران خرید و شرکای تجاری را جلب می‌کند. قیمت قطعی از {usd:1500}. پروپوزال رایگان بگیرید.",
    ar: "تصميم مواقع الشركات بسرعة عالية وبلغتين وجاهزية لـ SEO، يكسب ثقة فرق المشتريات والشركاء. أسعار ثابتة من {usd:1500}. احصل على عرض مجاني.",
  },
  h1: {
    en: "Corporate Website Design That Wins Trust Before the First Meeting",
    fa: "طراحی سایت شرکتی که قبل از اولین جلسه اعتماد می‌سازد",
    ar: "تصميم مواقع الشركات الذي يكسب الثقة قبل الاجتماع الأول",
  },
  eyebrow: { en: "Corporate websites", fa: "سایت شرکتی", ar: "مواقع الشركات" },
  intro: {
    en: "Our corporate website design starts from what buyers, partners and job candidates check before they call. We build sites that explain what you do in seconds, show proof of your track record and turn serious visitors into enquiries.",
    fa: "طراحی سایت شرکتی در لستار از سوال‌های خریدار شروع می‌شود. خریدار، شریک تجاری و نیروی متخصص قبل از تماس، سایت شما را بررسی می‌کنند؛ ما سایتی می‌سازیم که در چند ثانیه کار شما را معرفی کند، سوابقتان را با شواهد نشان دهد و بازدیدکننده جدی را به درخواست همکاری تبدیل کند.",
    ar: "في تصميم مواقع الشركات نبدأ مما يتفقده المشترون والشركاء والمرشحون قبل الاتصال. نبني مواقع تشرح ما تقدمه في ثوانٍ، وتعرض سجل إنجازاتك بالأدلة، وتحوّل الزائر الجاد إلى طلب تعاون.",
  },
  startingUsd: 1500,
  overviewTitle: {
    en: "A corporate site is judged in the first ten seconds.",
    fa: "سایت شرکتی در ده ثانیه اول قضاوت می‌شود.",
    ar: "يُحكم على موقع الشركة في الثواني العشر الأولى.",
  },
  overview: {
    en: [
      "Many company websites were built years ago and still describe the business as it was then: outdated project lists, no certificates, slow pages and a contact form nobody checks. For a buyer comparing suppliers, that reads as risk.",
      "We start from the questions your buyers actually ask: what you do, for whom, at what scale, and why they should trust you. The site is structured around projects, capabilities, certificates and clear contact paths, built on a fast stack your team can edit without a developer.",
    ],
    fa: [
      "سایت بسیاری از شرکت‌ها سال‌ها پیش ساخته شده و هنوز همان تصویر قدیمی را نشان می‌دهد: فهرست پروژه‌های کهنه، بدون گواهی‌نامه، صفحات کند و فرم تماسی که کسی آن را نمی‌خواند. برای خریداری که چند تامین‌کننده را مقایسه می‌کند، این یعنی ریسک.",
      "ما از سوال‌هایی شروع می‌کنیم که خریدار شما واقعا می‌پرسد: چه کاری انجام می‌دهید، برای چه کسی، در چه مقیاسی و چرا باید به شما اعتماد کند. سایت حول پروژه‌ها، توانمندی‌ها، گواهی‌نامه‌ها و مسیرهای تماس روشن ساخته می‌شود، روی استکی سریع که تیم شما بدون برنامه‌نویس ویرایشش می‌کند.",
    ],
    ar: [
      "كثير من مواقع الشركات بُني قبل سنوات وما زال يصف الشركة كما كانت: قوائم مشاريع قديمة، بلا شهادات، وصفحات بطيئة، ونموذج تواصل لا يتابعه أحد. بالنسبة للمشتري الذي يقارن بين الموردين، هذا يعني مخاطرة.",
      "نبدأ من الأسئلة التي يطرحها المشتري فعلاً: ماذا تقدم، ولمن، وبأي حجم، ولماذا يثق بك. يُبنى الموقع حول المشاريع والقدرات والشهادات ومسارات تواصل واضحة، على تقنية سريعة يحررها فريقك دون مطوّر.",
    ],
  },
  included: [
    {
      title: { en: "Messaging and page structure", fa: "پیام و ساختار صفحات", ar: "الرسالة وبنية الصفحات" },
      body: {
        en: "A sitemap and copy outline built around your buyers' questions, not an org chart.",
        fa: "نقشه سایت و ساختار محتوا بر اساس سوال‌های خریدار، نه چارت سازمانی.",
        ar: "خريطة موقع وهيكل محتوى مبني على أسئلة المشتري، لا على الهيكل التنظيمي.",
      },
    },
    {
      title: { en: "Projects and case studies", fa: "پروژه‌ها و مطالعه موردی", ar: "المشاريع ودراسات الحالة" },
      body: {
        en: "A filterable project showcase with scale, location, year and results for each project.",
        fa: "نمایش پروژه‌ها با فیلتر، همراه مقیاس، محل، سال و نتیجه هر پروژه.",
        ar: "عرض مشاريع قابل للتصفية مع الحجم والموقع والسنة والنتائج لكل مشروع.",
      },
    },
    {
      title: { en: "Trust signals", fa: "نشانه‌های اعتماد", ar: "إشارات الثقة" },
      body: {
        en: "Certificates, client logos, team profiles and standards your buyers look for.",
        fa: "گواهی‌نامه‌ها، لوگوی مشتریان، معرفی تیم و استانداردهایی که خریدار دنبالشان است.",
        ar: "الشهادات وشعارات العملاء وملفات الفريق والمعايير التي يبحث عنها المشتري.",
      },
    },
    {
      title: { en: "Persian, English and Arabic", fa: "فارسی، انگلیسی و عربی", ar: "العربية والإنجليزية والفارسية" },
      body: {
        en: "Each language on its own URL with hreflang, so you can reach export markets and Gulf partners.",
        fa: "هر زبان روی آدرس مستقل با hreflang، تا به بازارهای صادراتی و شرکای حاشیه خلیج فارس برسید.",
        ar: "كل لغة بعنوان مستقل مع hreflang للوصول إلى أسواق التصدير وشركاء الخليج.",
      },
    },
    {
      title: { en: "Lead capture and tracking", fa: "جذب درخواست و ردیابی", ar: "جذب الطلبات والتتبع" },
      body: {
        en: "Enquiry forms, WhatsApp and call tracking in Google Analytics, so you see which pages bring business.",
        fa: "فرم درخواست، واتس‌اپ و ردیابی تماس در گوگل آنالیتیکس تا ببینید کدام صفحه مشتری می‌آورد.",
        ar: "نماذج طلب وواتساب وتتبع المكالمات في Google Analytics لتعرف أي صفحة تجلب العمل.",
      },
    },
    {
      title: { en: "Editable CMS and training", fa: "پنل مدیریت و آموزش", ar: "نظام إدارة محتوى وتدريب" },
      body: {
        en: "Your team updates projects, news and jobs without a developer, after a recorded training session.",
        fa: "تیم شما بعد از یک جلسه آموزش ضبط‌شده، پروژه‌ها، اخبار و آگهی‌های استخدام را بدون برنامه‌نویس به‌روز می‌کند.",
        ar: "يحدّث فريقك المشاريع والأخبار والوظائف دون مطوّر بعد جلسة تدريب مسجلة.",
      },
    },
  ],
  process: webDevelopment.process,
  plans: [plan("launch"), plan("growth"), plan("custom"), plan("care")],
  plansNote: webDevelopment.plansNote,
  tools: ["Next.js", "React", "TypeScript", "Payload CMS", "WordPress", "Tailwind CSS", "Google Analytics 4", "Google Search Console"],
  portfolioCategories: ["website"],
  portfolioSlugs: ["nvco", "steelchi", "arantouch"],
  reviewNames: ["Mahtab Kheiri", "Sepehr Rajabi", "Saman Nooraei"],
  faqs: [
    {
      q: { en: "How much does a corporate website cost?", fa: "هزینه طراحی سایت شرکتی چقدر است؟", ar: "كم تكلفة موقع الشركة؟" },
      a: {
        en: "A 5-page corporate site starts at {usd:1500}. Most established companies choose the Growth website at {usd:3500}, with up to 15 pages, two languages and a project showcase. You get a fixed price in the proposal.",
        fa: "سایت شرکتی ۵ صفحه‌ای از {usd:1500} شروع می‌شود. بیشتر شرکت‌های جاافتاده سایت رشد را با {usd:3500} انتخاب می‌کنند که تا ۱۵ صفحه، دو زبان و بخش نمایش پروژه‌ها دارد. قیمت قطعی در پروپوزال اعلام می‌شود.",
        ar: "يبدأ موقع الشركة من 5 صفحات من {usd:1500}. تختار معظم الشركات موقع النمو بـ {usd:3500}، حتى 15 صفحة بلغتين مع عرض المشاريع. تحصل على سعر ثابت في العرض.",
      },
    },
    {
      q: { en: "What pages does a corporate website need?", fa: "سایت شرکتی چه صفحاتی لازم دارد؟", ar: "ما الصفحات التي يحتاجها موقع الشركة؟" },
      a: {
        en: "Usually a home page, about and team, services or products, projects, certificates, news, careers and contact. We confirm the list in discovery based on what your buyers need to see.",
        fa: "معمولا صفحه اصلی، درباره ما و تیم، خدمات یا محصولات، پروژه‌ها، گواهی‌نامه‌ها، اخبار، فرصت‌های شغلی و تماس. فهرست نهایی را در جلسه شناخت و بر اساس نیاز خریدار شما مشخص می‌کنیم.",
        ar: "عادة: الرئيسية، من نحن والفريق، الخدمات أو المنتجات، المشاريع، الشهادات، الأخبار، الوظائف، والتواصل. نؤكد القائمة في مرحلة الاكتشاف حسب ما يحتاج المشتري رؤيته.",
      },
    },
    {
      q: { en: "Can you write the content?", fa: "محتوای سایت را هم می‌نویسید؟", ar: "هل تكتبون المحتوى؟" },
      a: {
        en: "Yes. We interview your team and write the core pages in Persian, English or Arabic. You review every page before launch.",
        fa: "بله. با تیم شما مصاحبه می‌کنیم و صفحات اصلی را به فارسی، انگلیسی یا عربی می‌نویسیم. همه صفحات قبل از انتشار به تایید شما می‌رسد.",
        ar: "نعم. نجري مقابلات مع فريقك ونكتب الصفحات الأساسية بالعربية أو الإنجليزية أو الفارسية، وتراجع كل صفحة قبل الإطلاق.",
      },
    },
    {
      q: { en: "We already have a site. Will we lose our Google rankings?", fa: "سایت فعلی داریم. رتبه گوگل را از دست می‌دهیم؟", ar: "لدينا موقع حالي. هل سنخسر ترتيبنا في Google؟" },
      a: {
        en: "No. We map every old URL to its new address and set up redirects before launch, then watch Search Console for the following weeks.",
        fa: "خیر. قبل از انتشار، هر آدرس قدیمی را به آدرس جدید نگاشت و ریدایرکت می‌کنیم و در هفته‌های بعد سرچ کنسول را زیر نظر داریم.",
        ar: "لا. نربط كل عنوان قديم بعنوانه الجديد ونضبط إعادة التوجيه قبل الإطلاق، ثم نراقب Search Console في الأسابيع التالية.",
      },
    },
    {
      q: { en: "How long does it take?", fa: "چقدر زمان می‌برد؟", ar: "كم يستغرق؟" },
      a: {
        en: "Two to three weeks for a launch site and four to six weeks for a bilingual growth site, depending on how quickly content and feedback come back.",
        fa: "سایت شروع ۲ تا ۳ هفته و سایت رشد دوزبانه ۴ تا ۶ هفته، بسته به سرعت آماده شدن محتوا و بازخورد.",
        ar: "من أسبوعين إلى ثلاثة لموقع الانطلاق، ومن أربعة إلى ستة أسابيع لموقع نمو بلغتين، حسب سرعة المحتوى والملاحظات.",
      },
    },
  ],
  cta: {
    title: { en: "Ready for a site that matches your company?", fa: "سایتی می‌خواهید که هم‌اندازه شرکتتان باشد؟", ar: "هل تريد موقعاً يليق بشركتك؟" },
    body: {
      en: "Send us your current site. We'll reply with a page plan, a timeline and a fixed price.",
      fa: "آدرس سایت فعلی را بفرستید. نقشه صفحات، زمان‌بندی و قیمت قطعی را برایتان می‌فرستیم.",
      ar: "أرسل لنا موقعك الحالي، وسنرد بخطة الصفحات والجدول الزمني وسعر ثابت.",
    },
  },
}
