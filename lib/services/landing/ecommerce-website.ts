import type { LandingContent } from "../types"
import { webDevelopment } from "../web-development"

const plan = (id: string) => webDevelopment.plans.find((p) => p.id === id)!

export const ecommerceWebsite: LandingContent = {
  kind: "solution",
  parent: "web-development",
  slug: "ecommerce-website",
  schemaType: "E-commerce website development",
  navTitle: { en: "Online store design", fa: "طراحی سایت فروشگاهی", ar: "تصميم المتاجر الإلكترونية" },
  keywords: { en: ["e-commerce website design", "ecommerce website design", "online store development", "ecommerce website development", "custom online store", "WooCommerce vs custom store"], fa: ["طراحی سایت فروشگاهی", "قیمت طراحی سایت فروشگاهی", "طراحی فروشگاه اینترنتی", "طراحی سایت فروشگاهی اختصاصی", "اتصال سایت به درگاه پرداخت"], ar: ["تصميم متجر إلكتروني", "تصميم مواقع المتاجر الإلكترونية", "إنشاء متجر إلكتروني", "تطوير متجر إلكتروني", "متجر إلكتروني ثنائي اللغة"] },
  includedTitle: { en: "What our e-commerce website design includes", fa: "آنچه در طراحی سایت فروشگاهی تحویل می‌گیرید", ar: "ما يتضمنه تصميم متجر إلكتروني لدينا" },
  guides: { fa: [{"title": "راهنمای طراحی سایت فروشگاهی: هزینه و امکانات", "href": "/fa/blog/طراحی-سایت-فروشگاهی"}, {"title": "قیمت طراحی سایت ۱۴۰۵", "href": "/fa/blog/قیمت-طراحی-سایت-۱۴۰۵"}] },
  seoTitle: {
    en: "E-commerce Website Design and Development",
    fa: "طراحی سایت فروشگاهی و فروشگاه اینترنتی",
    ar: "تصميم متجر إلكتروني احترافي وتطويره",
  },
  metaDescription: {
    en: "E-commerce website design with fast search, a short checkout, payment gateways and product schema, in English, Persian and Arabic. Plans from {usd:3500}.",
    fa: "طراحی سایت فروشگاهی با جستجوی سریع، خرید کوتاه، درگاه پرداخت و اسکیمای محصول، به فارسی، انگلیسی و عربی. پلن‌ها از {usd:3500}. پروپوزال رایگان بگیرید.",
    ar: "تصميم متجر إلكتروني ببحث سريع ودفع قصير وبوابات دفع وبيانات منظمة للمنتجات، بالعربية والإنجليزية والفارسية. الباقات من {usd:3500}.",
  },
  h1: {
    en: "E-commerce Website Design Built to Sell, Not Just to Look Good",
    fa: "طراحی سایت فروشگاهی برای فروش، نه فقط ظاهر",
    ar: "تصميم متجر إلكتروني يبيع ولا يكتفي بالمظهر",
  },
  eyebrow: { en: "Online stores", fa: "فروشگاه اینترنتی", ar: "المتاجر الإلكترونية" },
  intro: {
    en: "Our e-commerce website design puts the buying path first: customers find a product in seconds and pay in a few taps, with fast pages, clean filters, a short checkout and the payment, shipping and SMS services your market uses.",
    fa: "در طراحی سایت فروشگاهی، فروشگاهی می‌سازیم که مشتری در چند ثانیه محصول را پیدا کند و با چند لمس پرداخت کند: صفحات سریع، فیلترهای تمیز، خرید کوتاه و اتصال به درگاه پرداخت، ارسال و پیامکی که بازار شما استفاده می‌کند.",
    ar: "في تصميم متجر إلكتروني نبدأ بمسار الشراء: يجد العميل المنتج في ثوانٍ ويدفع بلمسات قليلة، مع صفحات سريعة وفلاتر واضحة ودفع قصير وربط بخدمات الدفع والشحن والرسائل التي يستخدمها سوقك.",
  },
  startingUsd: 3500,
  overviewTitle: {
    en: "Every extra second and every extra step costs sales.",
    fa: "هر ثانیه و هر مرحله اضافه، فروش را کم می‌کند.",
    ar: "كل ثانية وكل خطوة إضافية تكلّفك مبيعات.",
  },
  overview: {
    en: [
      "Most stores lose buyers in three places: slow category pages, product pages that leave questions unanswered and a checkout with too many fields. Template stores add plugins until each of those gets slower.",
      "We design the buying path first, then build it on a fast stack with product schema, clean URLs and analytics on every step, so you can see where customers drop off and fix it. You manage products, stock and orders from one admin panel.",
    ],
    fa: [
      "بیشتر فروشگاه‌ها خریدار را در سه جا از دست می‌دهند: صفحه دسته‌بندی کند، صفحه محصولی که به سوال‌ها جواب نمی‌دهد و صفحه پرداختی با فیلدهای زیاد. فروشگاه‌های قالبی با هر افزونه تازه، هر سه را کندتر می‌کنند.",
      "ما اول مسیر خرید را طراحی می‌کنیم و بعد آن را روی استکی سریع، با اسکیمای محصول، آدرس‌های تمیز و آنالیتیکس در هر مرحله می‌سازیم تا ببینید مشتری کجا خارج می‌شود و همان را اصلاح کنید. محصولات، موجودی و سفارش‌ها از یک پنل مدیریت می‌شوند.",
    ],
    ar: [
      "تخسر معظم المتاجر المشترين في ثلاثة مواضع: صفحات تصنيف بطيئة، وصفحات منتج لا تجيب عن الأسئلة، وصفحة دفع بحقول كثيرة. والمتاجر الجاهزة تضيف إضافات حتى يصبح كل ذلك أبطأ.",
      "نصمم مسار الشراء أولاً، ثم نبنيه على تقنية سريعة مع بيانات منظمة للمنتجات وعناوين واضحة وتحليلات في كل خطوة، لتعرف أين يغادر العميل وتعالجه. وتدير المنتجات والمخزون والطلبات من لوحة واحدة.",
    ],
  },
  included: [
    {
      title: { en: "Fast catalogue and search", fa: "کاتالوگ و جستجوی سریع", ar: "كتالوج وبحث سريع" },
      body: {
        en: "Category pages with filters and instant search that stay fast with thousands of products.",
        fa: "دسته‌بندی با فیلتر و جستجوی فوری که با هزاران محصول هم سریع می‌ماند.",
        ar: "صفحات تصنيف بفلاتر وبحث فوري تبقى سريعة مع آلاف المنتجات.",
      },
    },
    {
      title: { en: "Short checkout", fa: "خرید کوتاه", ar: "دفع قصير" },
      body: {
        en: "Guest checkout, saved addresses and as few fields as possible.",
        fa: "خرید بدون ثبت‌نام، ذخیره آدرس و کمترین فیلد ممکن.",
        ar: "دفع كضيف وحفظ العناوين وأقل عدد ممكن من الحقول.",
      },
    },
    {
      title: { en: "Payments, shipping and SMS", fa: "درگاه پرداخت، ارسال و پیامک", ar: "الدفع والشحن والرسائل" },
      body: {
        en: "Local and international gateways, courier and post integrations and order notifications.",
        fa: "اتصال به درگاه‌های داخلی و بین‌المللی، سرویس‌های ارسال و پست و اطلاع‌رسانی سفارش.",
        ar: "بوابات دفع محلية ودولية وربط بشركات الشحن وإشعارات الطلبات.",
      },
    },
    {
      title: { en: "Product SEO", fa: "سئوی محصول", ar: "SEO للمنتجات" },
      body: {
        en: "Product and offer schema, clean URLs, category copy and image optimisation.",
        fa: "اسکیمای محصول و پیشنهاد، آدرس‌های تمیز، متن دسته‌بندی و بهینه‌سازی تصاویر.",
        ar: "بيانات منظمة للمنتج والعرض وعناوين واضحة ونصوص للتصنيفات وتحسين الصور.",
      },
    },
    {
      title: { en: "Orders and stock admin", fa: "مدیریت سفارش و موجودی", ar: "إدارة الطلبات والمخزون" },
      body: {
        en: "One panel for products, variants, stock, discounts and order status.",
        fa: "یک پنل برای محصولات، تنوع‌ها، موجودی، تخفیف و وضعیت سفارش.",
        ar: "لوحة واحدة للمنتجات والخيارات والمخزون والخصومات وحالة الطلب.",
      },
    },
    {
      title: { en: "Sales analytics", fa: "آنالیتیکس فروش", ar: "تحليلات المبيعات" },
      body: {
        en: "GA4 e-commerce events from product view to purchase, so you know where buyers drop off.",
        fa: "رویدادهای فروش GA4 از دیدن محصول تا خرید، تا بدانید خریدار کجا خارج می‌شود.",
        ar: "أحداث التجارة الإلكترونية في GA4 من عرض المنتج حتى الشراء لتعرف أين يغادر المشتري.",
      },
    },
  ],
  process: webDevelopment.process,
  plans: [plan("growth"), plan("custom"), plan("care")],
  plansNote: webDevelopment.plansNote,
  tools: ["Next.js", "React", "TypeScript", "Payload CMS", "WooCommerce", "PostgreSQL", "Google Analytics 4", "Google Merchant Center"],
  portfolioCategories: ["ecommerce"],
  portfolioSlugs: ["diakoo", "partix", "gilan-amlak"],
  reviewNames: ["Sepehr Rajabi", "Farzad Forouhi", "Saman Nooraei"],
  faqs: [
    {
      q: { en: "How much does an online store cost?", fa: "هزینه طراحی سایت فروشگاهی چقدر است؟", ar: "كم تكلفة المتجر الإلكتروني؟" },
      a: {
        en: "A store with up to 15 pages, two languages and payment integration starts at {usd:3500}. Stores with custom logic, marketplaces or ERP connections start from {usd:8000}. The final price is fixed in the proposal.",
        fa: "فروشگاه تا ۱۵ صفحه، دو زبان و اتصال به درگاه پرداخت از {usd:3500} شروع می‌شود. فروشگاه با منطق اختصاصی، مارکت‌پلیس یا اتصال به نرم‌افزار حسابداری و انبار از {usd:8000} شروع می‌شود. قیمت نهایی در پروپوزال قطعی می‌شود.",
        ar: "يبدأ المتجر حتى 15 صفحة بلغتين مع ربط الدفع من {usd:3500}. المتاجر بمنطق مخصص أو الأسواق متعددة البائعين أو الربط بأنظمة ERP تبدأ من {usd:8000}. يُثبَّت السعر النهائي في العرض.",
      },
    },
    {
      q: { en: "WordPress/WooCommerce or a custom store?", fa: "ووکامرس یا فروشگاه اختصاصی؟", ar: "ووكومرس أم متجر مخصص؟" },
      a: {
        en: "WooCommerce suits small catalogues and tight budgets. A custom Next.js store is faster, safer and easier to scale when you have many products, heavy traffic or custom pricing rules. We recommend one after seeing your catalogue.",
        fa: "ووکامرس برای کاتالوگ کوچک و بودجه محدود مناسب است. فروشگاه اختصاصی با Next.js وقتی محصول زیاد، ترافیک بالا یا قوانین قیمت‌گذاری خاص دارید، سریع‌تر، امن‌تر و مقیاس‌پذیرتر است. بعد از دیدن کاتالوگ شما یکی را پیشنهاد می‌کنیم.",
        ar: "يناسب ووكومرس الكتالوجات الصغيرة والميزانيات المحدودة. والمتجر المخصص بـ Next.js أسرع وأكثر أماناً وقابلية للتوسع مع كثرة المنتجات أو الزيارات أو قواعد التسعير الخاصة. نوصي بأحدهما بعد رؤية كتالوجك.",
      },
    },
    {
      q: { en: "Which payment gateways do you connect?", fa: "به کدام درگاه‌های پرداخت وصل می‌کنید؟", ar: "ما بوابات الدفع التي تربطونها؟" },
      a: {
        en: "Iranian bank gateways for stores in Iran, and gateways such as Stripe, Checkout.com or local Gulf providers for stores in the UAE and Oman.",
        fa: "درگاه‌های بانکی ایران برای فروشگاه‌های داخلی، و درگاه‌هایی مثل Stripe، Checkout.com یا سرویس‌های محلی برای فروشگاه‌های امارات و عمان.",
        ar: "بوابات البنوك الإيرانية للمتاجر في إيران، وبوابات مثل Stripe وCheckout.com أو المزودين المحليين للمتاجر في الإمارات وعُمان.",
      },
    },
    {
      q: { en: "Can you move my store without losing sales or rankings?", fa: "می‌توانید فروشگاهم را بدون افت فروش و رتبه منتقل کنید؟", ar: "هل يمكنكم نقل متجري دون خسارة المبيعات أو الترتيب؟" },
      a: {
        en: "Yes. We migrate products, customers and orders, redirect every old product and category URL, and launch at a quiet time with the old store kept as a fallback.",
        fa: "بله. محصولات، مشتریان و سفارش‌ها را منتقل می‌کنیم، همه آدرس‌های قدیمی محصول و دسته‌بندی را ریدایرکت می‌کنیم و در زمان کم‌ترافیک منتشر می‌کنیم، با فروشگاه قدیمی به‌عنوان پشتیبان.",
        ar: "نعم. ننقل المنتجات والعملاء والطلبات، ونعيد توجيه كل عناوين المنتجات والتصنيفات القديمة، ونطلق في وقت هادئ مع إبقاء المتجر القديم احتياطاً.",
      },
    },
    {
      q: { en: "Do you also bring traffic to the store?", fa: "برای فروشگاه ترافیک هم می‌آورید؟", ar: "هل تجلبون الزيارات للمتجر أيضاً؟" },
      a: {
        en: "Yes. Our SEO plans and Google Shopping and Instagram campaigns are built for stores, and they share one report with the site.",
        fa: "بله. پلن‌های سئو و کمپین‌های گوگل شاپینگ و اینستاگرام ما برای فروشگاه‌ها طراحی شده و گزارششان با سایت یکی است.",
        ar: "نعم. باقات SEO وحملات Google Shopping وإنستغرام لدينا مصممة للمتاجر، وتشترك مع الموقع في تقرير واحد.",
      },
    },
  ],
  cta: {
    title: { en: "Planning a new store or a rebuild?", fa: "فروشگاه تازه یا بازسازی فروشگاه دارید؟", ar: "تخطط لمتجر جديد أو إعادة بناء؟" },
    body: {
      en: "Tell us about your catalogue and sales channels. We'll send a scope, a timeline and a fixed price.",
      fa: "از محصولات و کانال‌های فروشتان بگویید. محدوده کار، زمان‌بندی و قیمت قطعی را برایتان می‌فرستیم.",
      ar: "أخبرنا عن منتجاتك وقنوات البيع، وسنرسل النطاق والجدول الزمني وسعراً ثابتاً.",
    },
  },
}
