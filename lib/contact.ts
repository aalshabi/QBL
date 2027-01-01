// عناوين التواصل الرسمية — وحدة نقية بلا أي استيراد واجهة، حتى تُقرأ من الخادم
// ومن الاختبارات دون جرّ مكونات React أو أيقونات. lib/site.ts يعيد تصديرها.

export const CONTACT_EMAILS = {
  // البريد المعلن للعملاء في التذييل والبيانات المنظمة وصفحة التواصل.
  hello: "hello@qbl.sa",
  info: "info@qbl.sa",
  sales: "sales@qbl.sa",
  ops: "ops@qbl.sa",
  support: "support@qbl.sa",
  billing: "billing@qbl.sa",
  owner: "abdullah@qbl.sa",
} as const;

export const CONTACT_DOMAIN = "qbl.sa";

/**
 * جوال المبيعات — رقم واحد بثلاث صيغ. كان الرقم مكتوباً بيده في ثلاثة ملفات،
 * وتطابق الاسم والعنوان والرقم بين الموقع وخرائط Google والبيانات المنظمة هو ما
 * يربط محرك البحث به النشاط بصفحته؛ رقمان مختلفان يضعفان هذا الربط.
 */
export const CONTACT_PHONE = {
  display: "+966 50 954 6676",
  e164: "+966509546676",
  whatsapp: "https://wa.me/966509546676",
} as const;

/** رابط واتساب برسالة جاهزة — مصدر واحد حتى لا يتفرع الرقم بين الصفحات. */
export function whatsappLink(message?: string): string {
  return message ? `${CONTACT_PHONE.whatsapp}?text=${encodeURIComponent(message)}` : CONTACT_PHONE.whatsapp;
}
