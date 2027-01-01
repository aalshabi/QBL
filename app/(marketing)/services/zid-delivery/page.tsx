import type { Metadata } from "next";
import { ServicePage } from "@/components/marketing/service-page";
import { FAQ } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";

const path = "/services/zid-delivery";

export const metadata: Metadata = pageMetadata({
  title: "توصيل طلبات متاجر زد داخل الرياض",
  description:
    "لأصحاب متاجر زد في الرياض: فعّل قدّام بابك من تطبيقات الشحن في متجرك، واختر توصيلاً مبرّداً أو جافاً لطلبات الرياض بتتبع وإثبات تسليم. ابدأ أو راسلنا.",
  path,
});

export default function ZidDeliveryPage() {
  return (
    <ServicePage
      path={path}
      breadcrumb="توصيل متاجر زد"
      eyebrow="لمتاجر زد التي تشحن من الرياض"
      title="توصيل طلبات متجرك على زد داخل الرياض"
      description="قدّام بابك متاح ضمن تطبيقات الشحن في زد. تفعّله من متجرك، وتختاره لطلبات الرياض، وتبقى بقية شركات الشحن لديك كما هي."
      serviceType="توصيل طلبات متاجر زد"
      whatsappMessage="السلام عليكم، متجري على زد وأرغب بتفعيل التوصيل مع قدّام بابك داخل الرياض."
      facts={[
        { label: "نطاق التوصيل", value: "داخل الرياض" },
        { label: "نوع التوصيل", value: "مبرّد أو جاف" },
        { label: "نافذة التسليم", value: "من 24 إلى 72 ساعة" },
      ]}
      sections={[
        {
          eyebrow: "البدء",
          title: "ثلاث خطوات من داخل متجرك",
          ordered: true,
          items: [
            { title: "فعّل التطبيق", description: "ابحث عن قدّام بابك ضمن تطبيقات الشحن في متجرك على زد وفعّله." },
            { title: "أخبرنا عن منتجاتك", description: "نوع المنتج، وهل يحتاج تبريداً، وموقع الاستلام في الرياض." },
            { title: "اخترنا لطلبات الرياض", description: "نستلم الطلبات الجاهزة من موقعك ونوصلها لعملائك." },
          ],
        },
        {
          eyebrow: "لماذا ناقل مخصص للرياض",
          title: "لا حاجة لتغيير شركة الشحن الحالية",
          intro: "كثير من متاجر زد تشحن من الرياض إلى الرياض وإلى بقية المدن معاً. يمكنك إبقاء ناقلك لبقية المدن، وتجربة قدّام بابك لطلبات الرياض وحدها.",
          items: [
            { title: "للمنتجات الحساسة", description: "اختر المبرّد للعطور والعناية والشوكولاتة، والجاف لبقية الطلبات." },
            { title: "مرجع عند الشكوى", description: "صورة للطرد عند الاستلام وإثبات عند التسليم لكل طلب." },
            { title: "تتبع تراه أنت", description: "خريطة مباشرة للمركبة أثناء التوصيل." },
          ],
        },
        {
          eyebrow: "قبل الشحن",
          title: "حاجة متجرك أكبر من التوصيل؟",
          intro: "للمتاجر المتعاقدة معنا على التوصيل، نفحص المتجر ونحسّن صفحات المنتجات ونربط الشحن دون مقابل. اشتراك زد يبقى على المتجر.",
        },
      ]}
      faq={[FAQ.zid, FAQ.coverage, FAQ.cod, FAQ.returns, FAQ.otherPlatforms]}
      related={[
        { href: "/services/store-development", title: "تطوير متجرك دون مقابل", description: "ما تشمله المبادرة وشروطها." },
        { href: "/services/store-delivery", title: "توصيل المتاجر الإلكترونية", description: "طريقة العمل من الاستلام إلى التحويل." },
        { href: "/services/chilled-delivery", title: "توصيل مبرّد داخل الرياض", description: "لما يتأثر بالحرارة من منتجاتك." },
      ]}
    />
  );
}
