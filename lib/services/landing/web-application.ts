import type { LandingContent } from "../types"
import { webDevelopment } from "../web-development"

const plan = (id: string) => webDevelopment.plans.find((p) => p.id === id)!

export const webApplication: LandingContent = {
  kind: "solution",
  parent: "web-development",
  slug: "web-application",
  schemaType: "Web application development",
  navTitle: { en: "Web app development", fa: "طراحی وب‌اپلیکیشن", ar: "تطوير تطبيقات الويب" },
  keywords: { en: ["web application development", "custom web app development", "customer portal development", "dashboard development", "booking system development"], fa: ["طراحی وب اپلیکیشن", "طراحی پنل کاربری", "طراحی داشبورد مدیریتی", "طراحی سامانه نوبت دهی", "هزینه طراحی وب اپلیکیشن"], ar: ["تطوير تطبيقات الويب", "تصميم تطبيق ويب", "تطوير بوابة العملاء", "تصميم لوحة تحكم", "نظام حجز مواعيد"] },
  includedTitle: { en: "What we build in web application development", fa: "آنچه در طراحی وب اپلیکیشن می‌سازیم", ar: "ما نبنيه في تطوير تطبيقات الويب" },
  guides: { fa: [{"title": "راهنمای طراحی وب اپلیکیشن: پنل، داشبورد و سامانه", "href": "/fa/blog/طراحی-وب-اپلیکیشن"}] },
  seoTitle: {
    en: "Web Application Development: Portals & Dashboards",
    fa: "طراحی وب‌اپلیکیشن، پنل و داشبورد اختصاصی",
    ar: "تطوير تطبيقات الويب والبوابات ولوحات التحكم",
  },
  metaDescription: {
    en: "Web application development for customer portals, booking systems and dashboards, with role-based access and APIs, built in phases. Projects from {usd:8000}.",
    fa: "طراحی وب‌اپلیکیشن اختصاصی، پنل مشتری، سامانه رزرو و داشبورد با سطح دسترسی و API، با تحویل فازبندی‌شده. پروژه‌ها از {usd:8000}. پروپوزال رایگان بگیرید.",
    ar: "تطوير تطبيقات الويب المخصصة: بوابات عملاء وأنظمة حجز ولوحات تحكم بصلاحيات وواجهات API، تُسلَّم على مراحل. المشاريع من {usd:8000}.",
  },
  h1: {
    en: "Web Application Development for Portals, Dashboards and Internal Tools",
    fa: "طراحی وب‌اپلیکیشن، پنل و ابزار داخلی",
    ar: "تطوير تطبيقات الويب للبوابات ولوحات التحكم والأدوات الداخلية",
  },
  eyebrow: { en: "Web apps", fa: "وب‌اپلیکیشن", ar: "تطبيقات الويب" },
  intro: {
    en: "Web application development makes sense when spreadsheets, phone calls and copy-pasted messages start slowing your team down. We design and build portals, booking systems and dashboards that your customers and staff actually use.",
    fa: "طراحی وب‌اپلیکیشن وقتی لازم می‌شود که اکسل، تماس تلفنی و پیام‌های کپی‌شده سرعت تیم را بگیرند. پنل مشتری، سامانه رزرو و داشبوردی طراحی و پیاده‌سازی می‌کنیم که مشتریان و کارکنانتان واقعا از آن استفاده کنند.",
    ar: "تطوير تطبيقات الويب هو الحل عندما تبطئ الجداول والمكالمات والرسائل المنسوخة فريقك. نصمم ونبني بوابات وأنظمة حجز ولوحات تحكم يستخدمها عملاؤك وموظفوك فعلاً.",
  },
  startingUsd: 8000,
  overviewTitle: {
    en: "Software projects fail on scope, not on code.",
    fa: "پروژه نرم‌افزاری معمولا سر محدوده شکست می‌خورد، نه سر کد.",
    ar: "تفشل مشاريع البرمجيات بسبب النطاق لا بسبب الكود.",
  },
  overview: {
    en: [
      "Most web app projects go over budget because the first version tries to do everything. We map the real workflow with the people who will use it, then agree on a first release that solves the most expensive problem.",
      "Each phase ends with working software in your hands, not slides. The app is built on TypeScript, a typed API and a relational database, with roles, audit logs and backups from the first release, so it can grow without a rewrite.",
    ],
    fa: [
      "بیشتر پروژه‌های وب‌اپ از بودجه بیرون می‌زنند چون نسخه اول می‌خواهد همه کار را بکند. ما فرایند واقعی را با کسانی که از آن استفاده می‌کنند نقشه می‌کشیم و روی نسخه اولی توافق می‌کنیم که پرهزینه‌ترین مشکل را حل کند.",
      "هر فاز با نرم‌افزار قابل استفاده تمام می‌شود، نه اسلاید. وب‌اپ روی TypeScript، API تایپ‌شده و پایگاه داده رابطه‌ای ساخته می‌شود و از نسخه اول سطح دسترسی، لاگ تغییرات و بکاپ دارد تا بدون بازنویسی رشد کند.",
    ],
    ar: [
      "تتجاوز معظم مشاريع تطبيقات الويب الميزانية لأن النسخة الأولى تحاول فعل كل شيء. نرسم سير العمل الحقيقي مع من سيستخدمه، ثم نتفق على إصدار أول يحل المشكلة الأكثر تكلفة.",
      "تنتهي كل مرحلة ببرنامج يعمل بين يديك لا بشرائح عرض. يُبنى التطبيق على TypeScript وواجهة API مكتوبة الأنواع وقاعدة بيانات علائقية، مع صلاحيات وسجل تغييرات ونسخ احتياطي منذ الإصدار الأول لينمو دون إعادة كتابة.",
    ],
  },
  included: [
    {
      title: { en: "Workflow mapping", fa: "نقشه فرایند", ar: "رسم سير العمل" },
      body: {
        en: "Interviews with real users and a written spec of roles, screens and data before any code.",
        fa: "مصاحبه با کاربران واقعی و مستند مکتوب نقش‌ها، صفحه‌ها و داده‌ها قبل از هر کدی.",
        ar: "مقابلات مع المستخدمين ووثيقة مكتوبة للأدوار والشاشات والبيانات قبل أي كود.",
      },
    },
    {
      title: { en: "Customer portals", fa: "پنل مشتری", ar: "بوابات العملاء" },
      body: {
        en: "Self-service accounts for orders, documents, tickets and invoices.",
        fa: "حساب کاربری برای سفارش، مدارک، تیکت و فاکتور، بدون نیاز به تماس.",
        ar: "حسابات خدمة ذاتية للطلبات والمستندات والتذاكر والفواتير.",
      },
    },
    {
      title: { en: "Booking and scheduling", fa: "رزرو و نوبت‌دهی", ar: "الحجز والمواعيد" },
      body: {
        en: "Calendars, capacity rules, payments and reminders by SMS or email.",
        fa: "تقویم، قوانین ظرفیت، پرداخت و یادآوری با پیامک یا ایمیل.",
        ar: "تقويمات وقواعد سعة ودفع وتذكيرات بالرسائل أو البريد.",
      },
    },
    {
      title: { en: "Dashboards and reports", fa: "داشبورد و گزارش", ar: "لوحات التحكم والتقارير" },
      body: {
        en: "Live numbers for managers, with exports and permissions per role.",
        fa: "عددهای زنده برای مدیران، با خروجی گرفتن و دسترسی بر اساس نقش.",
        ar: "أرقام مباشرة للمدراء مع التصدير والصلاحيات حسب الدور.",
      },
    },
    {
      title: { en: "Integrations and APIs", fa: "اتصال به سرویس‌ها و API", ar: "التكاملات وواجهات API" },
      body: {
        en: "Connections to accounting, CRM, SMS, payment and your existing systems.",
        fa: "اتصال به حسابداری، CRM، پیامک، پرداخت و سامانه‌های فعلی شما.",
        ar: "ربط بالمحاسبة وCRM والرسائل والدفع وأنظمتك الحالية.",
      },
    },
    {
      title: { en: "Security and backups", fa: "امنیت و بکاپ", ar: "الأمان والنسخ الاحتياطي" },
      body: {
        en: "Role-based access, audit logs, daily backups and uptime monitoring.",
        fa: "دسترسی مبتنی بر نقش، لاگ تغییرات، بکاپ روزانه و پایش آپتایم.",
        ar: "صلاحيات حسب الدور وسجل تغييرات ونسخ احتياطي يومي ومراقبة التشغيل.",
      },
    },
  ],
  process: [
    {
      title: { en: "Discovery and spec", fa: "شناخت و مستند نیاز", ar: "الاكتشاف والمواصفات" },
      body: {
        en: "Workflow interviews, a written spec and a phased plan with fixed prices.",
        fa: "مصاحبه درباره فرایند، مستند مکتوب و برنامه فازبندی‌شده با قیمت قطعی.",
        ar: "مقابلات سير العمل ووثيقة مكتوبة وخطة مرحلية بأسعار ثابتة.",
      },
      duration: { en: "1–2 weeks", fa: "۱ تا ۲ هفته", ar: "1–2 أسبوع" },
    },
    {
      title: { en: "Prototype", fa: "نمونه اولیه", ar: "النموذج الأولي" },
      body: {
        en: "Clickable screens tested with real users before development.",
        fa: "صفحه‌های قابل کلیک که قبل از برنامه‌نویسی با کاربران واقعی تست می‌شوند.",
        ar: "شاشات قابلة للنقر تُختبر مع مستخدمين حقيقيين قبل التطوير.",
      },
      duration: { en: "1–2 weeks", fa: "۱ تا ۲ هفته", ar: "1–2 أسبوع" },
    },
    {
      title: { en: "First release", fa: "نسخه اول", ar: "الإصدار الأول" },
      body: {
        en: "The core workflow, live for a pilot group.",
        fa: "فرایند اصلی، فعال برای یک گروه آزمایشی.",
        ar: "سير العمل الأساسي متاحاً لمجموعة تجريبية.",
      },
      duration: { en: "4–8 weeks", fa: "۴ تا ۸ هفته", ar: "4–8 أسابيع" },
    },
    {
      title: { en: "Rollout", fa: "راه‌اندازی کامل", ar: "التعميم" },
      body: {
        en: "Training, data migration and launch for all users.",
        fa: "آموزش، انتقال داده و راه‌اندازی برای همه کاربران.",
        ar: "التدريب ونقل البيانات والإطلاق لكل المستخدمين.",
      },
      duration: { en: "1–2 weeks", fa: "۱ تا ۲ هفته", ar: "1–2 أسبوع" },
    },
    {
      title: { en: "Next phases", fa: "فازهای بعد", ar: "المراحل التالية" },
      body: {
        en: "New features planned from usage data and feedback.",
        fa: "امکانات تازه بر اساس داده استفاده و بازخورد.",
        ar: "ميزات جديدة مخططة من بيانات الاستخدام والملاحظات.",
      },
      duration: { en: "Ongoing", fa: "مستمر", ar: "مستمر" },
    },
  ],
  plans: [plan("custom"), plan("care")],
  plansNote: {
    en: "Web apps are priced per phase after the discovery week. Each phase has a fixed price and a working release at the end.",
    fa: "قیمت وب‌اپ بعد از هفته شناخت و برای هر فاز جدا اعلام می‌شود. هر فاز قیمت قطعی دارد و با یک نسخه قابل استفاده تمام می‌شود.",
    ar: "تُسعَّر تطبيقات الويب لكل مرحلة بعد أسبوع الاكتشاف. لكل مرحلة سعر ثابت وتنتهي بإصدار يعمل.",
  },
  tools: ["Next.js", "React", "TypeScript", "Node.js", "Payload CMS", "PostgreSQL", "Docker", "REST & GraphQL APIs"],
  portfolioCategories: ["website"],
  portfolioSlugs: ["gilan-amlak", "partix", "dr-lahooti"],
  reviewNames: ["Dr Ramin Ajami", "Mahtab Kheiri", "Sepehr Rajabi"],
  faqs: [
    {
      q: { en: "How much does a web app cost?", fa: "هزینه طراحی وب‌اپلیکیشن چقدر است؟", ar: "كم تكلفة تطبيق الويب؟" },
      a: {
        en: "Most web apps start from {usd:8000} for the first release. After the discovery week you get a phased plan where each phase has a fixed price.",
        fa: "بیشتر وب‌اپ‌ها برای نسخه اول از {usd:8000} شروع می‌شوند. بعد از هفته شناخت، برنامه فازبندی‌شده‌ای می‌گیرید که هر فاز آن قیمت قطعی دارد.",
        ar: "تبدأ معظم تطبيقات الويب من {usd:8000} للإصدار الأول. بعد أسبوع الاكتشاف تحصل على خطة مرحلية لكل مرحلة فيها سعر ثابت.",
      },
    },
    {
      q: { en: "Website or web app: which do I need?", fa: "سایت لازم دارم یا وب‌اپ؟", ar: "هل أحتاج موقعاً أم تطبيق ويب؟" },
      a: {
        en: "A website presents information to visitors. A web app lets signed-in users do work: book, order, track, approve or report. If people need an account to get something done, you need a web app.",
        fa: "سایت اطلاعات را به بازدیدکننده نشان می‌دهد. وب‌اپ به کاربر واردشده اجازه می‌دهد کاری انجام دهد: رزرو، سفارش، پیگیری، تایید یا گزارش. اگر کاربر برای انجام کاری حساب کاربری لازم دارد، وب‌اپ لازم دارید.",
        ar: "يعرض الموقع المعلومات للزائر. أما تطبيق الويب فيتيح للمستخدم المسجل إنجاز عمل: الحجز أو الطلب أو التتبع أو الموافقة أو التقارير. إذا احتاج الناس حساباً لإنجاز شيء، فأنت تحتاج تطبيق ويب.",
      },
    },
    {
      q: { en: "Who owns the code?", fa: "مالکیت کد با کیست؟", ar: "لمن ملكية الكود؟" },
      a: {
        en: "You do. The source code, database and accounts are handed over in your name, with documentation.",
        fa: "با شما. کد منبع، پایگاه داده و حساب‌ها همراه مستندات به نام شما تحویل می‌شوند.",
        ar: "لك. يُسلَّم الكود المصدري وقاعدة البيانات والحسابات باسمك مع التوثيق.",
      },
    },
    {
      q: { en: "Can it connect to our accounting or CRM software?", fa: "به نرم‌افزار حسابداری یا CRM ما وصل می‌شود؟", ar: "هل يتصل ببرنامج المحاسبة أو CRM لدينا؟" },
      a: {
        en: "Usually yes, through the software's API or a scheduled data sync. We check each system in discovery and include it in the fixed price.",
        fa: "معمولا بله، از طریق API آن نرم‌افزار یا همگام‌سازی زمان‌بندی‌شده. هر سامانه را در مرحله شناخت بررسی و در قیمت قطعی لحاظ می‌کنیم.",
        ar: "غالباً نعم، عبر واجهة API للبرنامج أو مزامنة مجدولة. نفحص كل نظام في مرحلة الاكتشاف ونضمّنه في السعر الثابت.",
      },
    },
    {
      q: { en: "Will it work on phones?", fa: "روی موبایل کار می‌کند؟", ar: "هل يعمل على الهواتف؟" },
      a: {
        en: "Yes. Every screen is designed for mobile first, and the app can be installed on the home screen as a PWA without an app store.",
        fa: "بله. همه صفحه‌ها اول برای موبایل طراحی می‌شوند و وب‌اپ را می‌توان بدون اپ‌استور، به‌صورت PWA روی صفحه اصلی گوشی نصب کرد.",
        ar: "نعم. تُصمَّم كل شاشة للجوال أولاً، ويمكن تثبيت التطبيق على الشاشة الرئيسية كتطبيق PWA دون متجر تطبيقات.",
      },
    },
  ],
  cta: {
    title: { en: "Have a process that needs software?", fa: "فرایندی دارید که نرم‌افزار لازم دارد؟", ar: "لديك عملية تحتاج برنامجاً؟" },
    body: {
      en: "Describe how it works today. We'll suggest a first release, a timeline and a fixed price.",
      fa: "بگویید امروز چطور انجام می‌شود. نسخه اول، زمان‌بندی و قیمت قطعی را پیشنهاد می‌دهیم.",
      ar: "صف لنا كيف تعمل اليوم، وسنقترح إصداراً أول وجدولاً زمنياً وسعراً ثابتاً.",
    },
  },
}
