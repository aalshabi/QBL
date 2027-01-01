import { CONTACT_DOMAIN, CONTACT_EMAILS } from "@/lib/contact";

export const company = {
  officialName: "شركة قدام بابك للخدمات اللوجستية",
  tradeName: "QADDAM BABAK Logistics",
  abbreviation: "QBL",
  sector: "توصيل الميل الأخير داخل الرياض، مبرّد وجاف",
  headquarters: "الرياض، السعودية",
  foundedYear: 2024,
  promise: "نوصّل طلبات متجرك داخل الرياض، مبرّدة أو جافة، بتتبع تفاعلي للمركبة وتوثيق للاستلام والتسليم.",
  vision: "أن نوسّع خدمة توصيل الميل الأخير من الرياض إلى مدن أخرى في المملكة، بتشغيل موثّق وقابل للقياس.",
  mission: "أن يعرف المتجر أين وصل طلبه، وفي أي حالة استلمناه وسلّمناه، سواء كان مبرّداً أو جافاً.",
  values: ["الموثوقية", "الشفافية", "السرعة", "سلامة المنتج", "خدمة العميل"],
  website: CONTACT_DOMAIN,
  // العناوين من lib/contact.ts — مصدر واحد يمنع تكرار انحراف النطاق.
  emails: {
    general: CONTACT_EMAILS.hello,
    sales: CONTACT_EMAILS.sales,
    ops: CONTACT_EMAILS.ops,
    billing: CONTACT_EMAILS.billing,
    manager: CONTACT_EMAILS.owner,
  },
  generalManager: "عبدالله إسماعيل الشعبي",
  address: "الرياض، طريق أبو عبيدة عامر بن الجراح، 4480 — 14256",
  crNumber: "1010985560",
  unifiedNumber: "7038401902",
};

export type LinkedItem = { title: string; description: string; href?: string; linkLabel?: string };

/**
 * الخدمات كما يبحث عنها التاجر لا كما يسمّيها المشغّل. القائمة السابقة تذكر
 * المبرّد وحده، فكان من يبحث عن توصيل طلبات متجر عادي لا يجد صفحة تجيبه.
 */
export const services: LinkedItem[] = [
  {
    title: "توصيل طلبات المتاجر الإلكترونية",
    description: "نستلم الطلبات الجاهزة من متجرك أو مستودعك ونوصلها إلى عملائك داخل الرياض، بنافذة تسليم معلنة وحتى 3 محاولات.",
    href: "/services/store-delivery",
    linkLabel: "تفاصيل توصيل المتاجر",
  },
  {
    title: "التوصيل المبرّد",
    description: "مركبات مبرّدة ومعزولة حرارياً لما يتأثر بالحرارة. تبريد معتدل وليس تجميداً، ويرى المتجر حرارة المركبة أثناء الرحلة.",
    href: "/services/chilled-delivery",
    linkLabel: "تفاصيل التوصيل المبرّد",
  },
  {
    title: "التوصيل الجاف",
    description: "للطلبات التي لا تحتاج تبريداً، بالخطوات نفسها في الاستلام والتتبع وتوثيق التسليم.",
    href: "/services/store-delivery",
    linkLabel: "كيف نوصل الطلبات الجافة",
  },
  {
    title: "توصيل التجميل والعطور Beauty Shield",
    description: "خدمة مخصصة للسيروم والكريمات والعطور: تغليف عازل وحقائب حرارية حسب حساسية المنتج.",
    href: "/services/beauty-shield",
    linkLabel: "تفاصيل Beauty Shield",
  },
  {
    title: "توصيل طلبات متاجر زد",
    description: "نحن ضمن تطبيقات الشحن في زد، فتختار قدّام بابك لطلبات الرياض من داخل متجرك.",
    href: "/services/zid-delivery",
    linkLabel: "كيف تبدأ من متجرك على زد",
  },
  {
    title: "الدفع عند الاستلام والشحن العكسي",
    description: "نحصّل المبلغ من عميلك عند التسليم ونحوّله إليك، ونعيد الطلبات المرتجعة إلى مقرك.",
    href: "/faq",
    linkLabel: "أسئلة التحصيل والإرجاع",
  },
  {
    title: "تطوير متجرك الإلكتروني",
    description: "إنشاء متجر أو تطوير متجر قائم دون مقابل، للمتاجر المتعاقدة معنا على التوصيل.",
    href: "/services/store-development",
    linkLabel: "شروط المبادرة",
  },
  {
    title: "التخزين وتجهيز الطلبات عبر شركاء",
    description: "إذا احتجت تخزيناً أو تجهيزاً قبل التوصيل، ننسقه لك مع شركاء مختصين. التوصيل وحده ننفّذه بأنفسنا.",
    href: "/quote",
    linkLabel: "اطلب عرض سعر",
  },
];

export const sectors: LinkedItem[] = [
  {
    title: "التجميل والعناية بالبشرة والشعر",
    description: "السيروم والكريمات والماسكات تتأثر بحرارة المركبة في صيف الرياض. ننقلها مبرّدة أو بتغليف عازل حسب تعليمات الشركة الصانعة.",
    href: "/services/beauty-shield",
    linkLabel: "توصيل التجميل والعطور",
  },
  {
    title: "العطور ومجموعات الهدايا العطرية",
    description: "الزجاج يحتاج مناولة حذرة والعطر يتأثر بالحرارة. نصوّر حالة الطرد عند الاستلام حتى يُعرف أين حدث أي كسر.",
    href: "/services/beauty-shield",
    linkLabel: "توصيل التجميل والعطور",
  },
  {
    title: "التمور والمعمول والشوكولاتة",
    description: "التمور المحشوة والشوكولاتة تحتاج تبريداً معتدلاً، والمعمول قطع هشة لا تحتمل الضغط، والطلب يرتفع في رمضان والعيدين.",
    href: "/sectors/sweets",
    linkLabel: "توصيل التمور والمعمول",
  },
  {
    title: "القهوة المختصة والبهارات",
    description: "عبوات مغلّفة لا تحتاج تبريداً في الغالب، وطلبات متكررة على مدار الشهر. توصيل جاف بنافذة تسليم معلنة.",
    href: "/services/store-delivery",
    linkLabel: "توصيل المتاجر",
  },
  {
    title: "الهدايا والمنتجات المغلّفة",
    description: "التغليف جزء من المنتج نفسه. نتفق معك على طريقة الرص والمناولة قبل أول طلب، ونوثّق حالة العلبة.",
    href: "/services/store-delivery",
    linkLabel: "توصيل المتاجر",
  },
  {
    title: "شركات الفلفلمنت ومتاجر Beauty الإلكترونية",
    description: "إذا كانت طلباتك تُجهَّز في مستودع، نستلمها جاهزة من هناك ونوصلها داخل الرياض بتوثيق لكل طلب.",
    href: "/services/store-delivery",
    linkLabel: "توصيل المتاجر",
  },
];

export const differentiators: LinkedItem[] = [
  {
    title: "مبرّد وجاف من شركة واحدة",
    description: "لا تحتاج شركة للمنتج الحساس وأخرى لبقية طلباتك. يُحدَّد نوع النقل لكل طلب حسب المنتج.",
  },
  {
    title: "تتبع تفاعلي للمركبة",
    description: "ترى المندوب ومركبته على خريطة مباشرة أثناء التوصيل، فتجيب عميلك دون أن تسألنا.",
  },
  {
    title: "حرارة المركبة ظاهرة لك",
    description: "في الطلبات المبرّدة نتابع حرارة المركبة طوال الرحلة، ويراها متجرك أثناءها.",
  },
  {
    title: "توثيق من الطرفين",
    description: "صورة لحالة الطرد عند الاستلام منك، وإثبات عند التسليم لعميلك بصورة أو توقيع.",
  },
  {
    title: "حتى 3 محاولات توصيل",
    description: "إذا لم يرد العميل نعيد تنسيق الموعد معه قبل إعادة الطلب إليك.",
  },
  {
    title: "إبلاغ عند أي تأخير",
    description: "عند التأخير أو ملاحظة ضرر نبلغك ونوثّق ما حدث، بدل أن تعرف من عميلك.",
  },
];

// «من … إلى» لا «24–72»: في سياق عربي تقلب خوارزمية الاتجاه طرفي المدى المكتوب بشرطة.
export const operatingMetrics = [
  { label: "نافذة التسليم", value: "24 إلى 72 ساعة", note: "من استلام الشحنة الجاهزة، عدا الجمعة والعطل الرسمية" },
  { label: "محاولات التوصيل", value: "حتى 3", note: "مع إعادة تنسيق الموعد مع العميل" },
  { label: "أقصى وزن للطرد", value: "25 كجم", note: "وأقصى أبعاد 60 × 60 × 60 سم" },
];

export const slaHighlights = [
  {
    title: "نافذة تسليم معلنة",
    description: "من 24 إلى 72 ساعة داخل الرياض، تبدأ من استلامنا للشحنة الجاهزة، ولا يُحتسب فيها يوم الجمعة والعطل الرسمية.",
  },
  {
    title: "تتبع يقلل الاتصالات",
    description: "ترى المركبة على خريطة مباشرة أثناء التوصيل، فتجيب عميلك دون أن تنتظر ردنا.",
  },
  {
    title: "إثبات تسليم يقلل النزاعات",
    description: "صورة لحالة الطرد عند الاستلام، وإثبات عند التسليم بصورة أو توقيع.",
  },
  {
    title: "حرارة المركبة في الطلبات المبرّدة",
    description: "نتابع حرارة المركبة أثناء الرحلة ويراها متجرك. درجة التبريد المناسبة تُحدَّد حسب المنتج في الاتفاقية.",
  },
];

export const caseStudies = [
  {
    title: "متجر تجميل وعناية",
    sector: "التجميل والعناية",
    challenge: "سيروم وكريمات تتأثر بحرارة المركبة في الصيف، وشكاوى يصعب معرفة سببها.",
    solution: "نقل مبرّد أو تغليف عازل حسب تعليمات المنتج، مع صورة لحالة الطرد قبل الرحلة وإثبات عند التسليم.",
    outcome: "تقليل تعرض المنتج للحرارة أثناء النقل، ومرجع مصوّر عند أي شكوى.",
  },
  {
    title: "متجر عطور إلكتروني",
    sector: "العطور",
    challenge: "زجاج ومجموعات هدايا تتأثر بالاهتزاز والحرارة، والعميل يحكم على التغليف أولاً.",
    solution: "اتفاق مسبق على طريقة المناولة والرص، ونقل مبرّد عند الحاجة، وتوثيق الحالة من الطرفين.",
    outcome: "معرفة أين حدث الكسر إن حدث، بدل الخلاف بين المتجر والناقل.",
  },
  {
    title: "مركز فلفلمنت",
    sector: "الفلفلمنت",
    challenge: "طلبات متاجر متعددة تخرج من مستودع واحد، بعضها يحتاج تبريداً وبعضها لا يحتاجه.",
    solution: "استلام واحد من المستودع، وتوصيل مبرّد أو جاف حسب كل طلب، مع حالة مستقلة لكل شحنة.",
    outcome: "ناقل واحد داخل الرياض للنوعين، وحالة واضحة لكل متجر على حدة.",
  },
];

/**
 * `latin` يعلّم العناصر المكتوبة بحروف لاتينية داخل قائمة عربية. الهوية تنصّ
 * على Montserrat للاتيني وTajawal للعربي، وبلا هذا الوسم كان اللاتيني يُرسم
 * بخط عربي — فرق يظهر في القائمة أكثر من أي مكان لأن الكلمات متجاورة.
 */
/**
 * Primary header navigation — intentionally compact (≤4 informational links
 * plus the quote CTA and the contact button, both rendered in SiteHeader).
 * Tracking is first because returning customers come for it. The longer detail
 * pages (sectors, fleet-tech, case-studies, sla, beauty-shield, company
 * profile…) stay reachable from the footer and in-page links — no page is
 * deleted, only lifted out of the top bar. The demo "النظام التشغيلي"
 * (/cold-chain-system) is deliberately kept out of the customer journey.
 */
export const marketingNav: { href: string; label: string; latin?: boolean }[] = [
  { href: "/track", label: "تتبع شحنتك" },
  { href: "/services/store-delivery", label: "توصيل المتاجر" },
  { href: "/services", label: "خدماتنا" },
  { href: "/about", label: "من نحن" },
];

/** Grouped footer links so the detail pages lifted out of the top bar stay reachable. */
export const footerServiceLinks: { href: string; label: string; latin?: boolean }[] = [
  { href: "/services/store-delivery", label: "توصيل المتاجر الإلكترونية" },
  { href: "/services/chilled-delivery", label: "توصيل مبرّد داخل الرياض" },
  { href: "/services/zid-delivery", label: "توصيل متاجر زد" },
  { href: "/services/beauty-shield", label: "توصيل التجميل والعطور" },
  { href: "/sectors/sweets", label: "توصيل التمور والمعمول" },
  { href: "/services/store-development", label: "تطوير متجرك" },
  { href: "/services", label: "كل الخدمات" },
  { href: "/sectors", label: "القطاعات" },
  { href: "/track", label: "تتبع شحنة" },
];

export const statusLabels = {
  CREATED: "تم إنشاء الطلب",
  ASSIGNED: "تم إسناد المندوب",
  OUT_FOR_DELIVERY: "خرج للتسليم",
  ARRIVED: "وصل المندوب",
  DELIVERED: "تم التسليم",
  FAILED: "تعذر التسليم",
} as const;

export const courierStatusLabels = {
  AVAILABLE: "متاح",
  ON_TASK: "في مهمة",
  LATE: "متأخر",
  OFFLINE: "غير متصل",
} as const;
