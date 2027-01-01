import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import {
  LeadStorageUnavailableError,
  devLeadCount,
  listLeads,
  resetDevLeads,
  saveLead,
} from "@/lib/leads";
import { leadAlertConfigured, leadAlertRecipient, notifyNewLead } from "@/lib/notifications/lead-alert";

const originalDatabaseUrl = process.env.DATABASE_URL;
const originalNodeEnv = process.env.NODE_ENV;
const originalProvider = process.env.LEAD_ALERT_PROVIDER;
const originalKey = process.env.RESEND_API_KEY;
const originalTo = process.env.LEAD_ALERT_EMAIL;

/** NODE_ENV للقراءة فقط في أنواع Node، والاختبار يحتاج تبديلها فعلياً. */
function setNodeEnv(value: string) {
  Object.defineProperty(process.env, "NODE_ENV", {
    value,
    configurable: true,
    writable: true,
    enumerable: true,
  });
}

function restore(name: string, value: string | undefined) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}

afterEach(() => {
  restore("DATABASE_URL", originalDatabaseUrl);
  setNodeEnv(originalNodeEnv ?? "test");
  restore("LEAD_ALERT_PROVIDER", originalProvider);
  restore("RESEND_API_KEY", originalKey);
  restore("LEAD_ALERT_EMAIL", originalTo);
  resetDevLeads();
});

const lead = {
  name: "عبدالله",
  company: "متجر عناية",
  email: "buyer@example.com",
  phone: "0555555555",
  message: "نحتاج توصيل مبرّد يومي داخل الرياض",
  dailyVolume: "V51_100",
  platform: "SALLA",
  coverageArea: "RIYADH_ALL",
};

test("الإنتاج بلا DATABASE_URL يفشل بصوت عالٍ ولا يبتلع الطلب", async () => {
  delete process.env.DATABASE_URL;
  setNodeEnv("production");

  await assert.rejects(() => saveLead(lead), LeadStorageUnavailableError);
  await assert.rejects(() => listLeads(), LeadStorageUnavailableError);
  assert.equal(devLeadCount(), 0);
});

test("التطوير بلا قاعدة بيانات يحفظ في مخزن الذاكرة ويقرأ منه", async () => {
  delete process.env.DATABASE_URL;
  setNodeEnv("development");

  const saved = await saveLead(lead);
  assert.equal(saved.status, "NEW");
  assert.equal(saved.company, lead.company);

  const rows = await listLeads();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].email, lead.email);
});

test("بلا مزوّد مهيّأ لا يُدّعى الإرسال إطلاقاً", async () => {
  delete process.env.LEAD_ALERT_PROVIDER;
  delete process.env.RESEND_API_KEY;

  assert.equal(leadAlertConfigured(), false);
  const result = await notifyNewLead(lead, async () => {
    throw new Error("يجب ألا يُستدعى أي نداء شبكة بلا تهيئة");
  });
  assert.deepEqual(result, { status: "SKIPPED", reason: "NOT_CONFIGURED" });
});

test("وجهة التنبيه تتبع متغيّر البيئة وإلا بريد الشركة المعلن", () => {
  delete process.env.LEAD_ALERT_EMAIL;
  assert.equal(leadAlertRecipient(), "hello@qbl.sa");

  process.env.LEAD_ALERT_EMAIL = "owner@qbl.sa";
  assert.equal(leadAlertRecipient(), "owner@qbl.sa");
});

test("مع مزوّد مهيّأ يُرسل التنبيه ويُبلغ عن الفشل بصدق", async () => {
  process.env.LEAD_ALERT_PROVIDER = "resend";
  process.env.RESEND_API_KEY = "test-key-123456";
  process.env.LEAD_ALERT_EMAIL = "sales@qbl.sa";

  let seenUrl = "";
  let seenBody: Record<string, unknown> = {};
  const ok = await notifyNewLead(lead, async (url, init) => {
    seenUrl = String(url);
    seenBody = JSON.parse(String((init as RequestInit).body));
    return new Response("{}", { status: 200 });
  });

  assert.deepEqual(ok, { status: "SENT", provider: "resend", to: "sales@qbl.sa" });
  assert.equal(seenUrl, "https://api.resend.com/emails");
  assert.deepEqual(seenBody.to, ["sales@qbl.sa"]);
  assert.equal(seenBody.reply_to, lead.email);
  assert.ok(String(seenBody.text).includes(lead.phone));

  // التأهيل يصل في نفس البريد: قيمته في أول مكالمة، لا في لوحة تُفتح لاحقاً.
  const text = String(seenBody.text);
  for (const label of ["٥١–١٠٠ طلب يومياً", "سلّة", "كل الرياض"]) {
    assert.ok(text.includes(label), `بريد التنبيه بلا «${label}»`);
  }
  assert.ok(!text.includes("V51_100"), "البريد يعرض الثابت اللاتيني بدل التسمية العربية");

  const failed = await notifyNewLead(lead, async () => new Response("nope", { status: 401 }));
  assert.equal(failed.status, "FAILED");
  assert.equal(failed.status === "FAILED" ? failed.reason : "", "HTTP 401");

  const threw = await notifyNewLead(lead, async () => {
    throw new Error("network down");
  });
  assert.equal(threw.status, "FAILED");
});

test("الحقل غير المُجاب عنه يُعلَن «لم يُحدَّد» ولا يُحذف من البريد", async () => {
  process.env.LEAD_ALERT_PROVIDER = "resend";
  process.env.RESEND_API_KEY = "test-key-123456";

  let text = "";
  await notifyNewLead({ ...lead, dailyVolume: "", platform: "", coverageArea: "" }, async (_url, init) => {
    text = String(JSON.parse(String((init as RequestInit).body)).text);
    return new Response("{}", { status: 200 });
  });

  // الصمت في بريد مبيعات يُقرأ خطأً كإغفال من النظام بدل اختيار من العميل.
  assert.equal((text.match(/لم يُحدَّد/g) ?? []).length, 3, "الحقول غير المُجاب عنها يجب أن تُعلَن الثلاثة");
  for (const label of ["حجم الطلبات", "المنصة", "نطاق التغطية"]) {
    assert.ok(text.includes(label), `بريد التنبيه بلا سطر «${label}»`);
  }
});

/**
 * مسار الكتابة. كان مغطى بفحص نصّي على listLeads وحدها، فحذف حقل من المحفوظ
 * كان يمرّ. الرحلة كاملة: saveLead ثم listLeads، والقيم تعود كما دخلت.
 */
test("saveLead تحفظ حقول التأهيل وتعيدها listLeads كما هي", async () => {
  delete process.env.DATABASE_URL;
  setNodeEnv("development");

  const saved = await saveLead(lead);
  for (const key of ["dailyVolume", "platform", "coverageArea"] as const) {
    assert.equal(saved[key], lead[key], `saveLead أسقطت ${key}`);
  }

  const [row] = await listLeads();
  assert.equal(row.dailyVolume, "V51_100");
  assert.equal(row.platform, "SALLA");
  assert.equal(row.coverageArea, "RIYADH_ALL");
});

test("طلب بالاسم والجوال وحدهما يُحفظ ويصل تنبيهه بلا عنوان رد فارغ", async () => {
  delete process.env.DATABASE_URL;
  setNodeEnv("development");
  process.env.LEAD_ALERT_PROVIDER = "resend";
  process.env.RESEND_API_KEY = "test-key-123456";

  const minimal = { ...lead, company: "", email: "", message: "", dailyVolume: "", platform: "", coverageArea: "" };
  await saveLead(minimal);
  const [row] = await listLeads();
  assert.equal(row.phone, lead.phone);
  assert.equal(row.company, "");

  let sent: Record<string, unknown> = {};
  await notifyNewLead(minimal, async (_url, init) => {
    sent = JSON.parse(String((init as RequestInit).body));
    return new Response("{}", { status: 200 });
  });
  assert.ok(!("reply_to" in sent), "عنوان رد فارغ يجعل المزوّد يرفض البريد");
  assert.equal(sent.subject, `طلب عرض سعر — ${lead.name}`);
  assert.match(String(sent.text), /^المنشأة: لم يُكتب$/m);
  assert.match(String(sent.text), /^البريد: لم يُكتب$/m);
});
