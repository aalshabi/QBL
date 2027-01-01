import { ContentPage } from "@/components/marketing/content-page";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "تتبع المركبات وحرارتها أثناء التوصيل",
  description:
    "ما يراه متجرك أثناء توصيل طلباته داخل الرياض: خريطة مباشرة للمركبة، وحرارة المركبة في الطلبات المبرّدة، وتوثيق الاستلام والتسليم برقم الشحنة.",
  path: "/fleet-tech",
});

export default function FleetTechPage() {
  return (
    <ContentPage
      eyebrow="المركبات والتتبع"
      title="ترى المركبة وحرارتها أثناء توصيل طلباتك"
      description="مركبات مبرّدة ومعزولة، ونظام تتبع يجعل متجرك يرى الرحلة وهي تحدث، لا بعد أن يشتكي العميل."
      items={[
        { title: "خريطة مباشرة للمركبة", description: "ترى المندوب ومركبته أثناء التوصيل، بدل رسالة «في الطريق» التي لا تخبرك بشيء." },
        { title: "حرارة المركبة المبرّدة", description: "نتابعها طوال رحلة الطلبات المبرّدة، ويراها متجرك أثناء الرحلة. القراءة للمركبة لا لكل منتج داخل الطرد.", href: "/services/chilled-delivery", linkLabel: "تفاصيل التوصيل المبرّد" },
        { title: "عزل داخلي", description: "المركبات معزولة من الداخل، فيقل أثر التوقف وفتح الباب على الطرود." },
        { title: "توزيع حسب المنطقة", description: "نرتب الطلبات على أحياء الرياض، ونبعد الحساس منها عن ذروة الحرارة قدر الإمكان." },
        { title: "توثيق داخل النظام", description: "صورة الاستلام وإثبات التسليم محفوظان مع رقم الشحنة، فيسهل الرجوع إليهما عند أي شكوى." },
        { title: "ربط مع متجر زد", description: "قدّام بابك ضمن تطبيقات الشحن في زد. الربط مع سلة قيد التجهيز ولم يُطلق بعد.", href: "/services/zid-delivery", linkLabel: "كيف تبدأ من متجرك على زد" },
      ]}
    />
  );
}
