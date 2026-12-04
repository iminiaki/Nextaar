import type { LandingContent } from "../types"
import { seoAeoGeo } from "../seo-aeo-geo"

const seoAudit = seoAeoGeo.plans.find((p) => p.id === "audit")!

export const websiteAudit: LandingContent = {
  kind: "solution",
  parent: "seo-aeo-geo",
  slug: "website-audit",
  schemaType: "Website audit",
  navTitle: { en: "Website audit", fa: "آنالیز و ممیزی سایت", ar: "تدقيق الموقع" },
  keywords: { en: ["website audit", "SEO audit", "website UX audit", "Core Web Vitals audit", "AI search audit"], fa: ["آنالیز سایت", "ممیزی سایت", "بررسی سئو سایت", "تست سرعت سایت", "آدیت سئو"], ar: ["تدقيق الموقع", "تحليل الموقع", "تدقيق SEO", "فحص سرعة الموقع", "تحليل تجربة المستخدم"] },
  includedTitle: { en: "What the website audit checks", fa: "در آنالیز سایت و ممیزی چه چیزی بررسی می‌شود", ar: "ما يفحصه تدقيق الموقع" },
  guides: { fa: [{"title": "سئو هوش مصنوعی چیست؟ GEO و AEO", "href": "/fa/blog/سيو-هوش-مصنوعی-چیست"}] },
  seoTitle: {
    en: "Website Audit: UX, Speed, SEO and AI Search",
    fa: "آنالیز سایت و ممیزی سئو، سرعت و تجربه کاربری",
    ar: "تدقيق الموقع وتحليل SEO والسرعة",
  },
  metaDescription: {
    en: "A fixed-price website audit covering UX, Core Web Vitals, technical SEO and AI-search readiness, with a prioritised fix list in 7 working days. From {usd:700}.",
    fa: "آنالیز سایت با قیمت ثابت: تجربه کاربری، سرعت، سئوی فنی و جستجوی هوش مصنوعی، با فهرست اصلاحات اولویت‌دار در ۷ روز کاری. از {usd:700}.",
    ar: "تدقيق الموقع بسعر ثابت: تجربة المستخدم وCore Web Vitals وSEO التقني والجاهزية لبحث الذكاء الاصطناعي، مع قائمة إصلاحات خلال 7 أيام عمل. من {usd:700}.",
  },
  h1: {
    en: "Website Audit: Find What Is Costing You Leads",
    fa: "آنالیز سایت: پیدا کنید چه چیزی مشتری‌هایتان را می‌گیرد",
    ar: "تدقيق الموقع: اكتشف ما يُفقدك العملاء",
  },
  eyebrow: { en: "Fixed-price audit", fa: "ممیزی با قیمت ثابت", ar: "تدقيق بسعر ثابت" },
  intro: {
    en: "A website audit tells you what is actually wrong before you spend on a redesign or more ads. In seven working days you get a written report and a call that ranks every issue by its effect on leads and sales.",
    fa: "آنالیز سایت قبل از هزینه برای بازطراحی یا تبلیغات بیشتر نشان می‌دهد مشکل واقعی کجاست. در هفت روز کاری گزارش مکتوب و یک جلسه می‌گیرید که هر مشکل را بر اساس اثرش روی جذب مشتری و فروش اولویت‌بندی می‌کند.",
    ar: "يكشف تدقيق الموقع أين المشكلة فعلاً قبل أن تنفق على إعادة التصميم أو مزيد من الإعلانات. خلال سبعة أيام عمل تحصل على تقرير مكتوب ومكالمة ترتّب كل مشكلة حسب أثرها على العملاء والمبيعات.",
  },
  startingUsd: 700,
  overviewTitle: {
    en: "Most sites don't need a rebuild. They need the right ten fixes.",
    fa: "بیشتر سایت‌ها بازسازی لازم ندارند؛ ده اصلاح درست لازم دارند.",
    ar: "معظم المواقع لا تحتاج إعادة بناء، بل عشرة إصلاحات صحيحة.",
  },
  overview: {
    en: [
      "Low traffic, high bounce rates and quiet contact forms usually come from a handful of causes: slow pages, unclear offers, broken tracking, indexing problems or content AI assistants can't quote. Guessing which one wastes budget.",
      "Our audit checks all of them with real data from Search Console, Analytics and lab tests, then turns the findings into a prioritised list your team or ours can act on. If the fix is a rebuild, the report says so and why.",
    ],
    fa: [
      "ترافیک کم، نرخ خروج بالا و فرم تماسی که پر نمی‌شود معمولا چند علت مشخص دارد: صفحات کند، پیشنهاد مبهم، ردیابی خراب، مشکل ایندکس یا محتوایی که دستیارهای هوش مصنوعی نمی‌توانند به آن استناد کنند. حدس زدن علت، بودجه را هدر می‌دهد.",
      "ممیزی ما همه این‌ها را با داده واقعی سرچ کنسول، آنالیتیکس و تست‌های آزمایشگاهی بررسی می‌کند و نتیجه را به فهرستی اولویت‌دار تبدیل می‌کند که تیم شما یا ما می‌تواند اجرا کند. اگر راه‌حل بازسازی باشد، گزارش آن را با دلیل می‌گوید.",
    ],
    ar: [
      "قلة الزيارات وارتفاع الارتداد ونماذج التواصل الصامتة تعود غالباً لأسباب قليلة: صفحات بطيئة، وعرض غير واضح، وتتبع معطّل، ومشاكل فهرسة، أو محتوى لا يستطيع مساعدو الذكاء الاصطناعي الاستشهاد به. التخمين يهدر الميزانية.",
      "يفحص تدقيقنا كل ذلك ببيانات حقيقية من Search Console وAnalytics واختبارات مخبرية، ثم يحوّل النتائج إلى قائمة مرتبة ينفذها فريقك أو فريقنا. وإذا كان الحل إعادة البناء، يقول التقرير ذلك مع السبب.",
    ],
  },
  included: [
    {
      title: { en: "UX and conversion review", fa: "بررسی تجربه کاربری و تبدیل", ar: "مراجعة تجربة المستخدم والتحويل" },
      body: {
        en: "Key pages and forms reviewed against how buyers actually decide, with recorded examples.",
        fa: "صفحات و فرم‌های کلیدی بر اساس اینکه خریدار واقعا چطور تصمیم می‌گیرد، با نمونه‌های ضبط‌شده.",
        ar: "مراجعة الصفحات والنماذج الأساسية وفق طريقة قرار المشتري الفعلية مع أمثلة مسجلة.",
      },
    },
    {
      title: { en: "Speed and Core Web Vitals", fa: "سرعت و Core Web Vitals", ar: "السرعة وCore Web Vitals" },
      body: {
        en: "Field and lab data for mobile and desktop, with the causes of each slow metric.",
        fa: "داده واقعی و آزمایشگاهی موبایل و دسکتاپ، همراه علت هر شاخص کند.",
        ar: "بيانات ميدانية ومخبرية للجوال والحاسوب مع أسباب كل مؤشر بطيء.",
      },
    },
    {
      title: { en: "Technical SEO", fa: "سئوی فنی", ar: "SEO التقني" },
      body: {
        en: "Indexing, redirects, canonicals, sitemaps, hreflang and structured data.",
        fa: "ایندکس، ریدایرکت‌ها، canonical، نقشه سایت، hreflang و داده‌های ساختاریافته.",
        ar: "الفهرسة وإعادة التوجيه وcanonical وخرائط الموقع وhreflang والبيانات المنظمة.",
      },
    },
    {
      title: { en: "AI search readiness", fa: "آمادگی برای جستجوی هوش مصنوعی", ar: "الجاهزية لبحث الذكاء الاصطناعي" },
      body: {
        en: "How ChatGPT, Gemini and Perplexity describe your brand today, and what to change so they cite you.",
        fa: "ChatGPT، Gemini و Perplexity امروز برند شما را چطور معرفی می‌کنند و چه تغییری لازم است تا به شما استناد کنند.",
        ar: "كيف يصف ChatGPT وGemini وPerplexity علامتك اليوم، وما الذي يجب تغييره ليستشهدوا بك.",
      },
    },
    {
      title: { en: "Tracking check", fa: "بررسی ردیابی", ar: "فحص التتبع" },
      body: {
        en: "GA4 events, conversions and consent set-up, so you can trust your numbers.",
        fa: "رویدادهای GA4، تبدیل‌ها و تنظیم رضایت کوکی، تا بتوانید به عددها اعتماد کنید.",
        ar: "أحداث GA4 والتحويلات وإعداد الموافقة لتثق بأرقامك.",
      },
    },
    {
      title: { en: "Prioritised fix list", fa: "فهرست اصلاحات اولویت‌دار", ar: "قائمة إصلاحات مرتبة" },
      body: {
        en: "Every issue with its impact, effort and owner, plus a one-hour walkthrough call.",
        fa: "هر مشکل همراه اثر، زحمت و مسئول آن، به‌علاوه یک جلسه یک‌ساعته مرور گزارش.",
        ar: "كل مشكلة مع أثرها وجهدها والمسؤول عنها، ومكالمة لمدة ساعة لشرح التقرير.",
      },
    },
  ],
  process: [
    {
      title: { en: "Access and goals", fa: "دسترسی و اهداف", ar: "الوصول والأهداف" },
      body: {
        en: "Read-only access to Search Console and Analytics, and a short call about your goals.",
        fa: "دسترسی فقط‌خواندنی به سرچ کنسول و آنالیتیکس و یک جلسه کوتاه درباره اهداف.",
        ar: "وصول للقراءة فقط إلى Search Console وAnalytics ومكالمة قصيرة عن أهدافك.",
      },
      duration: { en: "Day 1", fa: "روز ۱", ar: "اليوم 1" },
    },
    {
      title: { en: "Review", fa: "بررسی", ar: "المراجعة" },
      body: {
        en: "UX, speed, SEO, AI and tracking checks on your key pages.",
        fa: "بررسی تجربه کاربری، سرعت، سئو، هوش مصنوعی و ردیابی روی صفحات کلیدی.",
        ar: "فحوصات تجربة المستخدم والسرعة وSEO والذكاء الاصطناعي والتتبع على صفحاتك الأساسية.",
      },
      duration: { en: "Days 2–5", fa: "روز ۲ تا ۵", ar: "الأيام 2–5" },
    },
    {
      title: { en: "Report", fa: "گزارش", ar: "التقرير" },
      body: {
        en: "A written report and a prioritised fix list.",
        fa: "گزارش مکتوب و فهرست اصلاحات اولویت‌دار.",
        ar: "تقرير مكتوب وقائمة إصلاحات مرتبة.",
      },
      duration: { en: "Day 6", fa: "روز ۶", ar: "اليوم 6" },
    },
    {
      title: { en: "Walkthrough", fa: "مرور گزارش", ar: "شرح التقرير" },
      body: {
        en: "A one-hour call with your team to agree the next steps.",
        fa: "جلسه یک‌ساعته با تیم شما برای توافق روی قدم‌های بعدی.",
        ar: "مكالمة لمدة ساعة مع فريقك للاتفاق على الخطوات التالية.",
      },
      duration: { en: "Day 7", fa: "روز ۷", ar: "اليوم 7" },
    },
  ],
  plans: [
    seoAudit,
    {
      id: "full-audit",
      name: { en: "Full Website Audit", fa: "ممیزی کامل سایت", ar: "تدقيق الموقع الكامل" },
      description: {
        en: "SEO and AI review plus UX, conversion, speed and tracking.",
        fa: "بررسی سئو و هوش مصنوعی به‌علاوه تجربه کاربری، تبدیل، سرعت و ردیابی.",
        ar: "مراجعة SEO والذكاء الاصطناعي إضافة إلى تجربة المستخدم والتحويل والسرعة والتتبع.",
      },
      billing: "one-time",
      usd: 1000,
      featured: true,
      features: {
        en: ["Everything in the SEO & AI Audit", "UX and conversion review of key pages", "Core Web Vitals diagnosis", "GA4 and conversion tracking check", "Report in 7 working days + 1-hour call"],
        fa: ["همه موارد آدیت سئو و هوش مصنوعی", "بررسی تجربه کاربری و تبدیل صفحات کلیدی", "عیب‌یابی Core Web Vitals", "بررسی GA4 و ردیابی تبدیل", "گزارش در ۷ روز کاری و جلسه یک‌ساعته"],
        ar: ["كل ما في تدقيق SEO والذكاء الاصطناعي", "مراجعة تجربة المستخدم والتحويل للصفحات الأساسية", "تشخيص Core Web Vitals", "فحص GA4 وتتبع التحويلات", "تقرير خلال 7 أيام عمل ومكالمة لساعة"],
      },
    },
  ],
  plansNote: {
    en: "If you hire us to implement the fixes within 60 days, the audit fee is credited against that project.",
    fa: "اگر ظرف ۶۰ روز اجرای اصلاحات را به ما بسپارید، هزینه ممیزی از مبلغ آن پروژه کم می‌شود.",
    ar: "إذا كلفتنا بتنفيذ الإصلاحات خلال 60 يوماً، تُخصم رسوم التدقيق من قيمة ذلك المشروع.",
  },
  tools: ["Google Search Console", "Google Analytics 4", "PageSpeed Insights", "Lighthouse", "Screaming Frog", "Schema.org validator"],
  portfolioCategories: ["website", "ecommerce"],
  reviewNames: ["Sepehr Rajabi", "Dr Ramin Ajami", "Saman Nooraei"],
  faqs: [
    {
      q: { en: "What do I get at the end of the audit?", fa: "در پایان ممیزی چه چیزی تحویل می‌گیرم؟", ar: "ماذا أستلم في نهاية التدقيق؟" },
      a: {
        en: "A written report, a spreadsheet of issues ranked by impact and effort, and a one-hour call with your team. You can implement the fixes yourself or with us.",
        fa: "گزارش مکتوب، فهرست مشکلات رتبه‌بندی‌شده بر اساس اثر و زحمت، و یک جلسه یک‌ساعته با تیم شما. اصلاحات را می‌توانید خودتان یا با ما اجرا کنید.",
        ar: "تقرير مكتوب وجدول بالمشاكل مرتبة حسب الأثر والجهد ومكالمة لساعة مع فريقك. يمكنك تنفيذ الإصلاحات بنفسك أو معنا.",
      },
    },
    {
      q: { en: "Do you need access to our accounts?", fa: "به حساب‌های ما دسترسی لازم دارید؟", ar: "هل تحتاجون الوصول إلى حساباتنا؟" },
      a: {
        en: "Read-only access to Google Search Console and Analytics gives the most accurate results. We never change anything during the audit.",
        fa: "دسترسی فقط‌خواندنی به سرچ کنسول و آنالیتیکس دقیق‌ترین نتیجه را می‌دهد. در طول ممیزی هیچ چیزی را تغییر نمی‌دهیم.",
        ar: "الوصول للقراءة فقط إلى Search Console وAnalytics يعطي أدق النتائج، ولا نغيّر أي شيء أثناء التدقيق.",
      },
    },
    {
      q: { en: "Is the audit fee refundable against a project?", fa: "هزینه ممیزی از پروژه بعدی کم می‌شود؟", ar: "هل تُخصم رسوم التدقيق من المشروع؟" },
      a: {
        en: "Yes. If you hire us to implement the fixes within 60 days, the audit fee is credited against that project.",
        fa: "بله. اگر ظرف ۶۰ روز اجرای اصلاحات را به ما بسپارید، هزینه ممیزی از مبلغ آن پروژه کم می‌شود.",
        ar: "نعم. إذا كلفتنا بتنفيذ الإصلاحات خلال 60 يوماً، تُخصم رسوم التدقيق من ذلك المشروع.",
      },
    },
    {
      q: { en: "Can you audit a site in Arabic or Persian?", fa: "سایت عربی یا فارسی را هم ممیزی می‌کنید؟", ar: "هل تدققون مواقع بالعربية أو الفارسية؟" },
      a: {
        en: "Yes. We review every language version, including right-to-left layout issues and hreflang.",
        fa: "بله. همه نسخه‌های زبانی، از جمله مشکلات چیدمان راست‌به‌چپ و hreflang، بررسی می‌شوند.",
        ar: "نعم. نراجع كل نسخة لغوية بما في ذلك مشاكل التخطيط من اليمين إلى اليسار وhreflang.",
      },
    },
  ],
  cta: {
    title: { en: "Not sure why your site isn't bringing leads?", fa: "نمی‌دانید چرا سایتتان مشتری نمی‌آورد؟", ar: "لا تعرف لماذا لا يجلب موقعك عملاء؟" },
    body: {
      en: "Send your address. We'll confirm the scope and start within a week.",
      fa: "آدرس سایت را بفرستید. محدوده را تایید می‌کنیم و ظرف یک هفته شروع می‌کنیم.",
      ar: "أرسل عنوان موقعك، وسنؤكد النطاق ونبدأ خلال أسبوع.",
    },
  },
}
