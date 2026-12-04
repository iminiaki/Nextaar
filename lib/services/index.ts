import type { Locale } from "@/lib/i18n"
import { adCampaigns } from "./ad-campaigns"
import { design } from "./design"
import { seoAeoGeo } from "./seo-aeo-geo"
import type { L, LList, ServiceContent, ServicePlan, ServiceSlug } from "./types"
import { fillPrices, formatPercent, formatPrice } from "./types"
import { webDevelopment } from "./web-development"

export * from "./types"

/** Order matters: it is the order of the hub, nav, footer and related-service links. */
export const serviceContents: ServiceContent[] = [webDevelopment, design, seoAeoGeo, adCampaigns]

export function getServiceContent(slug: string) {
  return serviceContents.find((s) => s.slug === slug)
}

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return serviceContents.some((s) => s.slug === slug)
}

/** UI strings shared by the services hub and service pages. */
export const serviceUi: Record<
  Locale,
  {
    getProposal: string
    seePlans: string
    from: string
    perMonth: string
    oneTime: string
    or: string
    monthlyOption: string
    customQuote: string
    typicallyFrom: string
    ofAdSpend: string
    minimum: string
    popular: string
    addon: string
    included: string
    process: string
    pricing: string
    pricingSubtitle: string
    selectedWork: string
    selectedWorkSubtitle: string
    viewPortfolio: string
    reviews: string
    reviewsSubtitle: string
    googleReview: string
    tools: string
    faq: string
    faqSubtitle: string
    related: string
    viewService: string
    seeWork: string
    planDetails: string
  }
> = {
  en: {
    getProposal: "Get a free proposal",
    seePlans: "See plans and pricing",
    from: "From",
    perMonth: "/month",
    oneTime: "One-time",
    or: "or",
    monthlyOption: "monthly",
    customQuote: "Custom quote",
    typicallyFrom: "Projects typically start from",
    ofAdSpend: "of ad spend",
    minimum: "minimum",
    popular: "Most popular",
    addon: "Add-on",
    included: "What's included",
    process: "How we work",
    pricing: "Plans and pricing",
    pricingSubtitle: "Clear starting prices and what each plan includes. Your final price is fixed in the proposal.",
    selectedWork: "Selected work",
    selectedWorkSubtitle: "Recent projects delivered by the Lastaar team.",
    viewPortfolio: "View full portfolio",
    reviews: "What clients say",
    reviewsSubtitle: "Verified reviews from our Google Business Profile.",
    googleReview: "Google review",
    tools: "Tools and technologies",
    faq: "Frequently asked questions",
    faqSubtitle: "Straight answers before you choose a plan.",
    related: "Related services",
    viewService: "View service",
    seeWork: "See work",
    planDetails: "Ask about this plan",
  },
  fa: {
    getProposal: "دریافت پروپوزال رایگان",
    seePlans: "مشاهده پلن‌ها و قیمت‌ها",
    from: "از",
    perMonth: "در ماه",
    oneTime: "پرداخت یک‌جا",
    or: "یا",
    monthlyOption: "ماهانه",
    customQuote: "قیمت اختصاصی",
    typicallyFrom: "پروژه‌ها معمولا از",
    ofAdSpend: "از بودجه تبلیغات",
    minimum: "حداقل",
    popular: "محبوب‌ترین",
    addon: "افزودنی",
    included: "آنچه شامل می‌شود",
    process: "روند همکاری",
    pricing: "پلن‌ها و قیمت‌ها",
    pricingSubtitle: "قیمت شروع شفاف و آنچه هر پلن شامل می‌شود. قیمت نهایی در پروپوزال مشخص می‌شود.",
    selectedWork: "نمونه‌کارهای مرتبط",
    selectedWorkSubtitle: "پروژه‌های اخیری که تیم لستار تحویل داده است.",
    viewPortfolio: "مشاهده همه نمونه‌کارها",
    reviews: "نظر مشتریان",
    reviewsSubtitle: "نظرات تاییدشده از پروفایل گوگل بیزینس ما.",
    googleReview: "نظر در گوگل",
    tools: "ابزارها و تکنولوژی‌ها",
    faq: "سوالات متداول",
    faqSubtitle: "پاسخ‌های روشن قبل از انتخاب پلن.",
    related: "خدمات مرتبط",
    viewService: "مشاهده خدمت",
    seeWork: "نمونه‌کارها",
    planDetails: "مشاوره درباره این پلن",
  },
  ar: {
    getProposal: "احصل على عرض مجاني",
    seePlans: "عرض الباقات والأسعار",
    from: "ابتداءً من",
    perMonth: "شهرياً",
    oneTime: "دفعة واحدة",
    or: "أو",
    monthlyOption: "شهرياً",
    customQuote: "تسعير مخصص",
    typicallyFrom: "تبدأ المشاريع عادة من",
    ofAdSpend: "من الإنفاق الإعلاني",
    minimum: "حد أدنى",
    popular: "الأكثر طلباً",
    addon: "إضافة",
    included: "ما الذي تتضمنه الخدمة",
    process: "كيف نعمل",
    pricing: "الباقات والأسعار",
    pricingSubtitle: "أسعار بداية واضحة وما تتضمنه كل باقة. يُحدَّد السعر النهائي في العرض.",
    selectedWork: "أعمال مختارة",
    selectedWorkSubtitle: "مشاريع حديثة سلّمها فريق لستار.",
    viewPortfolio: "عرض كل الأعمال",
    reviews: "آراء العملاء",
    reviewsSubtitle: "مراجعات موثقة من ملفنا التجاري على Google.",
    googleReview: "مراجعة على Google",
    tools: "الأدوات والتقنيات",
    faq: "الأسئلة الشائعة",
    faqSubtitle: "إجابات واضحة قبل اختيار الباقة.",
    related: "خدمات ذات صلة",
    viewService: "عرض الخدمة",
    seeWork: "شاهد الأعمال",
    planDetails: "استفسر عن هذه الباقة",
  },
}

/** Localized price parts for a plan card. `null` fields are not shown. */
export function getPlanPrice(plan: ServicePlan, locale: Locale) {
  const t = serviceUi[locale]
  switch (plan.billing) {
    case "one-time":
      return {
        label: t.oneTime,
        amount: formatPrice(plan.usd ?? 0, locale),
        suffix: null,
        alt: plan.monthlyUsd ? `${t.or} ${formatPrice(plan.monthlyUsd, locale)} ${t.perMonth}` : null,
      }
    case "monthly":
      return { label: null, amount: formatPrice(plan.usd ?? 0, locale), suffix: t.perMonth, alt: null }
    case "percent":
      return {
        label: null,
        amount: formatPercent(plan.percent ?? 0, locale),
        suffix: t.ofAdSpend,
        alt: plan.minUsd ? `${formatPrice(plan.minUsd, locale)} ${t.perMonth} ${t.minimum}` : null,
      }
    case "custom":
      return {
        label: null,
        amount: t.customQuote,
        suffix: null,
        alt: plan.fromUsd ? `${t.typicallyFrom} ${formatPrice(plan.fromUsd, locale)}` : null,
      }
  }
}

/** Starting price label such as "From $1,500". */
export function getStartingPrice(service: Pick<ServiceContent, "startingUsd">, locale: Locale) {
  return `${serviceUi[locale].from} ${formatPrice(service.startingUsd, locale)}`
}

export function localize(value: L, locale: Locale) {
  return fillPrices(value[locale], locale)
}

export function localizeList(value: LList, locale: Locale) {
  return value[locale].map((item) => fillPrices(item, locale))
}

/** Content for the /services hub page. */
export const servicesHub = {
  seoTitle: {
    en: "Digital Agency Services: Web, SEO, Design & Ads",
    fa: "خدمات طراحی سایت، سئو و تبلیغات",
    ar: "خدمات تصميم المواقع وSEO والإعلانات",
  } satisfies L,
  metaDescription: {
    en: "Web development, UI/UX and brand design, SEO/AEO/GEO and Google & Meta ads from one team, in English, Persian and Arabic. Transparent plans from {usd:600}.",
    fa: "طراحی سایت، طراحی رابط کاربری و هویت بصری، سئو و AEO/GEO و تبلیغات گوگل و متا توسط یک تیم، به فارسی، انگلیسی و عربی. پلن‌های شفاف از {usd:600}.",
    ar: "تطوير المواقع وتصميم الواجهات والهوية وSEO وAEO/GEO وإعلانات Google وMeta من فريق واحد، بالعربية والإنجليزية والفارسية. باقات واضحة من {usd:600}.",
  } satisfies L,
  eyebrow: { en: "Lastaar services", fa: "خدمات لستار", ar: "خدمات لستار" } satisfies L,
  h1: {
    en: "Web Development, Design, SEO and Ad Services",
    fa: "خدمات طراحی سایت، طراحی، سئو و تبلیغات دیجیتال",
    ar: "خدمات تطوير المواقع والتصميم وSEO والإعلانات",
  } satisfies L,
  intro: {
    en: "One team for the whole growth path: we build the site, design the brand, make it findable in Google and AI answers, and run the campaigns that bring traffic. Every service is available in English, Persian and Arabic.",
    fa: "یک تیم برای کل مسیر رشد: سایت را می‌سازیم، برند را طراحی می‌کنیم، آن را در گوگل و پاسخ‌های هوش مصنوعی قابل پیدا شدن می‌کنیم و کمپین‌هایی را اجرا می‌کنیم که ترافیک می‌آورند. همه خدمات به فارسی، انگلیسی و عربی ارائه می‌شوند.",
    ar: "فريق واحد لمسار النمو بالكامل: نبني الموقع، ونصمم الهوية، ونجعلها قابلة للإيجاد في Google وإجابات الذكاء الاصطناعي، وندير الحملات التي تجلب الزيارات. كل الخدمات متاحة بالعربية والإنجليزية والفارسية.",
  } satisfies L,
  servicesTitle: { en: "Our services", fa: "خدمات ما", ar: "خدماتنا" } satisfies L,
  whyTitle: { en: "Why teams choose Lastaar", fa: "چرا تیم‌ها لستار را انتخاب می‌کنند", ar: "لماذا تختار الفرق لستار" } satisfies L,
  why: [
    {
      title: { en: "Native in three languages", fa: "مسلط به سه زبان", ar: "إتقان ثلاث لغات" },
      body: {
        en: "English, Persian and Arabic sites on their own localized URLs, with right-to-left layouts designed from the start, not flipped at the end.",
        fa: "سایت‌های فارسی، انگلیسی و عربی روی آدرس‌های مستقل، با چیدمان راست‌به‌چپی که از ابتدا طراحی شده، نه اینکه در پایان برعکس شود.",
        ar: "مواقع عربية وإنجليزية وفارسية بعناوين مستقلة، مع تخطيط من اليمين إلى اليسار مصمم من البداية لا معكوس في النهاية.",
      },
    },
    {
      title: { en: "Built for AI search", fa: "ساخته‌شده برای جستجوی هوش مصنوعی", ar: "مصمم لبحث الذكاء الاصطناعي" },
      body: {
        en: "Every page we ship is structured for Google and for answer engines like ChatGPT, Gemini and Perplexity: clean schema, clear answers and fast pages.",
        fa: "هر صفحه‌ای که منتشر می‌کنیم برای گوگل و موتورهای پاسخ مثل ChatGPT، Gemini و Perplexity ساختار دارد: اسکیمای تمیز، پاسخ‌های شفاف و صفحات سریع.",
        ar: "كل صفحة نطلقها مهيأة لـ Google ولمحركات الإجابة مثل ChatGPT وGemini وPerplexity: بيانات منظمة وإجابات واضحة وصفحات سريعة.",
      },
    },
    {
      title: { en: "Prices you can see", fa: "قیمت‌های شفاف", ar: "أسعار واضحة" },
      body: {
        en: "Every service has published starting prices and clear inclusions, so you can plan your budget before the first call.",
        fa: "همه خدمات قیمت شروع و جزئیات مشخص دارند تا قبل از اولین تماس بتوانید بودجه‌تان را برنامه‌ریزی کنید.",
        ar: "لكل خدمة أسعار بداية منشورة وتفاصيل واضحة، لتخطط لميزانيتك قبل المكالمة الأولى.",
      },
    },
  ],
  processTitle: { en: "How a project runs", fa: "روند اجرای پروژه", ar: "كيف يسير المشروع" } satisfies L,
  process: [
    {
      title: { en: "Discovery", fa: "شناخت", ar: "الاكتشاف" },
      body: {
        en: "A free call about your goals, market and current site or accounts.",
        fa: "یک جلسه رایگان درباره اهداف، بازار و سایت یا اکانت‌های فعلی شما.",
        ar: "مكالمة مجانية عن أهدافك وسوقك وموقعك أو حساباتك الحالية.",
      },
    },
    {
      title: { en: "Proposal", fa: "پروپوزال", ar: "العرض" },
      body: {
        en: "A written scope, timeline and fixed price.",
        fa: "محدوده کار، زمان‌بندی و قیمت قطعی به‌صورت مکتوب.",
        ar: "نطاق عمل وجدول زمني وسعر ثابت مكتوب.",
      },
    },
    {
      title: { en: "Design and build", fa: "طراحی و ساخت", ar: "التصميم والبناء" },
      body: {
        en: "Work in short cycles, with a review at every milestone.",
        fa: "کار در چرخه‌های کوتاه و بازبینی در هر مرحله.",
        ar: "عمل على دورات قصيرة مع مراجعة عند كل مرحلة.",
      },
    },
    {
      title: { en: "Launch", fa: "انتشار", ar: "الإطلاق" },
      body: {
        en: "Testing, tracking and a careful go-live.",
        fa: "تست، راه‌اندازی ردیابی و انتشار با دقت.",
        ar: "اختبار وإعداد التتبع وإطلاق مدروس.",
      },
    },
    {
      title: { en: "Grow", fa: "رشد", ar: "النمو" },
      body: {
        en: "SEO, campaigns and improvements based on real data.",
        fa: "سئو، کمپین‌ها و بهبودها بر اساس داده واقعی.",
        ar: "SEO وحملات وتحسينات مبنية على بيانات حقيقية.",
      },
    },
  ],
  plansTitle: { en: "Starting prices at a glance", fa: "قیمت شروع خدمات در یک نگاه", ar: "أسعار البداية في لمحة" } satisfies L,
  plansSubtitle: {
    en: "Each service page lists every plan and what it includes.",
    fa: "همه پلن‌ها و جزئیات هرکدام در صفحه هر خدمت آمده است.",
    ar: "تعرض صفحة كل خدمة جميع الباقات وما تتضمنه.",
  } satisfies L,
  plansColumns: {
    en: ["Service", "Starting price", "Plans"],
    fa: ["خدمت", "قیمت شروع", "پلن‌ها"],
    ar: ["الخدمة", "سعر البداية", "الباقات"],
  } satisfies LList,
  faqs: [
    {
      q: { en: "Which service should I start with?", fa: "از کدام خدمت شروع کنم؟", ar: "بأي خدمة أبدأ؟" },
      a: {
        en: "If your site is slow or doesn't explain your offer clearly, start with web development. If you have a good site but little traffic, start with an SEO audit or a campaign setup. In a free call we'll suggest the order that fits your budget.",
        fa: "اگر سایتتان کند است یا پیشنهادتان را شفاف معرفی نمی‌کند، از طراحی سایت شروع کنید. اگر سایت خوبی دارید اما ترافیک کمی دارید، با آدیت سئو یا راه‌اندازی کمپین شروع کنید. در یک جلسه رایگان، ترتیبی را پیشنهاد می‌کنیم که با بودجه‌تان جور باشد.",
        ar: "إذا كان موقعك بطيئاً أو لا يشرح عرضك بوضوح، فابدأ بتطوير الموقع. وإذا كان لديك موقع جيد لكن زياراته قليلة، فابدأ بتدقيق SEO أو إعداد حملة. في مكالمة مجانية سنقترح الترتيب المناسب لميزانيتك.",
      },
    },
    {
      q: { en: "Can I combine several services?", fa: "می‌توانم چند خدمت را با هم بگیرم؟", ar: "هل يمكنني الجمع بين عدة خدمات؟" },
      a: {
        en: "Yes. Most clients combine a website with SEO or ads. Combined services are planned as one project, with one point of contact and one report.",
        fa: "بله. بیشتر مشتریان طراحی سایت را با سئو یا تبلیغات ترکیب می‌کنند. خدمات ترکیبی به‌عنوان یک پروژه با یک نقطه تماس و یک گزارش برنامه‌ریزی می‌شوند.",
        ar: "نعم. يجمع معظم العملاء بين الموقع وSEO أو الإعلانات. تُخطَّط الخدمات المجمّعة كمشروع واحد بنقطة تواصل واحدة وتقرير واحد.",
      },
    },
    {
      q: { en: "How do your prices work?", fa: "قیمت‌گذاری شما چطور است؟", ar: "كيف تعمل أسعاركم؟" },
      a: {
        en: "Each service lists starting prices. Projects such as websites and design are fixed-price after a scoping call. Ongoing services like SEO and ad management are billed monthly, and ad spend is always paid directly to the platforms.",
        fa: "هر خدمت قیمت شروع مشخص دارد. پروژه‌هایی مثل طراحی سایت و طراحی گرافیک بعد از جلسه بررسی قیمت قطعی دارند. خدمات مستمر مثل سئو و مدیریت تبلیغات ماهانه محاسبه می‌شوند و بودجه تبلیغات همیشه مستقیما به پلتفرم‌ها پرداخت می‌شود.",
        ar: "لكل خدمة أسعار بداية منشورة. المشاريع مثل المواقع والتصميم بسعر ثابت بعد مكالمة تحديد النطاق. والخدمات المستمرة مثل SEO وإدارة الإعلانات تُحتسب شهرياً، ويُدفع الإنفاق الإعلاني دائماً مباشرة للمنصات.",
      },
    },
    {
      q: { en: "Do you work with international clients?", fa: "با مشتریان خارج از ایران هم کار می‌کنید؟", ar: "هل تعملون مع عملاء في الخليج وخارجه؟" },
      a: {
        en: "Yes. We work remotely and quote in US dollars, UAE dirhams or Toman. Calls and documents can be in English, Persian or Arabic.",
        fa: "بله. به‌صورت ریموت کار می‌کنیم و قیمت را به دلار آمریکا، درهم امارات یا تومان اعلام می‌کنیم. جلسات و مستندات می‌توانند به فارسی، انگلیسی یا عربی باشند.",
        ar: "نعم. نعمل عن بُعد ونقدّم الأسعار بالدولار الأمريكي أو الدرهم الإماراتي أو التومان. ويمكن أن تكون المكالمات والمستندات بالعربية أو الإنجليزية أو الفارسية.",
      },
    },
    {
      q: { en: "What happens after I contact you?", fa: "بعد از تماس با شما چه اتفاقی می‌افتد؟", ar: "ماذا يحدث بعد التواصل معكم؟" },
      a: {
        en: "We schedule a free scoping call, review your current site or ad accounts, and send a written proposal with scope, timeline and a fixed price. There is no obligation until you approve it.",
        fa: "یک جلسه رایگان بررسی تنظیم می‌کنیم، سایت یا اکانت‌های تبلیغاتی فعلی‌تان را بررسی می‌کنیم و پروپوزال مکتوب با محدوده کار، زمان‌بندی و قیمت قطعی می‌فرستیم. تا زمان تایید شما هیچ تعهدی وجود ندارد.",
        ar: "نحدد مكالمة مجانية لتحديد النطاق، ونراجع موقعك أو حساباتك الإعلانية الحالية، ونرسل عرضاً مكتوباً بالنطاق والجدول الزمني وسعر ثابت. لا يوجد أي التزام حتى توافق عليه.",
      },
    },
    {
      q: { en: "Do you offer AEO and GEO?", fa: "خدمات AEO و GEO هم ارائه می‌دهید؟", ar: "هل تقدمون AEO وGEO؟" },
      a: {
        en: "Yes. AEO (answer engine optimization) and GEO (generative engine optimization) help your brand appear in featured snippets and AI-generated answers. Both are part of every SEO plan.",
        fa: "بله. AEO (بهینه‌سازی برای موتورهای پاسخ) و GEO (بهینه‌سازی برای موتورهای مولد) کمک می‌کنند برند شما در فیچر اسنیپت‌ها و پاسخ‌های تولیدشده با هوش مصنوعی دیده شود. هر دو بخشی از همه پلن‌های سئو هستند.",
        ar: "نعم. يساعد AEO (تحسين محركات الإجابة) وGEO (تحسين المحركات التوليدية) علامتك على الظهور في المقتطفات المميزة وإجابات الذكاء الاصطناعي. وكلاهما جزء من كل باقات SEO.",
      },
    },
  ],
  cta: {
    title: {
      en: "Not sure where to start?",
      fa: "نمی‌دانید از کجا شروع کنید؟",
      ar: "لست متأكداً من أين تبدأ؟",
    },
    body: {
      en: "Book a free call. You'll get a written proposal with scope, timeline and a fixed price.",
      fa: "یک جلسه رایگان رزرو کنید. پروپوزال مکتوب با محدوده کار، زمان‌بندی و قیمت قطعی دریافت می‌کنید.",
      ar: "احجز مكالمة مجانية، وستحصل على عرض مكتوب بالنطاق والجدول الزمني وسعر ثابت.",
    },
  } satisfies { title: L; body: L },
}

/** Serializable data for the header mega menu (built on the server, rendered by components/navbar.tsx). */
export type MegaMenuService = {
  slug: string
  title: string
  summary: string
  href: string
  startingPrice: string
  image: string | null
}

export function getMegaMenuServices(
  locale: Locale,
  titles: Record<string, string>,
  hrefFor: (path: string) => string
): MegaMenuService[] {
  return serviceContents.map((service) => {
    const href = hrefFor(`/services/${service.slug}`)
    return {
      slug: service.slug,
      title: titles[service.slug] ?? localize(service.h1, locale),
      summary: localize(service.eyebrow, locale),
      href,
      startingPrice: getStartingPrice(service, locale),
      image: service.heroImage ?? null,
    }
  })
}
