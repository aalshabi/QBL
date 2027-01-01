import "server-only";

import { after } from "next/server";
import type { LeadInput } from "@/lib/lead-schema";
import type { LeadSource } from "@/lib/lead-options";
import { countRecentLeads, saveLead } from "@/lib/leads";
import { notifyNewLead } from "@/lib/notifications/lead-alert";

const HOUR_MS = 60 * 60_000;

/** بعدها يتوقف البريد لا الحفظ: الطلب يبقى في /admin/leads في كل الأحوال. */
export const ALERTS_PER_PHONE_HOURLY = 3;
export const ALERTS_TOTAL_HOURLY = 30;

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
    try {
      const recent = await countRecentLeads(lead.phone, new Date(Date.now() - HOUR_MS));
      if (recent.samePhone > ALERTS_PER_PHONE_HOURLY || recent.total > ALERTS_TOTAL_HOURLY) {
        console.warn(`[lead-alert] SUPPRESSED — تكرار خلال ساعة، الطلب ${lead.id} محفوظ بلا تنبيه`);
        return;
      }
    } catch {
      // تعذر العدّ لا يحجب تنبيهاً: طلب حقيقي بلا تنبيه أسوأ من تنبيه زائد.
      console.warn(`[lead-alert] تعذر عدّ الطلبات الأخيرة، يُرسل تنبيه الطلب ${lead.id}`);
    }
    await notifyNewLead(lead, source);
  });
}

/** اسم الخطأ ورمزه فقط: رسالة Prisma قد تطبع قيم الحقول. */
export function safeErrorLabel(error: unknown): string {
  if (!(error instanceof Error)) return "unknown";
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? `${error.name} ${code}` : error.name;
}
