import type { LandingContent } from "../types"
import { webDevelopment } from "../web-development"

const plan = (id: string) => webDevelopment.plans.find((p) => p.id === id)!

export const multilingualWebsite: LandingContent = {
  kind: "solution",
  parent: "web-development",
  slug: "multilingual-website",
  schemaType: "Multilingual website development",
  navTitle: { en: "Multilingual websites", fa: "طراحی سایت چندزبانه", ar: "المواقع متعددة اللغات" },
  keywords: { en: ["multilingual website design", "bilingual website design", "Arabic website design", "RTL website development", "multilingual SEO"], fa: ["طراحی سایت چندزبانه", "طراحی سایت دو زبانه", "طراحی سایت فارسی و انگلیسی", "طراحی سایت عربی", "سئو سایت چندزبانه"], ar: ["تصميم موقع متعدد اللغات", "تصميم موقع ثنائي اللغة", "تصميم موقع عربي إنجليزي", "تصميم مواقع RTL", "SEO متعدد اللغات"] },
  includedTitle: { en: "What our multilingual website design includes", fa: "آنچه در طراحی سایت چندزبانه تحویل می‌گیرید", ar: "ما يتضمنه تصميم موقع متعدد اللغات" },
  guides: { fa: [{"title": "راهنمای طراحی سایت دو زبانه و چندزبانه", "href": "/fa/blog/طراحی-سایت-دو-زبانه"}] },
  seoTitle: {
    en: "Multilingual Website Design: English & Arabic",
    fa: "طراحی سایت چندزبانه: فارسی، انگلیسی، عربی",
    ar: "تصميم موقع متعدد اللغات وثنائي اللغة",
  },
  metaDescription: {
    en: "Multilingual website design with proper right-to-left layouts, hreflang and SEO per language, for brands selling in Iran and the Gulf. From {usd:3500}.",
    fa: "طراحی سایت چندزبانه و دو زبانه با چیدمان راست‌به‌چپ اصولی، hreflang و سئوی هر زبان، برای برندهایی که در ایران و خلیج فارس می‌فروشند. از {usd:3500}.",
    ar: "تصميم موقع متعدد اللغات أو ثنائي اللغة بتخطيط صحيح من اليمين إلى اليسار وhreflang وSEO لكل لغة، للعلامات التي تبيع في إيران والخليج. من {usd:3500}.",
  },
  h1: {
    en: "Multilingual Website Design With Right-to-Left Done Properly",
    fa: "طراحی سایت چندزبانه با راست‌به‌چپ اصولی",
    ar: "تصميم موقع متعدد اللغات مع اتجاه من اليمين إلى اليسار مُتقن",
  },
  eyebrow: { en: "English, Arabic and Persian", fa: "فارسی، انگلیسی و عربی", ar: "العربية والإنجليزية والفارسية" },
  intro: {
    en: "Our multilingual website design treats every language as a first-class version: its own URL, its own search rankings and a layout designed for its reading direction. This is the work we do every day, on our own site too.",
    fa: "در طراحی سایت چندزبانه، هر زبان یک نسخه کامل است: آدرس خودش، رتبه جستجوی خودش و چیدمانی که برای جهت خواندن همان زبان طراحی شده. این کار هر روز ماست، روی سایت خود لستار هم.",
    ar: "في تصميم موقع متعدد اللغات تكون كل لغة نسخة كاملة: عنوانها الخاص وترتيبها الخاص في البحث وتخطيط مصمم لاتجاه قراءتها. هذا عملنا اليومي، وعلى موقعنا أيضاً.",
  },
  startingUsd: 3500,
  overviewTitle: {
    en: "A translated site is not a multilingual site.",
    fa: "سایت ترجمه‌شده با سایت چندزبانه فرق دارد.",
    ar: "الموقع المترجم ليس موقعاً متعدد اللغات.",
  },
  overview: {
    en: [
      "Most second-language versions are a plugin on top of the first: mirrored layouts with broken icons, mixed fonts, English URLs and pages Google never indexes. Visitors notice in seconds, and so do search engines.",
      "We design both directions from the first wireframe, pick fonts that pair across scripts, and give each language its own URLs, metadata, hreflang and sitemap. Your team edits each language separately, so local offers and prices can differ by market.",
    ],
    fa: [
      "بیشتر نسخه‌های زبان دوم، افزونه‌ای روی زبان اول هستند: چیدمان برعکس‌شده با آیکون‌های به‌هم‌ریخته، فونت‌های ناهماهنگ، آدرس‌های انگلیسی و صفحاتی که گوگل هیچ‌وقت ایندکس نمی‌کند. بازدیدکننده در چند ثانیه متوجه می‌شود و موتور جستجو هم.",
      "ما هر دو جهت را از اولین وایرفریم طراحی می‌کنیم، فونت‌هایی انتخاب می‌کنیم که بین خط‌ها هماهنگ باشند و به هر زبان آدرس، متادیتا، hreflang و نقشه سایت جدا می‌دهیم. تیم شما هر زبان را جدا ویرایش می‌کند تا پیشنهادها و قیمت‌های هر بازار متفاوت باشد.",
    ],
    ar: [
      "معظم نسخ اللغة الثانية مجرد إضافة فوق الأولى: تخطيط معكوس بأيقونات مكسورة وخطوط غير متناسقة وعناوين إنجليزية وصفحات لا يفهرسها Google أبداً. يلاحظ الزائر ذلك في ثوانٍ، وكذلك محركات البحث.",
      "نصمم الاتجاهين من أول مخطط، ونختار خطوطاً متناسقة بين الأبجديات، ونمنح كل لغة عناوينها وبياناتها الوصفية وhreflang وخريطة موقعها. يحرر فريقك كل لغة على حدة لتختلف العروض والأسعار حسب السوق.",
    ],
  },
  included: [
    {
      title: { en: "Bidirectional design", fa: "طراحی دوجهته", ar: "تصميم ثنائي الاتجاه" },
      body: {
        en: "Every page designed in LTR and RTL, with icons, charts and numbers checked in both.",
        fa: "همه صفحات در دو جهت چپ‌به‌راست و راست‌به‌چپ طراحی می‌شوند و آیکون، نمودار و عدد در هر دو بررسی می‌شود.",
        ar: "كل صفحة مصممة بالاتجاهين مع مراجعة الأيقونات والرسوم والأرقام في كليهما.",
      },
    },
    {
      title: { en: "Localized URLs and hreflang", fa: "آدرس مستقل و hreflang", ar: "عناوين محلية وhreflang" },
      body: {
        en: "/fa and /ar paths, native-script slugs, hreflang tags and a sitemap per language.",
        fa: "مسیرهای /fa و /ar، اسلاگ به خط همان زبان، تگ hreflang و نقشه سایت برای هر زبان.",
        ar: "مسارات /fa و/ar وروابط بأبجدية اللغة ووسوم hreflang وخريطة موقع لكل لغة.",
      },
    },
    {
      title: { en: "Typography across scripts", fa: "تایپوگرافی بین خط‌ها", ar: "طباعة متناسقة بين الأبجديات" },
      body: {
        en: "Latin and Arabic-script fonts paired for weight and size, loaded fast.",
        fa: "فونت لاتین و فارسی و عربی هماهنگ در وزن و اندازه، با بارگذاری سریع.",
        ar: "خطوط لاتينية وعربية متناسقة في الوزن والحجم وسريعة التحميل.",
      },
    },
    {
      title: { en: "SEO per language", fa: "سئوی هر زبان", ar: "SEO لكل لغة" },
      body: {
        en: "Keyword research, titles and schema written for each market, not machine translated.",
        fa: "تحقیق کلمه کلیدی، عنوان و اسکیما برای هر بازار نوشته می‌شود، نه ترجمه ماشینی.",
        ar: "بحث كلمات وعناوين وبيانات منظمة مكتوبة لكل سوق، لا ترجمة آلية.",
      },
    },
    {
      title: { en: "Content per market", fa: "محتوای هر بازار", ar: "محتوى لكل سوق" },
      body: {
        en: "Each language can have its own pages, offers, currency and contact channels.",
        fa: "هر زبان می‌تواند صفحات، پیشنهادها، واحد پول و راه‌های تماس خودش را داشته باشد.",
        ar: "يمكن لكل لغة أن تكون لها صفحاتها وعروضها وعملتها وقنوات تواصلها.",
      },
    },
    {
      title: { en: "Translation workflow", fa: "روند ترجمه", ar: "سير الترجمة" },
      body: {
        en: "Native copywriting for Persian, English and Arabic, and a CMS that shows which pages need translating.",
        fa: "نگارش بومی فارسی، انگلیسی و عربی و پنلی که نشان می‌دهد کدام صفحات ترجمه لازم دارند.",
        ar: "كتابة أصلية بالعربية والإنجليزية والفارسية، ونظام إدارة يوضح الصفحات التي تحتاج ترجمة.",
      },
    },
  ],
  process: webDevelopment.process,
  plans: [plan("growth"), plan("custom"), plan("care")],
  plansNote: webDevelopment.plansNote,
  tools: ["Next.js", "React", "TypeScript", "Payload CMS", "Tailwind CSS", "Google Search Console"],
  portfolioCategories: ["website", "ecommerce"],
  portfolioSlugs: ["partix", "nvco", "steelchi"],
  reviewNames: ["Mahtab Kheiri", "Sepehr Rajabi", "Saman Nooraei"],
  faqs: [
    {
      q: { en: "How much does a bilingual website cost?", fa: "هزینه طراحی سایت دوزبانه چقدر است؟", ar: "كم تكلفة الموقع ثنائي اللغة؟" },
      a: {
        en: "The Growth website at {usd:3500} includes two languages, one of them right-to-left. Each extra language adds 30% to the build price.",
        fa: "سایت رشد با {usd:3500} دو زبان دارد که یکی از آن‌ها راست‌به‌چپ است. هر زبان اضافه ۳۰٪ به قیمت ساخت اضافه می‌کند.",
        ar: "يتضمن موقع النمو بـ {usd:3500} لغتين، إحداهما من اليمين إلى اليسار. كل لغة إضافية تضيف 30% إلى سعر البناء.",
      },
    },
    {
      q: { en: "Subfolders, subdomains or separate domains?", fa: "زیرپوشه، زیردامنه یا دامنه جدا؟", ar: "مجلدات فرعية أم نطاقات فرعية أم نطاقات منفصلة؟" },
      a: {
        en: "For most brands, subfolders (/fa, /ar) on one domain are best: every language shares the domain's authority. Separate domains make sense only when markets have different brands or legal entities.",
        fa: "برای بیشتر برندها زیرپوشه (/fa و /ar) روی یک دامنه بهترین است چون همه زبان‌ها از اعتبار همان دامنه استفاده می‌کنند. دامنه جدا فقط وقتی منطقی است که هر بازار برند یا شخصیت حقوقی جدا داشته باشد.",
        ar: "لمعظم العلامات، المجلدات الفرعية (/fa و/ar) على نطاق واحد هي الأفضل لأن كل اللغات تستفيد من قوة النطاق. النطاقات المنفصلة منطقية فقط عند اختلاف العلامة أو الكيان القانوني لكل سوق.",
      },
    },
    {
      q: { en: "Do you translate the content?", fa: "ترجمه محتوا را هم انجام می‌دهید؟", ar: "هل تترجمون المحتوى؟" },
      a: {
        en: "Yes. Native writers adapt the copy for each market instead of translating word for word, and you approve every page.",
        fa: "بله. نویسنده‌های بومی متن را برای هر بازار بازنویسی می‌کنند، نه ترجمه کلمه به کلمه، و هر صفحه به تایید شما می‌رسد.",
        ar: "نعم. يكيّف كتّاب أصليون النص لكل سوق بدلاً من الترجمة الحرفية، وتوافق على كل صفحة.",
      },
    },
    {
      q: { en: "Can you add Arabic to our existing site?", fa: "می‌توانید به سایت فعلی ما عربی اضافه کنید؟", ar: "هل يمكنكم إضافة العربية إلى موقعنا الحالي؟" },
      a: {
        en: "Often yes, if the current site's code can support a second direction. We check it in a short audit; if it can't, a rebuild usually costs less than patching.",
        fa: "اغلب بله، اگر کد سایت فعلی جهت دوم را پشتیبانی کند. این را در یک بررسی کوتاه می‌سنجیم؛ اگر نشود، ساخت دوباره معمولا ارزان‌تر از وصله کردن است.",
        ar: "غالباً نعم إذا كان كود الموقع الحالي يدعم اتجاهاً ثانياً. نتحقق في تدقيق قصير؛ وإن لم يمكن، فإعادة البناء غالباً أقل كلفة من الترقيع.",
      },
    },
    {
      q: { en: "Will each language rank separately in Google?", fa: "هر زبان جدا در گوگل رتبه می‌گیرد؟", ar: "هل تحصل كل لغة على ترتيب منفصل في Google؟" },
      a: {
        en: "Yes. With separate URLs and hreflang, Google shows the Persian page to Persian searchers and the Arabic page in Gulf results.",
        fa: "بله. با آدرس جدا و hreflang، گوگل صفحه فارسی را به جستجوگر فارسی و صفحه عربی را در نتایج کشورهای خلیج فارس نشان می‌دهد.",
        ar: "نعم. مع عناوين منفصلة وhreflang، يعرض Google الصفحة الفارسية للباحث بالفارسية والصفحة العربية في نتائج دول الخليج.",
      },
    },
  ],
  cta: {
    title: { en: "Selling in more than one language?", fa: "در بیش از یک زبان می‌فروشید؟", ar: "تبيع بأكثر من لغة؟" },
    body: {
      en: "Tell us your markets. We'll suggest the URL structure, the languages to start with and a fixed price.",
      fa: "بازارهایتان را بگویید. ساختار آدرس‌ها، زبان‌های شروع و قیمت قطعی را پیشنهاد می‌دهیم.",
      ar: "أخبرنا بأسواقك، وسنقترح بنية العناوين واللغات التي نبدأ بها وسعراً ثابتاً.",
    },
  },
}
