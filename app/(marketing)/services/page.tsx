import { ContentPage } from "@/components/marketing/content-page";
import { services } from "@/lib/company";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "خدمات توصيل طلبات المتاجر في الرياض",
  description:
    "كل خدمات قدّام بابك داخل الرياض: توصيل المتاجر، المبرّد والجاف، متاجر زد، الدفع عند الاستلام، المرتجعات، وتطوير المتجر للمتعاقدين. اختر ما يناسب متجرك.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <ContentPage
      eyebrow="الخدمات"
      title="خدمات توصيل طلبات المتاجر داخل الرياض"
      description="ابدأ من نوع منتجك: هل يتأثر بالحرارة أم لا؟ ثم اختر الخدمة. كلها بالطريقة نفسها في الاستلام والتتبع وإثبات التسليم."
      items={services}
    />
  );
}
