"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { SAUDI_MOBILE_ERROR } from "@/lib/contact";
import { receiveLead, safeErrorLabel } from "@/lib/lead-intake";
import { parseLeadSource } from "@/lib/lead-options";
import { leadSchema } from "@/lib/lead-schema";
import { acquireRatePermit } from "@/lib/logestechs/request-security";

export type LeadResult = { ok: boolean; error?: string };

export async function submitLead(formData: FormData): Promise<LeadResult> {
  const parsed = leadSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    const invalid = new Set(parsed.error.issues.map((issue) => issue.path[0]));
    if (invalid.has("phone")) return { ok: false, error: SAUDI_MOBILE_ERROR };
    if (invalid.has("email")) return { ok: false, error: "البريد غير صحيح. صححه أو اتركه فارغاً." };
    return { ok: false, error: "اكتب اسمك ورقم جوالك." };
  }

  // أوسع من حد /api/quote: شبكات الجوال تُخرج مئات المشتركين من عنوان واحد. ويُحسب بعد
  // الفحص حتى لا يستهلكه خطأ كتابة.
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const permit = acquireRatePermit(`quote:ip:form:${ip}`, 20, 10);
  if (!permit.ok) {
    return { ok: false, error: "محاولات كثيرة، حاول بعد دقيقة." };
  }

  try {
    await receiveLead(parsed.data, parseLeadSource(formData.get("source")));
  } catch (error) {
    console.error(`[lead] failed to persist: ${safeErrorLabel(error)}`);
    return { ok: false, error: "تعذر حفظ الطلب، حاول مرة أخرى." };
  } finally {
    permit.release();
  }

  revalidatePath("/quote");
  return { ok: true };
}
