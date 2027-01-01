import { ContentPage } from "@/components/marketing/content-page";
import { company } from "@/lib/company";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { aboutSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "من نحن: شركة سعودية لتوصيل طلبات المتاجر في الرياض",
  description:
    "شركة قدّام بابك للخدمات اللوجستية، تأسست في الرياض عام 2024 لتوصيل طلبات المتاجر من مقرها إلى باب العميل، مبرّدة أو جافة. تعرّف على طريقة عملنا.",
  path: "/about",
});

export default function AboutPage() {
  return (
      <>
        <JsonLd data={aboutSchema} />
      <ContentPage
        eyebrow="من نحن"
        title="قدّام بابك: شركة سعودية لتوصيل طلبات المتاجر داخل الرياض"
        description={`تأسست شركة قدّام بابك للخدمات اللوجستية عام ${company.foundedYear} في الرياض. ننفّذ الميل الأخير بين المتجر وعميله: نستلم الطلب الجاهز، وننقله مبرّداً أو جافاً، ونثبت تسليمه.`}
        items={[
          { title: "الرؤية", description: company.vision },
          { title: "الرسالة", description: company.mission },
          { title: "الوعد التشغيلي", description: company.promise },
          { title: "القيم", description: company.values.join("، ") },
          { title: "لمن نعمل", description: "المتاجر الإلكترونية والعلامات التي تجهّز طلباتها في الرياض، ومراكز الفلفلمنت التي تحتاج من يوصل طلباتها." },
          { title: "طريقة العمل", description: "استلام موثّق بصورة، وتتبع مباشر للمركبة، وإثبات تسليم بصورة أو توقيع.", href: "/services/store-delivery", linkLabel: "خطوات توصيل الطلب" },
        ]}
      />
      </>
  );
}
