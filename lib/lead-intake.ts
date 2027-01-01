import "server-only";

import { after } from "next/server";
import type { LeadInput } from "@/lib/lead-schema";
import type { LeadSource } from "@/lib/lead-options";
import { countLeadsThisHour, saveLead } from "@/lib/leads";
import { notifyAlertLimit, notifyNewLead } from "@/lib/notifications/lead-alert";

/** بعدها يتوقف البريد لا الحفظ: الطلب يبقى في /admin/leads في كل الأحوال. */
const ALERTS_PER_PHONE_HOURLY = 3;
export const ALERTS_TOTAL_HOURLY = 30;
/** طلبان في اللحظة نفسها يأخذان الترتيب نفسه، فيُقبل إشعار التوقف من أكثر من واحد. */
const LIMIT_NOTICES = 3;

/**
 * ماذا يُرسل لطلب ترتيبه كذا في ساعته. من يُغرق النموذج يوقف البريد، فلا يجوز أن
 * يتوقف بصمت: أول طلب بعد الحد يرسل إشعاراً يقول «افتح لوحة الإدارة».
 */
export function alertDecision(rank: { samePhone: number; total: number }): "ALERT" | "LIMIT_NOTICE" | "QUIET" {
  if (rank.total > ALERTS_TOTAL_HOURLY) {
    return rank.total <= ALERTS_TOTAL_HOURLY + LIMIT_NOTICES ? "LIMIT_NOTICE" : "QUIET";
  }
  return rank.samePhone > ALERTS_PER_PHONE_HOURLY ? "QUIET" : "ALERT";
}

/**
 * الاستلام الواحد لطلب عرض السعر، من النموذجين ومن /api/quote: الحفظ أولاً، ثم
 * التنبيه بعد أن يستلم الزائر رده. يرمي إن تعذر الحفظ وحده.
 *
 * حدّ المعدل في الذاكرة يخص نسخة خادم واحدة، فمن يوزّع طلباته يتجاوزه. العدّ من
 * القاعدة يشمل النسخ كلها ويحمي صندوق البريد من الإغراق.
 */
export async function receiveLead(input: LeadInput, source: LeadSource): Promise<void> {
  const lead = await saveLead(input);

  after(async () => {
    let decision: ReturnType<typeof alertDecision> = "ALERT";
    try {
      decision = alertDecision(await countLeadsThisHour(lead));
    } catch {
      // تعذر العدّ لا يحجب تنبيهاً: طلب حقيقي بلا تنبيه أسوأ من تنبيه زائد.
      console.warn(`[lead-alert] تعذر عدّ طلبات الساعة، يُرسل تنبيه الطلب ${lead.id}`);
    }

    if (decision === "ALERT") await notifyNewLead(lead, source);
    else if (decision === "LIMIT_NOTICE") await notifyAlertLimit(ALERTS_TOTAL_HOURLY);
    else console.warn(`[lead-alert] SUPPRESSED — تكرار خلال الساعة، الطلب ${lead.id} محفوظ بلا تنبيه`);
  });
}

/** اسم الخطأ ورمزه فقط: رسالة Prisma قد تطبع قيم الحقول. */
export function safeErrorLabel(error: unknown): string {
  if (!(error instanceof Error)) return "unknown";
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? `${error.name} ${code}` : error.name;
}
