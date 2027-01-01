import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { afterEach, test } from "node:test";
import { createTransport } from "nodemailer";
import { alertDecision } from "@/lib/lead-intake";
import { parseLeadSource } from "@/lib/lead-options";
import {
  LeadStorageUnavailableError,
  countLeadsThisHour,
  devLeadCount,
  listLeads,
  resetDevLeads,
  saveLead,
} from "@/lib/leads";
import { buildLeadAlert, leadAlertConfigured, leadAlertRecipient, notifyAlertLimit, notifyNewLead } from "@/lib/notifications/lead-alert";

const originalDatabaseUrl = process.env.DATABASE_URL;
const originalNodeEnv = process.env.NODE_ENV;
const originalPassword = process.env.ZOHO_SMTP_PASSWORD;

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
  restore("ZOHO_SMTP_PASSWORD", originalPassword);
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

const alertLead = { ...lead, id: "lead-test-1", createdAt: "2027-01-01T22:30:00.000Z" };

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

test("بلا مفتاح لا يُدّعى الإرسال إطلاقاً", async () => {
  delete process.env.ZOHO_SMTP_PASSWORD;

  assert.equal(leadAlertConfigured(), false);
  const result = await notifyNewLead(alertLead, "home", async () => {
    throw new Error("يجب ألا يُستدعى أي إرسال بلا مفتاح");
  });
  assert.deepEqual(result, { status: "SKIPPED", reason: "NOT_CONFIGURED" });
});

test("التنبيه إلى hello@ وحده، وفيه الجوال والصفحة والوقت بتوقيت الرياض", () => {
  const mail = buildLeadAlert(alertLead, "quote");
  assert.equal(leadAlertRecipient(), "hello@qbl.sa");
  assert.equal(mail.to, "hello@qbl.sa");
  assert.equal(mail.from.address, "hello@qbl.sa");
  assert.equal(mail.replyTo, alertLead.email);
  assert.match(mail.text, /^الجوال: 0555555555$/m);
  assert.match(mail.text, /^الصفحة: صفحة عرض السعر$/m);
  // 22:30 بالتوقيت العالمي هي 1:30 من اليوم التالي في الرياض.
  assert.match(mail.text, /^الوقت: .*2 يناير 2027.*1:30.*بتوقيت الرياض$/m);
  for (const label of ["٥١–١٠٠ طلب يومياً", "سلّة", "كل الرياض"]) {
    assert.ok(mail.text.includes(label), `بريد التنبيه بلا «${label}»`);
  }
  assert.ok(!mail.text.includes("V51_100"), "البريد يعرض الثابت اللاتيني بدل التسمية العربية");
});

test("نجاح الإرسال وفشله يُبلَّغان بصدق، والسجل بلا بيانات الزائر", async () => {
  process.env.ZOHO_SMTP_PASSWORD = "test only value";
  const logged: string[] = [];
  const original = { info: console.info, error: console.error };
  console.info = console.error = (...args: unknown[]) => void logged.push(args.map(String).join(" "));
  try {
    assert.deepEqual(await notifyNewLead(alertLead, "home", async () => {}), { status: "SENT" });

    const refused = Object.assign(new Error(`535 rejected ${alertLead.email}`), { code: "EAUTH", responseCode: 535 });
    assert.deepEqual(await notifyNewLead(alertLead, "home", async () => { throw refused; }), {
      status: "FAILED",
      reason: "EAUTH 535",
    });
    assert.deepEqual(await notifyNewLead(alertLead, "home", async () => { throw new Error(alertLead.phone); }), {
      status: "FAILED",
      reason: "UNKNOWN",
    });
  } finally {
    Object.assign(console, original);
  }

  const log = logged.join("\n");
  assert.ok(log.includes(alertLead.id), "السجل بلا معرّف الطلب لا ينفع في التتبع");
  for (const secret of [alertLead.name, alertLead.phone, alertLead.email, alertLead.company, "testonlyvalue"]) {
    assert.ok(!log.includes(secret), `السجل يكشف «${secret}»`);
  }
});

test("الحقل غير المُجاب عنه يُعلَن «لم يُحدَّد» ولا يُحذف من البريد", () => {
  const { text } = buildLeadAlert({ ...alertLead, dailyVolume: "", platform: "", coverageArea: "" }, "home");

  // الصمت في بريد مبيعات يُقرأ خطأً كإغفال من النظام بدل اختيار من العميل.
  assert.equal((text.match(/لم يُحدَّد/g) ?? []).length, 3, "الحقول غير المُجاب عنها يجب أن تُعلَن الثلاثة");
  for (const label of ["حجم الطلبات", "المنصة", "نطاق التغطية"]) {
    assert.ok(text.includes(label), `بريد التنبيه بلا سطر «${label}»`);
  }
});

/** الرسالة كما تخرج على السلك: المكتبة هي من يبني الترويسات، فالفحص على ناتجها. */
test("لا يستطيع الزائر إضافة ترويسة أو مستقبِل إلى الرسالة", async () => {
  const mail = buildLeadAlert(
    {
      ...alertLead,
      name: "زائر\r\nBcc: victim@example.com",
      company: "متجر\r\nBcc: victim@example.com\r\n\r\nنص مزور",
      message: "سطر\r\n.\r\nRCPT TO:<victim@example.com>",
    },
    "home",
  );
  const { envelope, message } = await createTransport({ streamTransport: true, buffer: true }).sendMail(mail);
  assert.deepEqual(envelope, { from: "hello@qbl.sa", to: ["hello@qbl.sa"] });

  const head = String(message).split(/\r?\n\r?\n/)[0];
  const names = head.split(/\r?\n/).filter((line) => /^[A-Za-z-]+:/.test(line)).map((line) => line.split(":")[0].toLowerCase());
  for (const name of ["bcc", "cc"]) assert.ok(!names.includes(name), `ترويسة ${name} مزروعة`);
  assert.equal(names.filter((name) => name === "to").length, 1);
  assert.equal(names.filter((name) => name === "subject").length, 1);
});

test("ترتيب الطلب في ساعته يُحسب حتى لحظته، ويميّز الجوال نفسه", async () => {
  delete process.env.DATABASE_URL;
  setNodeEnv("development");

  const first = await saveLead(lead);
  await new Promise((resolve) => setTimeout(resolve, 5));
  await saveLead({ ...lead, phone: "0500000000" });
  await new Promise((resolve) => setTimeout(resolve, 5));
  const last = await saveLead(lead);
  // لحظة رأس الساعة نفسها تفصل الطلبات بين ساعتين: يُتجاوز الفحص ولا يُكذب.
  if (first.createdAt.slice(0, 13) !== last.createdAt.slice(0, 13)) return;

  assert.deepEqual(await countLeadsThisHour(first), { samePhone: 1, total: 1 });
  assert.deepEqual(await countLeadsThisHour(last), { samePhone: 2, total: 3 });
});

test("وقف التكرار لا يكون صامتاً: إشعار عند الحد ثم سكوت", () => {
  assert.equal(alertDecision({ samePhone: 1, total: 1 }), "ALERT");
  assert.equal(alertDecision({ samePhone: 3, total: 30 }), "ALERT");
  assert.equal(alertDecision({ samePhone: 4, total: 4 }), "QUIET");
  assert.equal(alertDecision({ samePhone: 1, total: 31 }), "LIMIT_NOTICE");
  assert.equal(alertDecision({ samePhone: 31, total: 31 }), "LIMIT_NOTICE");
  assert.equal(alertDecision({ samePhone: 1, total: 34 }), "QUIET");
});

test("إشعار الحد بلا بيانات زوار وإلى hello@ وحده", async () => {
  process.env.ZOHO_SMTP_PASSWORD = "test only value";
  const sent: { to: string; replyTo?: string; text: string }[] = [];
  await notifyAlertLimit(30, async (mail) => void sent.push(mail));
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "hello@qbl.sa");
  assert.ok(!("replyTo" in sent[0]));
  assert.ok(sent[0].text.includes("العملاء المحتملون"));
});

test("محارف قلب الاتجاه لا تصل البريد", () => {
  const { text, subject } = buildLeadAlert({ ...alertLead, company: "متجر\u202eabc\u2066", message: "نص\u202e مقلوب\r\nسطر ثان" }, "home");
  assert.ok(!/[\u202a-\u202e\u2066-\u2069\r]/.test(text + subject));
  assert.match(text, /مقلوب\nسطر ثان$/);
});

test("الحفظ يسبق التنبيه، والتنبيه بعد رد الزائر، والمساران يمران من باب واحد", () => {
  const source = readFileSync(new URL("../lib/lead-intake.ts", import.meta.url), "utf8");
  const [saved, deferred, sent] = ["await saveLead(", "after(async", "await notifyNewLead("].map((text) => source.indexOf(text));
  assert.ok(saved > 0 && saved < deferred && deferred < sent, "ترتيب الحفظ ثم التأجيل ثم التنبيه انكسر");

  for (const file of ["lib/actions.ts", "app/api/quote/route.ts"]) {
    const caller = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    assert.match(caller, /await receiveLead\(/, `${file} لا يمر من الاستلام الموحد`);
    assert.match(caller, /acquireRatePermit\(`quote:ip:/, `${file} بلا حدّ معدل`);
    assert.ok(!/persist[^`]*",\s*error/.test(caller), `${file} يسجّل الخطأ كاملاً وفيه بيانات الزائر`);
  }
});

test("الصفحة المرسلة من المتصفح لا يُقبل منها إلا المعروف", () => {
  assert.equal(parseLeadSource("home"), "home");
  assert.equal(parseLeadSource("quote"), "quote");
  for (const value of [undefined, null, "", "admin", "home\nBcc: x", "__proto__"]) assert.equal(parseLeadSource(value), "unknown");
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

  const minimal = { ...lead, company: "", email: "", message: "", dailyVolume: "", platform: "", coverageArea: "" };
  const saved = await saveLead(minimal);
  const [row] = await listLeads();
  assert.equal(row.phone, lead.phone);
  assert.equal(row.company, "");

  const mail = buildLeadAlert(saved, "home");
  assert.ok(!("replyTo" in mail), "عنوان رد فارغ يجعل الخادم يرفض البريد");
  assert.equal(mail.subject, `طلب عرض سعر — ${lead.name}`);
  assert.match(mail.text, /^المنشأة: لم يُكتب$/m);
  assert.match(mail.text, /^البريد: لم يُكتب$/m);
});
