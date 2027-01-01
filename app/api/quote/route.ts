import { NextResponse } from "next/server";
import { leadSchema as schema } from "@/lib/lead-schema";
import { receiveLead, safeErrorLabel } from "@/lib/lead-intake";
import {
  acquireRatePermit,
  readBoundedRequestJson,
  secureJsonHeaders,
} from "@/lib/logestechs/request-security";

function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

/**
 * نموذج «اطلب عرض سعر» — مسار عام بلا مصادقة، ويُطلق الآن بريداً صادراً عند كل طلب.
 * لذلك يلزمه حدّ معدل على مستوى IP: بدونه يتحول النموذج إلى مضخة إرسال مجانية
 * (إغراق صندوق المبيعات، واستهلاك حصة مزوّد البريد، وتلويث جدول العملاء المحتملين).
 */
export async function POST(request: Request) {
  const permit = acquireRatePermit(`quote:ip:${clientIp(request)}`, 5, 2);
  if (!permit.ok) {
    return NextResponse.json(
      { error: "RATE_LIMITED", message: "محاولات كثيرة، حاول بعد قليل." },
      { status: 429, headers: { ...secureJsonHeaders, "Retry-After": String(permit.retryAfterSeconds) } },
    );
  }

  try {
    let payload: unknown;
    try {
      payload = await readBoundedRequestJson(request);
    } catch {
      return NextResponse.json({ error: "Invalid quote request." }, { status: 422, headers: secureJsonHeaders });
    }

    const body = schema.safeParse(payload);
    if (!body.success) {
      return NextResponse.json({ error: "Invalid quote request." }, { status: 422, headers: secureJsonHeaders });
    }

    try {
      await receiveLead(body.data, "unknown");
    } catch (error) {
      console.error(`[quote] failed to persist lead: ${safeErrorLabel(error)}`);
      return NextResponse.json({ error: "Could not save the request." }, { status: 500, headers: secureJsonHeaders });
    }

    return NextResponse.json(
      { ok: true, message: "Quote request received." },
      { status: 201, headers: secureJsonHeaders },
    );
  } finally {
    permit.release();
  }
}
