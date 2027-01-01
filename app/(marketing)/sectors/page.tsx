import { ContentPage } from "@/components/marketing/content-page";
import { sectors } from "@/lib/company";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "توصيل حسب نوع المنتج: عطور وتجميل وتمور وقهوة",
  description:
    "ما يحتاجه كل منتج في الطريق داخل الرياض: التجميل والعناية، العطور، التمور والشوكولاتة، القهوة والبهارات، الهدايا، وطلبات مراكز الفلفلمنت.",
  path: "/sectors",
});

export default function SectorsPage() {
  return (
    <ContentPage
      eyebrow="القطاعات"
      title="توصيل داخل الرياض حسب ما يحتاجه منتجك"
      description="نوصل لمتاجر الرياض بمختلف منتجاتها، مبرّداً أو جافاً. هذه أكثر الأنواع التي يختلف فيها أسلوب النقل والمناولة."
      items={sectors}
    />
  );
}
