import { z } from "zod";
import { SAUDI_MOBILE_ERROR, saudiMobile } from "@/lib/contact";
import {
  COVERAGE_AREA_OPTIONS,
  DAILY_VOLUME_OPTIONS,
  PLATFORM_OPTIONS,
  type ChoiceOption,
} from "@/lib/lead-options";

// القوائم والعرض في lib/lead-options.ts — وحدة بلا zod، حتى لا يجرّ النموذج
// (مكوّن عميل) مشغّل zod إلى حزمة /quote. يُعاد تصديرها هنا للقارئ الخادمي.
export {
  COVERAGE_AREA_OPTIONS,
  DAILY_VOLUME_OPTIONS,
  PLATFORM_OPTIONS,
  QUALIFICATION_FIELDS,
  choiceDisplay,
  choiceLabel,
  type ChoiceOption,
  type QualificationField,
} from "@/lib/lead-options";

/**
 * حقل تأهيل اختياري مقيَّد بقائمته، ويتدهور بلطف.
 *
 * التقييد ليس تجميلاً: المسار /api/quote عام بلا مصادقة، فحقل نصّي حر إضافي
 * يعني عموداً يقبل أي شيء من أي مُرسِل.
 *
 * و catch("") ليست تساهلاً: بدونها كانت قيمة واحدة غير معروفة في حقل
 * **اختياري** تُسقط الطلب كله — حقول إلزامية صحيحة ورسالة العميل تُرمى،
 * ويُعاد 422 بلا بيان أي حقل. ويكفي لذلك أن نسحب خياراً من القائمة بينما
 * صفحة زائر مفتوحة بحزمة قديمة. فقدان إجابة اختيارية مقبول؛ فقدان عميل لا.
 * المخزَّن يبقى مقيَّداً: لا شيء يصل العمود إلا "" أو قيمة من القائمة.
 */
function optionalChoice(options: readonly ChoiceOption[]) {
  const values = ["", ...options.map((option) => option.value)] as [string, ...string[]];
  return z.enum(values).optional().default("").catch("");
}

/**
 * مخطط طلب عرض السعر — مصدر واحد.
 *
 * كان مكرراً حرفياً في lib/actions.ts وapp/api/quote/route.ts، وهذا يعني أن
 * تخفيف حقل في أحدهما يترك الآخر يرفض الطلب نفسه. النموذج والمسار يقرآن من هنا،
 * وكذلك lib/leads.ts وlib/notifications/lead-alert.ts يشتقّان أنواعهما منه.
 *
 * الإلزامي حقلان فقط: الاسم والجوال (قرار المالك، 2027-01-01). اسم المتجر والبريد
 * وحقول التأهيل اختيارية عمداً، كـ«ما الذي تحتاجه شركتك؟»: كل حقل إلزامي
 * إضافي عند آخر خطوة يخفض إتمام الطلب، والمعلومة الناقصة تُستدرك في أول مكالمة.
 * الغياب يُخزَّن نصاً فارغاً لا null، لأن أعمدة القاعدة غير قابلة للإفراغ.
 */
export const leadSchema = z.object({
  // حدّ أعلى لحقلي السطر الواحد: كلاهما يدخل بريداً صادراً — والمنشأة تدخل
  // سطر الموضوع — وبلا حدّ يحمل طلب واحد عشرات الكيلوبايتات إلى صندوق المبيعات.
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).optional().default(""),
  // فارغ أو بريد صحيح: المكتوب خطأً يُعاد إلى الزائر ليصححه ولا يُخزَّن.
  email: z.union([z.literal(""), z.string().trim().max(254).email()]).optional().default(""),
  phone: z.string().transform((value, context) => {
    const mobile = saudiMobile(value);
    if (mobile) return mobile;
    context.addIssue({ code: "custom", message: SAUDI_MOBILE_ERROR });
    return z.NEVER;
  }),
  message: z.string().trim().max(2000).optional().default(""),
  dailyVolume: optionalChoice(DAILY_VOLUME_OPTIONS),
  platform: optionalChoice(PLATFORM_OPTIONS),
  coverageArea: optionalChoice(COVERAGE_AREA_OPTIONS),
});

export type LeadInput = z.infer<typeof leadSchema>;
