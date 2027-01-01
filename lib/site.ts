import {
  ClipboardCheck,
  Coffee,
  FileCheck,
  Gift,
  MapPinned,
  PackageCheck,
  Route,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Truck,
  Warehouse,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { CONTACT_EMAILS, CONTACT_PHONE } from "@/lib/contact";

export const SITE = {
  brand: "QBL",
  brandAr: "قدّام بابك",
  brandFull: "QBL — Qaddam Babak Logistics",
  brandLong: "شركة قدام بابك للخدمات اللوجستية",
  brandLongEn: "Qaddam Babak Logistics",
  domain: "qbl.sa",
  domainDisplay: "QBL.SA",
  taglineAr: "مبرد. مضبوط. قدام بابك.",
  taglineEn: "Precision at every degree. Care at every step.",
  lockupTaglineEn: "Refrigerated. Reliable. Right to your doorstep.",
  city: "الرياض",
  cr: "1010985560",
  unifiedNo: "7038401902",
  address: "الرياض، طريق أبو عبيدة عامر بن الجراح، 4480",
  postalCode: "14256",
  phone: CONTACT_PHONE.display,
  emails: CONTACT_EMAILS,
};

export const WHY_QBL = [
  {
    icon: Thermometer,
    title: "سلسلة تبريد منضبطة",
    desc: "تشغيل مبني على حساسية المنتج، نطاق الحرارة المطلوب، ومدة الرحلة داخل المدينة.",
  },
  {
    icon: FileCheck,
    title: "وضوح في التسليم",
    desc: "إجراءات تسليم واضحة، توثيق عند الحاجة، وتواصل منظم يقلل الالتباس بين الأطراف.",
  },
  {
    icon: ShieldCheck,
    title: "مناسب للمنتجات الحساسة",
    desc: "تعامل تشغيلي حذر مع منتجات التجميل والعناية، العطور، والمستحضرات الحساسة لحرارة النقل.",
  },
  {
    icon: Route,
    title: "جاهزية للتوسع",
    desc: "تصميم تشغيل قابل للتكرار حسب المناطق، النوافذ الزمنية، وحجم الطلبات.",
  },
];

export type ServiceItem = {
  icon: LucideIcon;
  title: string;
  desc: string;
  href?: string;
  cta?: string;
};

export const SERVICES: ServiceItem[] = [
  {
    icon: Sparkles,
    title: "توصيل منتجات التجميل والعناية بدرجة حرارة محمية",
    desc: "خدمة مخصصة لحماية منتجات العناية والتجميل من حرارة الجو أثناء النقل، باستخدام حقائب وصناديق عازلة، سيارة مكيفة، وتوثيق واضح من الاستلام حتى التسليم.",
    href: "/services/beauty-shield",
    cta: "اطلب تجربة Beauty Shield",
  },
  {
    icon: Truck,
    title: "التوصيل المبرّد B2B2C",
    desc: "تسليم مبرد من المورد أو المستودع إلى عميلك النهائي ضمن نموذج تشغيلي واضح.",
  },
  {
    icon: Thermometer,
    title: "المنتجات الحساسة للحرارة",
    desc: "تسليم منظم للمنتجات التي تتأثر بحرارة النقل، بإجراءات مناولة وتوثيق، دون ادعاء شهادات غير موثقة.",
  },
  {
    icon: Warehouse,
    title: "توزيع داخل المدينة",
    desc: "مسارات داخل الرياض بين المستودعات، الفروع، نقاط البيع، والعملاء النهائيين.",
  },
  {
    icon: ClipboardCheck,
    title: "رحلات مخصصة حسب الحاجة",
    desc: "رحلات تشغيلية مصممة حول حجم الطلب، نقاط التسليم، ومستوى التوثيق المطلوب.",
  },
];

export const PROCESS = [
  {
    step: "01",
    icon: PackageCheck,
    title: "استلام",
    desc: "تحديد المنتج، نقطة الاستلام، نافذة الوقت، ومتطلبات المناولة قبل التحميل.",
  },
  {
    step: "02",
    icon: Truck,
    title: "تشغيل",
    desc: "تجهيز المركبة والمسار وتعليمات التسليم حسب طبيعة الشحنة.",
  },
  {
    step: "03",
    icon: MapPinned,
    title: "تنسيق",
    desc: "متابعة حالة الرحلة والتواصل مع الأطراف المعنية عند الحاجة.",
  },
  {
    step: "04",
    icon: FileCheck,
    title: "تسليم موثق",
    desc: "إغلاق التسليم بإثبات مناسب مثل توقيع، صورة، أو رمز استلام عند تفعيل ذلك.",
  },
];

export const SECTORS = [
  { icon: Sparkles, title: "التجميل والعناية والعطور", desc: "توصيل مبرّد للسيروم والكريمات والعطور، وجاف لما لا تؤثر فيه الحرارة.", href: "/services/beauty-shield" },
  { icon: Gift, title: "التمور والمعمول والشوكولاتة", desc: "مناولة حذرة للعلب والقطع الهشة، وتبريد معتدل لما يتأثر بالحرارة.", href: "/sectors/sweets" },
  { icon: Coffee, title: "القهوة والبهارات والهدايا", desc: "توصيل جاف للعبوات المغلّفة والزجاجية، مع صورة لحالة الطرد عند الاستلام.", href: "/sectors" },
  { icon: Warehouse, title: "شركات الفلفلمنت", desc: "نستلم الطلبات الجاهزة من مستودعكم ونوصلها إلى العملاء داخل الرياض.", href: "/sectors" },
];

export const OPERATIONS = [
  {
    title: "جاهزية الأسطول المبرّد",
    desc: "مركبات مهيأة للرحلات المبردة وفق طبيعة المنتج، مع فحص تشغيلي قبل الانطلاق.",
  },
  {
    title: "منطق الإرسال والتنسيق",
    desc: "تخصيص الرحلات حسب المنطقة، نافذة التسليم، ونوع المنتج بدلاً من التعامل العشوائي مع الطلبات.",
  },
  {
    title: "تأكيد التسليم",
    desc: "توثيق التسليم يحدد حسب عقد التشغيل: توقيع، صورة، رمز استلام، أو تقرير نهاية رحلة.",
  },
  {
    title: "رؤية تشغيلية عند التفعيل",
    desc: "تتبّع الحالة ومشاركة التحديثات متاحان ضمن إعدادات العميل المتعاقد، وليس كخريطة عامة وهمية.",
  },
];

export const QUALITY_POINTS = [
  "فصل واضح بين تعليمات الاستلام، التحميل، النقل، والتسليم.",
  "مناولة تراعي المنتجات الحساسة للحرارة دون فتحات غير ضرورية أو تأخير غير مبرر.",
  "تحديد نطاق الحرارة والتوثيق المطلوب قبل التشغيل، حسب نوع المنتج والاتفاق.",
  "تصعيد تشغيلي عند وجود تأخير، رفض استلام، أو تغيير في نقطة التسليم.",
  "تقارير وإثباتات تسليم متاحة للعملاء المتعاقدين حسب نطاق الخدمة.",
];
