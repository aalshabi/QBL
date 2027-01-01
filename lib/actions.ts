"use server";

import { revalidatePath } from "next/cache";
import { SAUDI_MOBILE_ERROR } from "@/lib/contact";
import { leadSchema } from "@/lib/lead-schema";
import { saveLead } from "@/lib/leads";
import { notifyNewLead } from "@/lib/notifications/lead-alert";

export type LeadResult = { ok: boolean; error?: string };

export async function submitLead(formData: FormData): Promise<LeadResult> {
  const parsed = leadSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    const invalid = new Set(parsed.error.issues.map((issue) => issue.path[0]));
    if (invalid.has("phone")) return { ok: false, error: SAUDI_MOBILE_ERROR };
    if (invalid.has("email")) return { ok: false, error: "البريد غير صحيح. صححه أو اتركه فارغاً." };
    return { ok: false, error: "اكتب اسمك ورقم جوالك." };
  }

  try {
    await saveLead(parsed.data);
  } catch (error) {
    console.error("[lead] failed to persist", error);
    return { ok: false, error: "تعذر حفظ الطلب، حاول مرة أخرى." };
  }

  // الطلب محفوظ. فشل التنبيه يُسجَّل ولا يُفشل استجابة الزائر.
  await notifyNewLead(parsed.data);

  revalidatePath("/quote");
  return { ok: true };
}
