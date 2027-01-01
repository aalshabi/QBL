import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

/**
 * حارس بوابة الادعاءات على المحتوى المنشور.
 * عدد الأسطول ادعاء ممنوع: يتحول عند أول نزاع إلى التزام مكتوب بسعة تشغيلية،
 * ويتغير العدد أسرع مما يُحدَّث الموقع. حُذف من المحتوى، وهذا الاختبار يمنع عودته.
 */

const root = fileURLToPath(new URL("../", import.meta.url));

function collect(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(join(root, dir))) {
    const rel = join(dir, entry);
    if (entry === "generated" || entry === "node_modules") continue;
    if (statSync(join(root, rel)).isDirectory()) collect(rel, acc);
    else if (/\.(ts|tsx)$/.test(entry)) acc.push(rel);
  }
  return acc;
}

// أسطح يراها العميل فقط. لوحات التشغيل مستثناة عمداً: قراءة حرارة فعلية على
// شاشة عمليات بيانات تشغيلية، لا ادعاء تسويقي.
const CUSTOMER_FACING = [
  "app/page.tsx",
  ...collect("app/(marketing)"),
  "lib/company.ts",
  "lib/site.ts",
  "lib/contact.ts",
  "lib/faq.ts",
  "lib/landing.ts",
  "lib/structured-data.ts",
  ...collect("components/marketing"),
];

const FLEET_COUNT_PATTERNS: { pattern: RegExp; label: string }[] = [
  { pattern: /أسطول\s+حديث/, label: "وصف حجم الأسطول" },
  { pattern: /سعة\s+أسطول/, label: "سعة الأسطول كرقم" },
  { pattern: /\d+\s*[-–]\s*\d+\s*فان/, label: "عدد المركبات" },
  { pattern: /\d+\s*(مركبة|مركبات|سائق|سائقين|مندوب)\s/, label: "عدد المركبات أو السائقين" },
];

const GUARANTEE_PATTERNS: { pattern: RegExp; label: string }[] = [
  { pattern: /\b0\s*إلى\s*\+?\s*5\b/, label: "نطاق حرارة مضمون" },
  { pattern: /حتى\s*[-−–]\s*18/, label: "درجة تجميد مضمونة" },
  { pattern: /نضمن/, label: "صيغة ضمان نتيجة" },
];

/**
 * الامتثال التنظيمي. "تشغيل متوافق مع متطلبات SFDA وHACCP" كان مدرجاً بين عوامل
 * التميّز: صيغة تُقرأ كاعتماد جهة رقابية، ولا سند لها. الصيغة المقبولة الوحيدة هي
 * ما في صفحة الالتزام: إرشادات كمرجع عمل، مع نفي صريح لادعاء الشهادات.
 */
const CERTIFICATION_PATTERNS: { pattern: RegExp; label: string }[] = [
  { pattern: /متوافق\s+مع\s+متطلبات/, label: "ادعاء امتثال تنظيمي" },
  { pattern: /حاصل(ون|ة)?\s+على\s+شهادة/, label: "ادعاء حيازة شهادة" },
  { pattern: /معتمد(ة|ون)?\s+من\s+(SFDA|هيئة|الهيئة)/, label: "ادعاء اعتماد جهة تنظيمية" },
  { pattern: /مرخّ?ص\s+من\s/, label: "ادعاء ترخيص" },
];

/**
 * نطاق الخدمة. الأغذية الطازجة، المجمدات، الصيدليات، والمطاعم قطاعات أُخرجت من
 * النطاق: لا سند ترخيص لتوصيل دوائي، والنطاق المعتمد هو التجميل والعناية والعطور
 * ومراكز الفلفلمنت (lib/company.ts → sectors). الادعاء عاد سابقاً من الباب
 * الخلفي عبر وصف صفحة ونسخة /en، فالأنماط هنا تطابق الجذر لا الكلمة المعرّفة
 * حتى لا تتجاوزها السوابق («للصيدليات»، «وصيدليات»).
 */
const OUT_OF_SCOPE_SECTOR_PATTERNS: { pattern: RegExp; label: string }[] = [
  { pattern: /صيدل/, label: "قطاع الصيدليات" },
  { pattern: /مستوصف/, label: "قطاع المستوصفات" },
  { pattern: /دوائي/, label: "التوصيل الدوائي" },
  { pattern: /أغذية|الغذاء/, label: "قطاع الأغذية" },
  { pattern: /طازج/, label: "الأغذية الطازجة" },
  { pattern: /ألبان/, label: "الألبان" },
  { pattern: /مجمّ?دات|المنتجات\s+المجمّ?دة/, label: "المجمدات كخدمة" },
  { pattern: /مطاعم|كافيه/, label: "قطاع المطاعم والكافيهات" },
  { pattern: /\bpharmac/i, label: "pharmacy sector" },
  { pattern: /\bfresh\s+food\b/i, label: "fresh food sector" },
  { pattern: /\bdairy\b/i, label: "dairy sector" },
  { pattern: /\bfrozen\s+(product|item|good)/i, label: "frozen goods as a service" },
  { pattern: /\brestaurant/i, label: "restaurant sector" },
];

/**
 * شاشات /cold-chain-system عرض توضيحي للنظام التشغيلي: أسماء وهمية ومناطق حرارة
 * من نموذج البيانات، مُخرجة عمداً من رحلة العميل وصفحاتها الفرعية غير مؤرشفة
 * (lib/seo.ts → PRIVATE_PATH_PREFIXES). ليست ادعاء قطاع، فتُستثنى من هذا الفحص وحده.
 */
const DEMO_PREFIX = "app/(marketing)/cold-chain-system";

const SUPERLATIVE_PATTERNS: { pattern: RegExp; label: string }[] = [
  { pattern: /الخيار\s+الأول/, label: "صفة تفضيل" },
  { pattern: /الأفضل\s+في/, label: "صفة تفضيل" },
  { pattern: /الأرخص/, label: "ادعاء سعر مقارن" },
  { pattern: /الرائد|الرائدة/, label: "صفة تفضيل" },
  { pattern: /الأولى\s+في\s+المملكة/, label: "صفة تفضيل" },
];

function scan(groups: { pattern: RegExp; label: string }[]): string[] {
  const hits: string[] = [];
  for (const file of CUSTOMER_FACING) {
    let source: string;
    try {
      source = readFileSync(join(root, file), "utf8");
    } catch {
      continue;
    }
    for (const { pattern, label } of groups) {
      const match = source.match(pattern);
      if (match) hits.push(`${file}: ${label} → "${match[0].trim()}"`);
    }
  }
  return hits;
}

test("لا ضمان لدرجة حرارة في أي محتوى يراه العميل — الوعد إجراء لا نتيجة", () => {
  assert.deepEqual(scan(GUARANTEE_PATTERNS), [], "ادعاء ضمان حراري عاد إلى المحتوى");
});

test("لا صفة تفضيل غير قابلة للإثبات", () => {
  assert.deepEqual(scan(SUPERLATIVE_PATTERNS), [], "صفة تفضيل عادت إلى المحتوى");
});

test("لا ادعاء عن حجم الأسطول أو عدد السائقين في أي محتوى يراه العميل", () => {
  const hits: string[] = [];

  for (const file of CUSTOMER_FACING) {
    let source: string;
    try {
      source = readFileSync(join(root, file), "utf8");
    } catch {
      continue;
    }
    for (const { pattern, label } of FLEET_COUNT_PATTERNS) {
      const match = source.match(pattern);
      if (match) hits.push(`${file}: ${label} → "${match[0].trim()}"`);
    }
  }

  assert.deepEqual(hits, [], `ادعاءات ممنوعة عادت إلى المحتوى:\n${hits.join("\n")}`);
});

/**
 * نطاق التواصل. كان lib/company.ts يحمل qdl.sa — بقايا التسمية القديمة — بينما
 * lib/site.ts على qbl.sa، فظهر في تذييل الموقع بريد بنطاق قد لا يستقبل. الآن
 * الملفان يقرآن من lib/contact.ts، وهذا الاختبار يمنع عودة الانحراف.
 * ملاحظة: lib/prisma.ts يذكر qdl كاسم قاعدة بيانات محلية، لا كنطاق — ولذلك يُستثنى.
 */
test("لا نطاق بريد قديم في أي محتوى يراه العميل", () => {
  const hits = scan([{ pattern: /@qdl\.sa/, label: "نطاق بريد قديم" }, { pattern: /"qdl\.sa"/, label: "نطاق موقع قديم" }]);
  assert.deepEqual(hits, [], "عاد نطاق qdl.sa إلى المحتوى");
});

/**
 * ادعاءات كانت منشورة أو يسهل أن تتسلل مع نص جديد: الربط مع سلة لم يُطلق، وزمن
 * تحديث الموقع لم يُقَس، وقراءة الحرارة للمركبة لا لكل طلب. والترخيص والأسعار لا
 * يُنشران إلا بقرار صريح من المالك.
 */
test("لا يعود ادعاء سُحب من الموقع", () => {
  assert.deepEqual(
    scan([
      { pattern: /متاجر\s+سلّ?ة\s+وزد/, label: "الربط مع سلة كخدمة قائمة" },
      { pattern: /10\s*[-–]\s*15\s*ث/, label: "زمن تحديث الموقع" },
      { pattern: /(سجل|بصمة)\s+حرار(ة|ية)\s+لكل\s+طلب/, label: "حرارة لكل طلب" },
      { pattern: /مرخّ?صون|ترخيص\s+(الهيئة|نقل)/, label: "ادعاء ترخيص" },
      { pattern: /\d+\s*(ريال|ر\.س|SAR)/, label: "سعر منشور" },
    ]),
    [],
    "ادعاء مسحوب عاد إلى المحتوى",
  );
});

test("عناوين الشركة تقرأ من مصدر واحد", () => {
  const source = readFileSync(join(root, "lib/company.ts"), "utf8");
  assert.match(source, /CONTACT_EMAILS/, "company.ts يجب أن يقرأ العناوين من lib/contact.ts");
  assert.doesNotMatch(source, /@q[bd]l\.sa"/, "لا عناوين مكتوبة يدوياً في company.ts");
});

test("لا ادعاء امتثال أو شهادة تنظيمية بلا سند", () => {
  assert.deepEqual(scan(CERTIFICATION_PATTERNS), [], "ادعاء امتثال عاد إلى المحتوى");
});

test("صفحة الالتزام تحتفظ بنفي ادعاء الشهادات", () => {
  const source = readFileSync(join(root, "app/(marketing)/compliance/page.tsx"), "utf8");
  assert.match(source, /لا ندّعي شهادات غير مذكورة/, "نفي ادعاء الشهادات حُذف من صفحة الالتزام");
});

test("لا قطاع خارج النطاق في أي محتوى يراه العميل", () => {
  const hits: string[] = [];

  for (const file of CUSTOMER_FACING) {
    if (file.startsWith(DEMO_PREFIX)) continue;
    let source: string;
    try {
      source = readFileSync(join(root, file), "utf8");
    } catch {
      continue;
    }
    for (const { pattern, label } of OUT_OF_SCOPE_SECTOR_PATTERNS) {
      const match = source.match(pattern);
      if (match) hits.push(`${file}: ${label} → "${match[0].trim()}"`);
    }
  }

  assert.deepEqual(hits, [], `قطاع خارج النطاق عاد إلى المحتوى:\n${hits.join("\n")}`);
});

test("النطاق المعتمد ما زال معلناً في القطاعات", () => {
  const source = readFileSync(join(root, "lib/company.ts"), "utf8");
  for (const sector of ["الفلفلمنت", "التجميل", "العطور", "Beauty"]) {
    assert.ok(source.includes(sector), `النطاق المعتمد فقد ${sector}`);
  }
});
