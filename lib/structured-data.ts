// الحقائق المعتمدة فقط — المصدر lib/site.ts و lib/contact.ts. لا رقم خارجها.

import { CONTACT_EMAILS, CONTACT_PHONE } from "@/lib/contact";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "طريق أبو عبيدة عامر بن الجراح، 4480",
  addressLocality: "الرياض",
  postalCode: "14256",
  addressCountry: "SA",
};

const AREA_SERVED = { "@type": "City", name: "الرياض" };

const IDENTIFIERS = [
  { "@type": "PropertyValue", name: "السجل التجاري", value: "1010985560" },
  { "@type": "PropertyValue", name: "الرقم الموحد", value: "7038401902" },
];

export const organizationSchema = {
  // LocalBusiness نوع فرعي من Organization، ويعلن العنوان ونطاق الخدمة لنشاط محلي.
  // ساعات العمل غائبة عمداً: لا مصدر معتمداً لها بعد.
  "@type": "LocalBusiness",
  "@id": ORGANIZATION_ID,
  name: "قدّام بابك للخدمات اللوجستية",
  legalName: "شركة قدام بابك للخدمات اللوجستية",
  alternateName: ["قدّام بابك", "قدام بابك", "QBL", "Qaddam Babak Logistics"],
  url: SITE_URL,
  logo: absoluteUrl("/icons/icon-512.svg"),
  image: absoluteUrl("/opengraph-image"),
  description: "توصيل طلبات المتاجر داخل الرياض، مبرّد وجاف، بتتبع تفاعلي وتوثيق للاستلام والتسليم.",
  email: CONTACT_EMAILS.hello,
  telephone: CONTACT_PHONE.e164,
  address: POSTAL_ADDRESS,
  areaServed: AREA_SERVED,
  identifier: IDENTIFIERS,
};

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema,
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "قدّام بابك",
      alternateName: ["QBL", "قدام بابك"],
      inLanguage: "ar-SA",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

export const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: absoluteUrl("/about"),
  name: "من نحن — قدام بابك للخدمات اللوجستية",
  inLanguage: "ar-SA",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORGANIZATION_ID },
};

export const companyProfileSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: absoluteUrl("/company-profile"),
  name: "الملف التعريفي — شركة قدام بابك للخدمات اللوجستية",
  inLanguage: "ar-SA",
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: organizationSchema,
};

export const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: absoluteUrl("/contact"),
  name: "التواصل مع قدّام بابك",
  inLanguage: "ar-SA",
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: organizationSchema,
};

export const beautyShieldSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  url: absoluteUrl("/services/beauty-shield"),
  name: "QBL Beauty Shield — توصيل منتجات التجميل والعناية بحماية من حرارة الجو",
  serviceType: "توصيل منتجات التجميل والعناية بدرجة حرارة محمية",
  description:
    "خدمة توصيل داخل الرياض تستخدم حقيبة حرارية أو صندوق عازل أو تبريد خفيف حسب حساسية المنتج، مع توثيق استلام وتسليم لكل طلب.",
  areaServed: AREA_SERVED,
  provider: { "@id": ORGANIZATION_ID },
};

/** مسار التنقل كما يراه الزائر أعلى الصفحة — الرئيسية تُضاف تلقائياً. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "الرئيسية", path: "/" }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** خدمة واحدة مرتبطة بالمنشأة. لا سعر ولا تقييم: كلاهما خارج المعروض على الصفحة. */
export function serviceSchema({
  name,
  serviceType,
  description,
  path,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    url: absoluteUrl(path),
    name,
    serviceType,
    description,
    areaServed: AREA_SERVED,
    provider: { "@type": "LocalBusiness", "@id": ORGANIZATION_ID, name: organizationSchema.name, url: SITE_URL },
  };
}

export const coldChainBreadcrumb = breadcrumbSchema([
  { name: "النظام التشغيلي", path: "/cold-chain-system" },
]);
