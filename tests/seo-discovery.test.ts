import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { HOME_LANGUAGES, PRIVATE_PATH_PREFIXES, PUBLIC_ROUTES, absoluteUrl, pageMetadata } from "@/lib/seo";
import {
  beautyShieldSchema,
  companyProfileSchema,
  contactSchema,
  homeSchema,
  organizationSchema,
} from "@/lib/structured-data";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("خريطة الموقع لا تسرّب أي مسار خاص", () => {
  for (const route of PUBLIC_ROUTES) {
    for (const prefix of PRIVATE_PATH_PREFIXES) {
      assert.ok(
        !route.path.startsWith(prefix),
        `المسار العام ${route.path} يطابق البادئة الخاصة ${prefix}`,
      );
    }
  }
  const paths = PUBLIC_ROUTES.map((r) => r.path);
  assert.equal(new Set(paths).size, paths.length, "تكرار في مسارات الخريطة");
});

test("robots يمنع مسارات بيانات العملاء والواجهات الداخلية", () => {
  const source = read("app/robots.ts");
  for (const blocked of ["/api/", "/admin", "/ops", "/courier", "/track/", "/login"]) {
    assert.ok(source.includes(`"${blocked}"`), `robots لا يمنع ${blocked}`);
  }
  assert.match(source, /sitemap:/);
});

test("كل صفحة عامة تُصدّر metadata خاصة بها", () => {
  const files: Record<string, string> = {
    "/": "app/page.tsx",
    "/about": "app/(marketing)/about/page.tsx",
    "/services": "app/(marketing)/services/page.tsx",
    "/services/beauty-shield": "app/(marketing)/services/beauty-shield/page.tsx",
    "/cold-chain-system": "app/(marketing)/cold-chain-system/page.tsx",
    "/services/store-delivery": "app/(marketing)/services/store-delivery/page.tsx",
    "/services/chilled-delivery": "app/(marketing)/services/chilled-delivery/page.tsx",
    "/services/zid-delivery": "app/(marketing)/services/zid-delivery/page.tsx",
    "/services/store-development": "app/(marketing)/services/store-development/page.tsx",
    "/faq": "app/(marketing)/faq/page.tsx",
    "/sectors": "app/(marketing)/sectors/page.tsx",
    "/sectors/sweets": "app/(marketing)/sectors/sweets/page.tsx",
    "/quote": "app/(marketing)/quote/page.tsx",
    "/contact": "app/(marketing)/contact/page.tsx",
    "/about-company": "app/(marketing)/company-profile/page.tsx",
    "/why-us": "app/(marketing)/why-us/page.tsx",
    "/fleet-tech": "app/(marketing)/fleet-tech/page.tsx",
    "/compliance": "app/(marketing)/compliance/page.tsx",
    "/sla": "app/(marketing)/sla/page.tsx",
    "/case-studies": "app/(marketing)/case-studies/page.tsx",
    "/privacy": "app/(marketing)/privacy/page.tsx",
    "/en": "app/(marketing)/en/page.tsx",
    // الـ layout وحده يحمل ميتا التتبع.
    "/track": "app/(marketing)/track/layout.tsx",
  };
  for (const [route, file] of Object.entries(files)) {
    assert.match(read(file), /export const metadata/, `${route} بلا metadata`);
  }
});

test("الجذر يضبط metadataBase و hreflang", () => {
  const source = read("app/layout.tsx");
  assert.match(source, /metadataBase: new URL\(SITE_URL\)/);
  assert.match(source, /"ar-SA"/);
  assert.match(source, /"x-default"/);
});

test("pageMetadata يبني canonical مطلقاً و Open Graph متطابقاً", () => {
  const meta = pageMetadata({ title: "عنوان", description: "وصف", path: "/quote" });
  assert.equal(meta.alternates?.canonical, "https://qbl.sa/quote");
  assert.equal(absoluteUrl("/quote"), "https://qbl.sa/quote");
  const og = meta.openGraph as { title?: string; url?: string };
  assert.equal(og.title, "عنوان");
  assert.equal(og.url, "https://qbl.sa/quote");
});

test("السكيما لا تحمل أي ادعاء ممنوع ولا رقماً خارج السجل", () => {
  const serialized = JSON.stringify([
    homeSchema,
    companyProfileSchema,
    contactSchema,
    beautyShieldSchema,
    organizationSchema,
  ]);
  for (const forbidden of [
    "aggregateRating",
    "ratingValue",
    "reviewCount",
    "priceRange",
    "offers",
    "numberOfEmployees",
    "award",
    "certification",
  ]) {
    assert.ok(!serialized.includes(forbidden), `السكيما تحتوي حقلاً ممنوعاً: ${forbidden}`);
  }
  assert.ok(serialized.includes("1010985560"), "السجل التجاري مفقود من السكيما");
  assert.ok(serialized.includes("الرياض"), "نطاق الخدمة مفقود");
});

test("ترويسات الأمان لا تكسر الخريطة ولا تتبع المندوب", () => {
  const source = read("next.config.ts");
  assert.match(source, /geolocation=\(self\)/, "حجب geolocation يعطّل تتبع المندوب");
  assert.match(source, /strict-origin-when-cross-origin/, "no-referrer يعطّل مفتاح الخرائط المقيّد بالمرجع");
  assert.ok(!source.includes("Cross-Origin-Embedder-Policy"), "COEP يكسر خرائط قوقل");
  assert.match(source, /maps\.googleapis\.com/);
  assert.match(source, /maps\.gstatic\.com/, "غياب gstatic يكسر تحميل الخريطة بصمت");
  assert.match(source, /X-Content-Type-Options/);
  assert.match(source, /X-Robots-Tag/);
  assert.match(source, /process\.env\.NODE_ENV !== "production"/, "الترويسات يجب أن تُعطَّل في التطوير");
  // الإنفاذ صار الافتراض بعد فحص بناء إنتاجي محلياً. يبقى شرطان: مخرج تراجع
  // بمتغيّر بيئة بلا تعديل كود، و/track تقريرياً حتى تُفحص الخريطة بمفتاح الإنتاج.
  assert.match(source, /CSP_MODE === "report-only"/, "يجب أن يبقى مخرج تراجع بمتغيّر بيئة");
  assert.match(source, /Content-Security-Policy-Report-Only/, "/track يجب أن يبقى تقريرياً");
});

/**
 * قاعدة robots بادئة لا مطابقة تامة: "/t" كانت تحجب /track، وهي معلنة في خريطة
 * الموقع. الفحص على ما يقرؤه الزاحف فعلاً، لا على نص الملف.
 */
test("robots لا يحجب أي صفحة معلنة في خريطة الموقع", () => {
  const { rules } = robots();
  const disallow = [rules].flat().flatMap((rule) => [rule.disallow ?? []].flat());
  const blocked = PUBLIC_ROUTES.flatMap(({ path }) =>
    disallow.filter((rule) => path.startsWith(rule)).map((rule) => `${path} ← ${rule}`),
  );
  assert.deepEqual(blocked, []);
});

test("ترويسة noindex تخص روابط التتبع الموقّعة لا صفحة التتبع العامة", () => {
  const source = read("next.config.ts");
  assert.ok(source.includes('source: "/track/:token+"'), "روابط التتبع الموقّعة بلا noindex");
  assert.ok(!source.includes('source: "/track/:token*"'), "النجمة تطابق /track نفسها");
});

test("الرئيسية و /en تتبادلان hreflang، وبقية الصفحات لا تدّعي ترجمة", () => {
  const withLanguages = pageMetadata({ title: "ع", description: "و", path: "/", languages: HOME_LANGUAGES });
  assert.deepEqual(withLanguages.alternates?.languages, HOME_LANGUAGES);
  assert.equal(pageMetadata({ title: "ع", description: "و", path: "/quote" }).alternates?.languages, undefined);
  for (const file of ["app/page.tsx", "app/(marketing)/en/page.tsx"]) {
    assert.match(read(file), /languages: HOME_LANGUAGES/, `${file} بلا hreflang`);
  }
});

test("خريطة الموقع لا تعلن وقت البناء تاريخاً للتعديل", () => {
  const home = sitemap().find((entry) => entry.url === "https://qbl.sa/");
  assert.match(String(home?.lastModified), /^\d{4}-\d{2}-\d{2}$/);
});
