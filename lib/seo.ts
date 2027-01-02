// أساس الاكتشاف: عنوان الموقع المطلق، وبنّاء metadata موحّد لكل صفحة عامة.
// الهدف أن يكون لكل صفحة عنوان ووصف و canonical فريد — الصفحات التي ترث ميتا
// الجذر تتنافس على نفس العنوان في نتائج البحث وتضيع جميعاً.

import type { Metadata } from "next";

export const SITE_URL = "https://qbl.sa";

export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}

/**
 * صورة المشاركة. تُذكر صراحة في كل صفحة لأن pageMetadata يبني كائن openGraph
 * كاملاً، و Next لا يدمج صورة الملف الاصطلاحي في كائن مُصرَّح به — فبدون هذا
 * السطر تبقى الصورة على الجذر وحده، وكل صفحة أخرى تُشارَك بلا صورة.
 */
export const OG_IMAGE = {
  url: absoluteUrl("/opengraph-image"),
  width: 1200,
  height: 630,
  alt: "قدّام بابك للخدمات اللوجستية — توصيل طلبات المتاجر داخل الرياض",
} as const;

/** الرئيسية العربية ومقابلها الإنجليزي — كل صفحة منهما تعلن الأخرى. */
export const HOME_LANGUAGES: Record<string, string> = {
  "ar-SA": absoluteUrl("/"),
  en: absoluteUrl("/en"),
  "x-default": absoluteUrl("/"),
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  locale?: "ar_SA" | "en_US";
  noIndex?: boolean;
  /**
   * للصفحات التي لها مقابل حقيقي بلغة أخرى فقط — اليوم الرئيسية و /en. كتابة
   * alternates هنا تستبدل ما في الجذر كاملاً ولا تدمجه، فكانت الصفحتان الوحيدتان
   * المعنيّتان بـ hreflang هما اللتان تفقدانه.
   */
  languages?: Record<string, string>;
};

export function pageMetadata({
  title,
  description,
  path,
  locale = "ar_SA",
  noIndex = false,
  languages,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      type: "website",
      siteName: "قدّام بابك للخدمات اللوجستية",
      locale,
      url,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/**
 * تاريخ آخر مراجعة فعلية للنصوص. كان sitemap يكتب وقت البناء لكل صفحة، فيعلن
 * تغييراً لم يحدث مع كل نشر، ومحرك البحث يتوقف عن تصديق الحقل كله. يُرفع هنا
 * يدوياً عند تغيير محتوى حقيقي، والصفحة التي لم تُراجَع تُترك بلا تاريخ.
 */
const CONTENT_REVISION = "2027-01-01";

export type PublicRoute = {
  path: string;
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly";
  lastModified?: string;
};

/** الصفحات العامة القابلة للأرشفة — مصدر واحد يغذّي sitemap ويُختبر ضد المسارات الخاصة. */
export const PUBLIC_ROUTES: PublicRoute[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", lastModified: CONTENT_REVISION },
  { path: "/services", priority: 0.9, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/services/store-delivery", priority: 0.9, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/services/chilled-delivery", priority: 0.9, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/services/zid-delivery", priority: 0.9, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/services/beauty-shield", priority: 0.9, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/services/store-development", priority: 0.8, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/sectors", priority: 0.8, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/sectors/sweets", priority: 0.8, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/quote", priority: 0.9, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/faq", priority: 0.8, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/about", priority: 0.7, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/company-profile", priority: 0.6, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/why-us", priority: 0.6, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/fleet-tech", priority: 0.6, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/compliance", priority: 0.6, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/sla", priority: 0.6, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/case-studies", priority: 0.5, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/cold-chain-system", priority: 0.4, changeFrequency: "monthly" },
  { path: "/track", priority: 0.5, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
  { path: "/privacy", priority: 0.3, changeFrequency: "monthly", lastModified: "2027-01-02" },
  { path: "/en", priority: 0.5, changeFrequency: "monthly", lastModified: CONTENT_REVISION },
];

/** مسارات لا تُؤرشف: بيانات عملاء، أو واجهات داخلية، أو مراجع تصميمية. */
export const PRIVATE_PATH_PREFIXES = [
  "/api/",
  "/admin",
  "/ops",
  "/courier",
  "/track/",
  "/login",
  "/offline",
  "/brand",
  "/cold-chain-system/client-dashboard",
  "/cold-chain-system/operations-dashboard",
  "/cold-chain-system/driver-app",
];
