import type { LandingContent } from "../types"
import { seoAeoGeo } from "../seo-aeo-geo"
import { webDevelopment } from "../web-development"

const customPlatform = webDevelopment.plans.find((p) => p.id === "custom")!
const authoritySeo = seoAeoGeo.plans.find((p) => p.id === "authority")!

export const enterprise: LandingContent = {
  kind: "enterprise",
  parent: "web-development",
  slug: "enterprise",
  schemaType: "Enterprise web development and digital services",
  navTitle: { en: "For organisations", fa: "برای سازمان‌ها", ar: "للمؤسسات" },
  seoTitle: {
    en: "Enterprise Web Development and Digital Partner",
    fa: "طراحی سایت سازمانی و همکار دیجیتال برای سازمان‌ها",
    ar: "تطوير المواقع للمؤسسات وشريك رقمي",
  },
  metaDescription: {
    en: "One accountable team for large websites, portals, SEO and campaigns: written SLAs, security reviews, uptime monitoring and a dedicated project manager.",
    fa: "یک تیم پاسخ‌گو برای سایت‌های بزرگ، پرتال، سئو و کمپین سازمان‌ها: SLA مکتوب، بررسی امنیت، پایش ۲۴ ساعته و مدیر پروژه اختصاصی.",
    ar: "فريق واحد مسؤول عن المواقع الكبيرة والبوابات وSEO والحملات: اتفاقية مستوى خدمة مكتوبة ومراجعات أمنية ومراقبة على مدار الساعة ومدير مشروع مخصص.",
  },
  h1: {
    en: "A Digital Partner for Organisations That Can't Afford Downtime",
    fa: "همکار دیجیتال برای سازمان‌هایی که توقف برایشان گران است",
    ar: "شريك رقمي للمؤسسات التي لا تحتمل التوقف",
  },
  eyebrow: { en: "For organisations", fa: "برای سازمان‌ها", ar: "للمؤسسات" },
  intro: {
    en: "Large companies need more than a good design. They need clear contracts, predictable delivery, security they can audit and a team that answers when something breaks. That is how we work with organisations.",
    fa: "شرکت‌های بزرگ به چیزی بیشتر از طراحی خوب نیاز دارند: قرارداد شفاف، تحویل قابل پیش‌بینی، امنیتی که بشود ممیزی‌اش کرد و تیمی که وقتی مشکلی پیش می‌آید جواب بدهد. ما با سازمان‌ها این‌طور کار می‌کنیم.",
    ar: "تحتاج الشركات الكبيرة إلى أكثر من تصميم جيد: عقود واضحة وتسليم متوقع وأمان قابل للتدقيق وفريق يستجيب عند حدوث عطل. هكذا نعمل مع المؤسسات.",
  },
  startingUsd: 8000,
  overviewTitle: {
    en: "Less risk, one point of accountability.",
    fa: "ریسک کمتر، یک نقطه پاسخ‌گویی.",
    ar: "مخاطر أقل ونقطة مساءلة واحدة.",
  },
  overview: {
    en: [
      "Organisations often split their website, SEO, ads and hosting between several contractors. When traffic drops or the site goes down, each one points at another, and nobody owns the outcome.",
      "We take responsibility for the whole stack, from design and code to hosting, search visibility and campaigns, under one contract with written response times. You get a dedicated project manager, monthly reports in your language and source code in your name.",
    ],
    fa: [
      "سازمان‌ها اغلب سایت، سئو، تبلیغات و هاست را بین چند پیمانکار تقسیم می‌کنند. وقتی ترافیک می‌افتد یا سایت از دسترس خارج می‌شود، هر کدام دیگری را مقصر می‌داند و کسی مسئول نتیجه نیست.",
      "ما مسئولیت کل زنجیره را می‌پذیریم، از طراحی و کد تا هاست، دیده شدن در جستجو و کمپین‌ها، در یک قرارداد با زمان پاسخ مکتوب. مدیر پروژه اختصاصی، گزارش ماهانه به زبان شما و کد منبع به نام سازمان شما تحویل می‌شود.",
    ],
    ar: [
      "كثيراً ما توزع المؤسسات الموقع وSEO والإعلانات والاستضافة على عدة متعاقدين. وعندما تنخفض الزيارات أو يتعطل الموقع، يلوم كل منهم الآخر ولا أحد يتحمل النتيجة.",
      "نتحمل مسؤولية السلسلة كاملة، من التصميم والكود إلى الاستضافة والظهور في البحث والحملات، بعقد واحد وأوقات استجابة مكتوبة. تحصل على مدير مشروع مخصص وتقارير شهرية بلغتك وكود مصدري باسم مؤسستك.",
    ],
  },
  included: [
    {
      title: { en: "Written SLA", fa: "SLA مکتوب", ar: "اتفاقية مستوى خدمة مكتوبة" },
      body: { en: "Agreed response and fix times for critical, major and minor issues.", fa: "زمان پاسخ و رفع مشکل توافق‌شده برای مشکلات بحرانی، مهم و جزئی.", ar: "أوقات استجابة وإصلاح متفق عليها للمشاكل الحرجة والكبيرة والصغيرة." },
    },
    {
      title: { en: "24/7 uptime monitoring", fa: "پایش ۲۴ ساعته آپتایم", ar: "مراقبة التشغيل على مدار الساعة" },
      body: { en: "Alerts, daily backups and a tested restore plan.", fa: "هشدار خودکار، بکاپ روزانه و برنامه بازیابی تست‌شده.", ar: "تنبيهات ونسخ احتياطي يومي وخطة استعادة مُختبرة." },
    },
    {
      title: { en: "Security reviews", fa: "بررسی امنیت", ar: "مراجعات أمنية" },
      body: { en: "Dependency updates, access reviews and a security checklist before every release.", fa: "به‌روزرسانی وابستگی‌ها، بازبینی دسترسی‌ها و چک‌لیست امنیتی قبل از هر انتشار.", ar: "تحديث الاعتماديات ومراجعة الصلاحيات وقائمة فحص أمني قبل كل إصدار." },
    },
    {
      title: { en: "Dedicated project manager", fa: "مدیر پروژه اختصاصی", ar: "مدير مشروع مخصص" },
      body: { en: "One contact who runs the roadmap, meetings and reporting.", fa: "یک نفر مسئول نقشه راه، جلسات و گزارش‌ها.", ar: "جهة تواصل واحدة تدير خارطة الطريق والاجتماعات والتقارير." },
    },
    {
      title: { en: "Procurement-ready paperwork", fa: "مستندات آماده برای واحد خرید", ar: "مستندات جاهزة للمشتريات" },
      body: { en: "Formal proposals, contracts, NDAs and invoices in Persian, English or Arabic.", fa: "پروپوزال رسمی، قرارداد، تعهد عدم افشا و فاکتور به فارسی، انگلیسی یا عربی.", ar: "عروض رسمية وعقود واتفاقيات عدم إفصاح وفواتير بالعربية أو الإنجليزية أو الفارسية." },
    },
    {
      title: { en: "Ownership and handover", fa: "مالکیت و تحویل", ar: "الملكية والتسليم" },
      body: { en: "Code, accounts and documentation in your name, so you are never locked in.", fa: "کد، حساب‌ها و مستندات به نام شما، تا هیچ‌وقت به ما وابسته نمانید.", ar: "الكود والحسابات والتوثيق باسمك، فلا تبقى مقيداً بنا أبداً." },
    },
  ],
  process: [
    {
      title: { en: "Discovery", fa: "شناخت", ar: "الاكتشاف" },
      body: { en: "Stakeholder interviews, a review of current systems and contracts.", fa: "مصاحبه با ذی‌نفعان و بررسی سامانه‌ها و قراردادهای فعلی.", ar: "مقابلات أصحاب المصلحة ومراجعة الأنظمة والعقود الحالية." },
      duration: { en: "1–2 weeks", fa: "۱ تا ۲ هفته", ar: "1–2 أسبوع" },
    },
    {
      title: { en: "Proposal and SLA", fa: "پروپوزال و SLA", ar: "العرض واتفاقية الخدمة" },
      body: { en: "Scope, phases, prices, response times and reporting agreed in writing.", fa: "محدوده، فازها، قیمت، زمان پاسخ و گزارش‌دهی به‌صورت مکتوب.", ar: "النطاق والمراحل والأسعار وأوقات الاستجابة والتقارير مكتوبة." },
      duration: { en: "1 week", fa: "۱ هفته", ar: "أسبوع" },
    },
    {
      title: { en: "Phased delivery", fa: "تحویل فازبندی‌شده", ar: "تسليم على مراحل" },
      body: { en: "Releases every two to four weeks with a review at each milestone.", fa: "انتشار هر دو تا چهار هفته و بازبینی در هر مرحله.", ar: "إصدارات كل أسبوعين إلى أربعة مع مراجعة عند كل مرحلة." },
      duration: { en: "Per phase", fa: "هر فاز", ar: "لكل مرحلة" },
    },
    {
      title: { en: "Operate and grow", fa: "نگهداری و رشد", ar: "التشغيل والنمو" },
      body: { en: "Monitoring, support, SEO and campaigns under the SLA, with monthly reports.", fa: "پایش، پشتیبانی، سئو و کمپین طبق SLA، با گزارش ماهانه.", ar: "مراقبة ودعم وSEO وحملات وفق الاتفاقية مع تقارير شهرية." },
      duration: { en: "Ongoing", fa: "مستمر", ar: "مستمر" },
    },
  ],
  plans: [
    customPlatform,
    {
      id: "enterprise-care",
      name: { en: "Enterprise Care", fa: "نگهداری سازمانی", ar: "رعاية المؤسسات" },
      description: {
        en: "SLA-backed support, monitoring and improvements for business-critical sites.",
        fa: "پشتیبانی با SLA، پایش و بهبود مستمر برای سایت‌های حیاتی کسب‌وکار.",
        ar: "دعم مضمون باتفاقية خدمة ومراقبة وتحسينات للمواقع الحيوية للأعمال.",
      },
      billing: "custom",
      featured: true,
      features: {
        en: ["Written response and fix times", "24/7 uptime monitoring and alerts", "Daily backups and restore tests", "Monthly security and speed report", "Pool of development hours each month"],
        fa: ["زمان پاسخ و رفع مشکل مکتوب", "پایش و هشدار ۲۴ ساعته", "بکاپ روزانه و تست بازیابی", "گزارش ماهانه امنیت و سرعت", "بسته ساعت توسعه در هر ماه"],
        ar: ["أوقات استجابة وإصلاح مكتوبة", "مراقبة وتنبيهات على مدار الساعة", "نسخ احتياطي يومي واختبار الاستعادة", "تقرير شهري للأمان والسرعة", "رصيد ساعات تطوير شهرياً"],
      },
    },
    authoritySeo,
  ],
  plansNote: {
    en: "Enterprise work is priced per phase and per SLA level after discovery. Ad spend is always paid directly to the platforms.",
    fa: "قیمت کار سازمانی بعد از مرحله شناخت، برای هر فاز و هر سطح SLA اعلام می‌شود. بودجه تبلیغات همیشه مستقیم به پلتفرم‌ها پرداخت می‌شود.",
    ar: "تُسعَّر أعمال المؤسسات لكل مرحلة ولكل مستوى خدمة بعد الاكتشاف. ويُدفع الإنفاق الإعلاني دائماً مباشرة للمنصات.",
  },
  tools: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "Uptime monitoring", "Google Search Console", "Google Analytics 4", "Google Ads", "Meta Ads"],
  portfolioCategories: ["website"],
  portfolioSlugs: ["nvco", "steelchi", "techauto"],
  reviewNames: ["Mahtab Kheiri", "Dr Ramin Ajami", "Sepehr Rajabi"],
  faqs: [
    {
      q: { en: "Do you sign SLAs and NDAs?", fa: "SLA و تعهد عدم افشا امضا می‌کنید؟", ar: "هل توقعون اتفاقيات خدمة وعدم إفصاح؟" },
      a: {
        en: "Yes. We sign an NDA before discovery if needed, and every support contract includes written response and fix times.",
        fa: "بله. در صورت نیاز قبل از مرحله شناخت تعهد عدم افشا امضا می‌کنیم و هر قرارداد پشتیبانی زمان پاسخ و رفع مشکل مکتوب دارد.",
        ar: "نعم. نوقّع اتفاقية عدم إفصاح قبل الاكتشاف عند الحاجة، ويتضمن كل عقد دعم أوقات استجابة وإصلاح مكتوبة.",
      },
    },
    {
      q: { en: "Can you work with our IT team and hosting?", fa: "با تیم فناوری و سرور خود ما کار می‌کنید؟", ar: "هل تعملون مع فريق تقنية المعلومات والاستضافة لدينا؟" },
      a: {
        en: "Yes. We can deploy to your servers or cloud, follow your security policies and hand over runbooks to your IT team.",
        fa: "بله. می‌توانیم روی سرور یا ابر خود شما مستقر کنیم، از سیاست‌های امنیتی شما پیروی کنیم و دستورالعمل‌های عملیاتی را به تیم فناوری شما تحویل دهیم.",
        ar: "نعم. يمكننا النشر على خوادمك أو سحابتك واتباع سياساتك الأمنية وتسليم أدلة التشغيل لفريقك.",
      },
    },
    {
      q: { en: "How do you report progress?", fa: "گزارش پیشرفت را چطور می‌دهید؟", ar: "كيف تقدمون تقارير التقدم؟" },
      a: {
        en: "A shared roadmap, a review at each milestone and a monthly report on uptime, speed, search visibility and leads.",
        fa: "نقشه راه مشترک، بازبینی در هر مرحله و گزارش ماهانه آپتایم، سرعت، دیده شدن در جستجو و جذب مشتری.",
        ar: "خارطة طريق مشتركة ومراجعة عند كل مرحلة وتقرير شهري عن التشغيل والسرعة والظهور في البحث والعملاء المحتملين.",
      },
    },
    {
      q: { en: "Do you issue official invoices?", fa: "فاکتور رسمی صادر می‌کنید؟", ar: "هل تصدرون فواتير رسمية؟" },
      a: {
        en: "Yes. Contracts and invoices are issued in the format your finance team needs. Ask us about the details in the first call.",
        fa: "بله. قرارداد و فاکتور در قالبی که واحد مالی شما لازم دارد صادر می‌شود. جزئیات را در جلسه اول بپرسید.",
        ar: "نعم. تصدر العقود والفواتير بالصيغة التي يحتاجها قسمك المالي، واسألنا عن التفاصيل في المكالمة الأولى.",
      },
    },
  ],
  cta: {
    title: { en: "Looking for one accountable digital team?", fa: "دنبال یک تیم دیجیتال پاسخ‌گو هستید؟", ar: "تبحث عن فريق رقمي واحد مسؤول؟" },
    body: { en: "Book a call with our team. We'll review your current set-up and propose a phased plan with an SLA.", fa: "یک جلسه با تیم ما رزرو کنید. وضعیت فعلی را بررسی می‌کنیم و برنامه فازبندی‌شده با SLA پیشنهاد می‌دهیم.", ar: "احجز مكالمة مع فريقنا، وسنراجع وضعك الحالي ونقترح خطة مرحلية مع اتفاقية خدمة." },
  },
}
