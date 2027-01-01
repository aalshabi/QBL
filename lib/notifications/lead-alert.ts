// تنبيه العميل المحتمل — بريد عبر زوهو إلى hello@ فور حفظ طلب عرض السعر.
// المبدأ: لا ادعاء نجاح. بلا مفتاح تُعاد الحالة SKIPPED، ولا تُسجَّل "SENT" إلا بعد
// قبول خادم زوهو. والسجل يحمل معرّف الطلب وحده، لا اسماً ولا جوالاً.

import "server-only";

import { CONTACT_DOMAIN, CONTACT_EMAILS } from "@/lib/contact";
import {
  COVERAGE_AREA_OPTIONS,
  DAILY_VOLUME_OPTIONS,
  PLATFORM_OPTIONS,
  choiceLabel,
  type LeadInput,
} from "@/lib/lead-schema";
import { leadSourceLabel, type LeadSource } from "@/lib/lead-options";

// مشتق من المخطط: حقل تأهيل جديد يظهر في البريد دون تعديل هنا.
export type LeadAlertInput = LeadInput & { id: string; createdAt: string };

export type LeadAlertResult =
  | { status: "SENT" }
  | { status: "SKIPPED"; reason: "NOT_CONFIGURED" }
  | { status: "FAILED"; reason: string };

export type LeadAlertMail = {
  from: { name: string; address: string };
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
};

/**
 * الوجهة والمرسِل ثابتان في الكود لا في البيئة: التنبيه يحمل بيانات عملاء، فلا
 * يُعاد توجيهه بتغيير متغيّر. hello@ هو عنوان الحساب نفسه في زوهو، وخادمه يرفض
 * أي مرسِل لا يتبع الحساب.
 */
const ALERT_ADDRESS = CONTACT_EMAILS.hello;

/** خادم حسابات النطاقات المدفوعة في زوهو، منفذ TLS المباشر. */
const ZOHO_SMTP = { host: "smtppro.zoho.com", port: 465 } as const;

const SMTP_TIMEOUT_MS = 10_000;

export function leadAlertRecipient(): string {
  return ALERT_ADDRESS;
}

/** المفتاح كلمة مرور تطبيق تُعرض بمسافات، وزوهو يطلبها بلا مسافات. */
function smtpPassword(): string {
  return (process.env.ZOHO_SMTP_PASSWORD ?? "").replace(/\s+/g, "");
}

export function leadAlertConfigured(): boolean {
  return smtpPassword() !== "";
}

/** محارف التحكم وقلب الاتجاه: تزوّر شكل السطر أو ترتيبه دون أن تظهر. */
function visible(value: string): string {
  return value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u061c\u200b\u200e\u200f\u2028-\u202e\u2066-\u2069]/g, " ");
}

/**
 * تسطيح حقول السطر الواحد قبل إدراجها في نص البريد.
 *
 * نص البريد أسطر «مفتاح: قيمة»، والاسم والمنشأة حقول <input> يملأها
 * زائر غير مصادَق. سطر جديد داخل أي منها يسمح له بتركيب كتلة
 * «التأهيل:» كاذبة فوق الكتلة الحقيقية، فيقرأ فريق المبيعات من أعلى ويرى
 * عميلاً بـ٣٠٠ طلب يومياً بينما الكتلة الحقيقية تحته تقول «لم يُحدَّد».
 * لا سطر جديد مشروعاً في حقل <input>، فالتسطيح لا يفقد شيئاً.
 */
function oneLine(value: string): string {
  return visible(value).replace(/\s+/g, " ").trim();
}

/** حقول التأهيل تدخل البريد لأن قيمتها في أول مكالمة، لا في لوحة تُفتح لاحقاً. */
function qualificationLines(lead: LeadAlertInput): string[] {
  const rows: [string, string][] = [
    ["حجم الطلبات", choiceLabel(DAILY_VOLUME_OPTIONS, lead.dailyVolume)],
    ["المنصة", choiceLabel(PLATFORM_OPTIONS, lead.platform)],
    ["نطاق التغطية", choiceLabel(COVERAGE_AREA_OPTIONS, lead.coverageArea)],
  ];
  // الحقل غير المُجاب عنه يُعلَن «لم يُحدَّد» لا يُحذف: الصمت في بريد مبيعات
  // يُقرأ خطأً على أنه إغفال من النظام بدل اختيار من العميل.
  return ["التأهيل:", ...rows.map(([label, value]) => `${label}: ${value || "لم يُحدَّد"}`)];
}

/** المتجر والبريد اختياريان: الغائب يُعلَن «لم يُكتب» ولا يُترك سطراً مبتوراً. */
function optionalLine(value: string): string {
  return oneLine(value) || "لم يُكتب";
}

const riyadhTime = new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "Asia/Riyadh",
});

/** الرسالة كاملة، منفصلة عن الإرسال حتى تُختبر بلا شبكة. */
export function buildLeadAlert(lead: LeadAlertInput, source: LeadSource): LeadAlertMail {
  // ما يميّز الطلب في سطر الموضوع: المتجر إن كُتب، وإلا اسم صاحبه.
  const title = oneLine(lead.company) || oneLine(lead.name);
  return {
    from: { name: `موقع ${CONTACT_DOMAIN}`, address: ALERT_ADDRESS },
    to: ALERT_ADDRESS,
    ...(lead.email ? { replyTo: lead.email } : {}),
    subject: `طلب عرض سعر — ${title}`,
    text: [
      `طلب عرض سعر جديد من ${CONTACT_DOMAIN}`,
      "",
      `الاسم: ${oneLine(lead.name)}`,
      `الجوال: ${oneLine(lead.phone)}`,
      `المنشأة: ${optionalLine(lead.company)}`,
      `البريد: ${optionalLine(lead.email)}`,
      "",
      `الصفحة: ${leadSourceLabel(source)}`,
      `الوقت: ${riyadhTime.format(new Date(lead.createdAt))} بتوقيت الرياض`,
      "",
      ...qualificationLines(lead),
      "",
      "الرسالة:",
      visible(lead.message) || "لم يُكتب",
    ].join("\n"),
  };
}

async function sendViaZoho(mail: LeadAlertMail): Promise<void> {
  // استيراد عند الحاجة: بلا مفتاح لا تُحمَّل المكتبة أصلاً.
  const { createTransport } = await import("nodemailer");
  const transport = createTransport({
    ...ZOHO_SMTP,
    secure: true,
    auth: { user: ALERT_ADDRESS, pass: smtpPassword() },
    tls: { minVersion: "TLSv1.2" },
    connectionTimeout: SMTP_TIMEOUT_MS,
    greetingTimeout: SMTP_TIMEOUT_MS,
    socketTimeout: SMTP_TIMEOUT_MS,
  });
  try {
    await transport.sendMail({
      ...mail,
      headers: { "Auto-Submitted": "auto-generated" },
      disableFileAccess: true,
      disableUrlAccess: true,
    });
  } finally {
    transport.close();
  }
}

/** رمز الخطأ وحده: نص رد الخادم قد يحمل عناوين، ولا يلزم للتشخيص. */
function failureCode(error: unknown): string {
  const { code, responseCode } = (error ?? {}) as { code?: unknown; responseCode?: unknown };
  const parts = [code, responseCode].filter((part) => /^[A-Z0-9_]{2,40}$/.test(String(part ?? "")));
  return parts.join(" ") || "UNKNOWN";
}

/** لا يرمي أبداً: الطلب محفوظ قبل هذه النقطة، والفشل يُسجَّل بصدق ولا يصل الزائر. */
async function deliver(
  mail: LeadAlertMail,
  subjectOfLog: string,
  send: (mail: LeadAlertMail) => Promise<void>,
): Promise<LeadAlertResult> {
  if (!leadAlertConfigured()) {
    console.warn(`[lead-alert] NOT CONFIGURED — ${subjectOfLog}. اضبط ZOHO_SMTP_PASSWORD.`);
    return { status: "SKIPPED", reason: "NOT_CONFIGURED" };
  }

  try {
    await send(mail);
    console.info(`[lead-alert] SENT — ${subjectOfLog}`);
    return { status: "SENT" };
  } catch (error) {
    const reason = failureCode(error);
    console.error(`[lead-alert] FAILED (${reason}) — ${subjectOfLog}`);
    return { status: "FAILED", reason };
  }
}

export async function notifyNewLead(
  lead: LeadAlertInput,
  source: LeadSource,
  send = sendViaZoho,
): Promise<LeadAlertResult> {
  return deliver(buildLeadAlert(lead, source), `الطلب ${lead.id}`, send);
}

/** يصل مرة عند بلوغ الحد، بلا بيانات زوار: التوقف الصامت يُقرأ على أنه لا طلبات. */
export async function notifyAlertLimit(limit: number, send = sendViaZoho): Promise<LeadAlertResult> {
  return deliver(
    {
      from: { name: `موقع ${CONTACT_DOMAIN}`, address: ALERT_ADDRESS },
      to: ALERT_ADDRESS,
      subject: `توقف تنبيه الطلبات حتى نهاية الساعة — أكثر من ${limit} طلباً`,
      text: [
        `وصل أكثر من ${limit} طلب عرض سعر خلال هذه الساعة، وقد يكون إرسالاً مزعجاً.`,
        "الطلبات كلها محفوظة. راجعها في لوحة الإدارة، صفحة «العملاء المحتملون».",
        "يعود التنبيه لكل طلب مع بداية الساعة القادمة.",
      ].join("\n"),
    },
    "إشعار بلوغ الحد",
    send,
  );
}
