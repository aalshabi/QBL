import { ContentPage } from "@/components/marketing/content-page";
import { differentiators } from "@/lib/company";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ما يميز توصيلنا لمتاجر الرياض",
  description:
    "ستة فروق عملية في توصيل طلبات متجرك داخل الرياض: مبرّد وجاف معاً، خريطة مباشرة، حرارة مركبة تراها، توثيق من الطرفين، وإبلاغ عند أي تأخير.",
  path: "/why-us",
});

export default function WhyUsPage() {
  return (
    <ContentPage
      eyebrow="لماذا قدّام بابك"
      title="ما الذي يختلف عندما نوصل طلبات متجرك"
      description="ثلاثة أسئلة يجب أن يعرف صاحب المتجر جوابها دون أن يتصل بنا: أين الطلب؟ كيف كانت حالته؟ وهل استلمه العميل؟"
      items={differentiators}
    />
  );
}
