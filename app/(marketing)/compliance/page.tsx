import { ContentPage } from "@/components/marketing/content-page";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "السلامة والتوثيق في توصيل طلبات المتاجر",
  description:
    "ما نوثّقه في كل شحنة داخل الرياض: صورة عند الاستلام، إثبات تسليم، حرارة المركبة في الطلبات المبرّدة، وحماية بيانات عميلك. لفرق الجودة والمشتريات.",
  path: "/compliance",
});

export default function CompliancePage() {
  return (
    <ContentPage
      eyebrow="السلامة والتوثيق"
      title="ما نوثّقه في كل شحنة، وما لا ندّعيه"
      description="لا ندّعي شهادات غير مذكورة. هذه الإجراءات التي ننفّذها فعلاً، ويمكن لفريق الجودة أو المشتريات لديك أن يطلب نموذجاً منها."
      items={[
        { title: "حالة الطرد عند الاستلام", description: "صورة قبل الرحلة ومطابقة للعدد، فيُعرف أين حدث أي ضرر." },
        { title: "إثبات التسليم", description: "صورة أو توقيع من المستلم، محفوظان مع رقم الشحنة." },
        { title: "حرارة المركبة", description: "تُتابع طوال رحلة الطلبات المبرّدة ويراها متجرك أثناءها. لا نعلن درجة محددة لكل منتج." },
        { title: "تسجيل الاستثناءات", description: "التأخير ورفض الاستلام والضرر تُسجَّل مع سببها، ونبلغك بها." },
        { title: "خصوصية بيانات عميلك", description: "صفحة التتبع تطلب آخر 4 أرقام من الجوال المسجل، ولا تعرض إلا بيانات الشحنة نفسها.", href: "/track", linkLabel: "صفحة التتبع" },
        { title: "اتفاقية مكتوبة", description: "نطاق الخدمة والمناولة وحدود التعويض مكتوبة في اتفاقية متجرك.", href: "/sla", linkLabel: "مستوى الخدمة" },
      ]}
    />
  );
}
