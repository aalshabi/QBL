import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { leadSchema } from "@/lib/lead-schema";
import { marketingNav } from "@/lib/company";

/**
 * سطح التحويل: الطريق من الزائر إلى طلب عرض السعر.
 * كان زر الطلب داخل كتلة `hidden lg:flex`، فيغيب عن كل شاشة أصغر من 1024px —
 * أي عن أغلب الزوار — والهدف التجاري الأول للموقع لا يُخفى خلف قائمة.
 */

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (path: string) => readFileSync(join(root, path), "utf8");

test("زر طلب عرض السعر ظاهر على الجوال لا خلف القائمة", () => {
  const source = read("components/site-header.tsx");
  const mobileBlock = source.slice(source.indexOf("lg:hidden"));

  assert.ok(mobileBlock.includes('href="/quote"'), "الكتلة الظاهرة على الجوال بلا رابط طلب السعر");
  assert.ok(
    mobileBlock.indexOf('href="/quote"') < mobileBlock.indexOf("SheetTrigger"),
    "الزر يجب أن يسبق زر القائمة لا أن يكون داخلها",
  );
});

test("لا يوجد رابط طلب سعر محبوس في كتلة سطح المكتب وحدها", () => {
  const source = read("components/site-header.tsx");
  const desktopOnly = source.match(/hidden[^"]*lg:flex[^"]*"[\s\S]*?<\/div>/);
  assert.ok(desktopOnly, "لم يُعثر على كتلة سطح المكتب");
  // مسموح أن تحمل نسخة سطح المكتب الزر، بشرط وجود نسخة الجوال أيضاً.
  assert.ok(source.includes("lg:hidden"), "لا توجد نسخة للجوال إطلاقاً");
});

/** تسمية واحدة للإجراء الأساسي: التنوع يُضعف التعرّف ويُفقد الزخم. */
function collectTsx(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(join(root, dir))) {
    const rel = join(dir, entry);
    if (entry === "generated" || entry === "node_modules") continue;
    if (statSync(join(root, rel)).isDirectory()) collectTsx(rel, acc);
    else if (/\.tsx$/.test(entry)) acc.push(rel);
  }
  return acc;
}

test("كل زر يقود إلى /quote يحمل التسمية نفسها", () => {
  const allowed = new Set(["اطلب عرض سعر", "عرض سعر", "أرسل طلب عرض السعر"]);
  const offenders: string[] = [];

  for (const file of [...collectTsx("app"), ...collectTsx("components")]) {
    const source = read(file);
    for (const match of source.matchAll(/href="\/quote[^"]*"[\s\S]{0,220}?<\/Link>/g)) {
      const label = match[0]
        .replace(/<[^>]*>/g, " ")
        .replace(/\{[^}]*\}/g, " ")
        .replace(/href="[^"]*"/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (!label) continue;
      if (![...allowed].some((text) => label.includes(text))) offenders.push(`${file}: "${label}"`);
    }
  }

  assert.deepEqual(offenders, [], `تسميات مختلفة لنفس الإجراء:\n${offenders.join("\n")}`);
});

test("الاسم والجوال يكفيان — الباقي يُخزَّن نصاً فارغاً", () => {
  // النموذج يرسل الحقل المتروك ""، والمسار العام قد لا يرسله أصلاً. كلاهما يمر.
  for (const extra of [{}, { company: "", email: "", message: "" }]) {
    const parsed = leadSchema.safeParse({ name: "عبدالله", phone: "0550000000", ...extra });
    assert.equal(parsed.success, true, "الطلب بالاسم والجوال وحدهما يجب أن يُقبل");
    if (!parsed.success) continue;
    for (const key of ["company", "email", "message"] as const) {
      assert.equal(parsed.data[key], "", `${key}: الغياب يُخزَّن نصاً فارغاً لا null`);
    }
  }
});

test("البريد اختياري، والمكتوب خطأً يُعاد للتصحيح", () => {
  const base = { name: "عبدالله", phone: "0550000000" };
  assert.equal(leadSchema.safeParse({ ...base, email: "ops@example.com" }).success, true);
  assert.equal(leadSchema.safeParse({ ...base, email: "ops@" }).success, false);
});

test("الجوال السعودي يُقبل بصيغه الشائعة ويُخزَّن بصيغة واحدة", () => {
  for (const phone of ["0550000000", "٠٥٥٠٠٠٠٠٠٠", "055 000 0000", "+966550000000", "00966 55-000-0000", "9660550000000", "550000000"]) {
    const parsed = leadSchema.safeParse({ name: "عبدالله", phone });
    assert.equal(parsed.success && parsed.data.phone, "0550000000", `رُفض ${phone}`);
  }
  for (const phone of ["", "055", "05500000001", "0112345678", "+201001234567", "abc0550000000"]) {
    assert.equal(leadSchema.safeParse({ name: "عبدالله", phone }).success, false, `قُبل ${phone}`);
  }
});

test("النموذج يشترط الاسم والجوال وحدهما", () => {
  const inputs = [...read("components/marketing/quote-form.tsx").matchAll(/<(?:Input|Textarea|select)\b[^>]*>/g)].map((m) => m[0]);
  const required = inputs.filter((tag) => /\srequired\b/.test(tag)).map((tag) => /name="(\w+)"/.exec(tag)?.[1]);
  assert.deepEqual(required, ["name", "phone"]);
});

test("الاسم والجوال يبقيان إلزاميين", () => {
  for (const missing of ["name", "phone"]) {
    const payload: Record<string, string> = {
      name: "عبدالله",
      company: "علامة تجميل",
      email: "ops@example.com",
      phone: "0550000000",
    };
    delete payload[missing];
    assert.equal(leadSchema.safeParse(payload).success, false, `${missing} يجب أن يبقى إلزامياً`);
  }
});

test("مخطط الطلب مصدر واحد يقرأ منه النموذج والمسار", () => {
  for (const file of ["lib/actions.ts", "app/api/quote/route.ts"]) {
    const source = read(file);
    assert.match(source, /from "@\/lib\/lead-schema"/, `${file} يعرّف مخططه بنفسه`);
    assert.ok(!/z\.object\(/.test(source), `${file} ما زال يحمل مخططاً مكرراً`);
  }
});

test("شارة الصدر عربية — أول ما تقع عليه العين يخاطب جمهور الموقع", () => {
  const source = read("app/page.tsx");
  assert.ok(!source.includes("Last-Mile Cold Chain · Riyadh"), "الشارة ما زالت إنجليزية");
  assert.match(source, /توصيل مبرّد وجاف · داخل الرياض/);
});

test("أي عنصر لاتيني خالص في القائمة موسوم لخط الهوية اللاتيني", () => {
  // القائمة المختصرة قد تخلو من عنصر لاتيني خالص — وهذا مقبول. الثابت هنا:
  // أي عنصر نصّه لاتيني بالكامل يجب أن يحمل latin:true (فخط اللاتيني لا يُطبّق
  // على نص مختلط مثل «عن QBL»)، والهيدر يطبّق الصنف فعلاً.
  const latin = marketingNav.filter((item) => /^[A-Za-z][A-Za-z\s]*$/.test(item.label));
  for (const item of latin) {
    assert.equal(item.latin, true, `${item.label} بلا وسم لاتيني`);
  }
  assert.match(read("components/site-header.tsx"), /item\.latin && "font-latin"/);
});

test("مصدر تنقل واحد — لا قائمة ثانية تناقض المعروضة", () => {
  assert.ok(!read("lib/site.ts").includes("NAV_ITEMS"), "عادت قائمة تنقل ثانية غير مستخدمة");
});

/**
 * الرئيسية صفحة هبوط: النموذج فيها لا خلف رابط، وواتساب مخرج ثانٍ بالرقم المعتمد.
 * كان الطلب يحتاج انتقالاً إلى /quote، ولم يكن في الرئيسية كلها رابط واتساب.
 */
test("الرئيسية تحمل نموذج الطلب نفسه ومرساة تصل إليه كل أزرارها", () => {
  const source = read("app/page.tsx");
  assert.match(source, /<QuoteForm short \/>/);
  assert.match(source, /id="quote"/);
  for (const file of ["app/page.tsx", "components/marketing/landing-header.tsx"]) {
    assert.match(read(file), /href="#quote"/, `${file} بلا رابط إلى النموذج`);
  }
  assert.match(source, /whatsappLink\(LANDING_WHATSAPP_MESSAGE\)/, "الرئيسية بلا واتساب");
});

test("من يدخل الرئيسية ليتتبع شحنته يجد الرابط في رأسها", () => {
  assert.match(read("components/marketing/landing-header.tsx"), /href="\/track"/);
});
