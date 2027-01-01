import type { Metadata } from "next";
import { ServicePage } from "@/components/marketing/service-page";
import { FAQ } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";

const path = "/services/store-development";

export const metadata: Metadata = pageMetadata({
  title: "إنشاء متجر إلكتروني مجاناً مع اتفاقية توصيل",
  description:
    "لتجار الرياض: ننشئ متجرك الإلكتروني أو نطوّر متجرك القائم دون مقابل عند توقيع اتفاقية توصيل مع قدّام بابك. اشتراك المنصة لا يدخل في المبادرة. اقرأ الشروط.",
  path,
});

export default function StoreDevelopmentPage() {
  return (
    <ServicePage
      path={path}
      breadcrumb="تطوير متجرك"
      eyebrow="مبادرة للمتاجر المتعاقدة"
      title="ننشئ متجرك الإلكتروني أو نطوّره مجاناً مع اتفاقية التوصيل"
      description="لتجار الرياض الذين يبيعون من محل أو حساب تواصل بلا متجر، ولمن يملك متجراً لا يبيع كما ينبغي. نتولى العمل على المتجر، وتتولى قدّام بابك توصيل طلباته داخل الرياض."
      serviceType="إنشاء وتطوير متاجر إلكترونية للمتعاقدين على التوصيل"
      whatsappMessage="السلام عليكم، أرغب بمعرفة تفاصيل مبادرة إنشاء أو تطوير المتجر مع اتفاقية التوصيل."
      sections={[
        {
          eyebrow: "ما تشمله المبادرة",
          title: "عمل على المتجر نفسه، لا نصائح عامة",
          items: [
            { title: "فحص المتجر", description: "نراجع المتجر كما يراه المشتري على الجوال، ونرتب ما يوقف الشراء حسب أثره." },
            { title: "تحسين صفحات المنتجات", description: "أسماء وأوصاف أوضح، وترتيب للأقسام، ومعلومات التوصيل في مكانها." },
            { title: "ربط الشحن", description: "ربط متجرك على زد بخدمة التوصيل داخل الرياض." },
            { title: "إنشاء متجر جديد", description: "لمن لا يملك متجراً: تجهيز متجر بمنتجاتك، حسب النطاق المكتوب في الاتفاقية." },
          ],
        },
        {
          eyebrow: "الشروط",
          title: "ما الذي عليك قبل أن تبدأ",
          items: [
            { title: "اتفاقية توصيل", description: "المبادرة للمتاجر التي توقّع اتفاقية توصيل مع قدّام بابك، ويُكتب نطاق العمل فيها." },
            { title: "لا حد أدنى للطلبات", description: "لا نشترط عدداً محدداً من الطلبات للدخول في المبادرة." },
            { title: "اشتراك المنصة عليك", description: "رسوم زد أو أي منصة أخرى يدفعها المتجر لها مباشرة ولا ندفعها نيابة عنه." },
          ],
        },
      ]}
      faq={[FAQ.storeFree, FAQ.storeScope, FAQ.minimum, FAQ.start]}
      related={[
        { href: "/services/zid-delivery", title: "توصيل متاجر زد", description: "كيف تفعّل قدّام بابك من داخل متجرك." },
        { href: "/services/store-delivery", title: "توصيل المتاجر الإلكترونية", description: "ما يحدث للطلب بعد أن يصلك." },
        { href: "/sectors", title: "القطاعات", description: "منتجات نوصلها وما يحتاجه كل نوع." },
      ]}
    />
  );
}
