import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

// الميتا هنا وحدها: كانت الصفحة تصدّر نسخة ثانية تتغلب على هذه بعنوان مختلف.
export const metadata: Metadata = pageMetadata({
  title: "تتبع شحنتك داخل الرياض",
  description:
    "تتبع شحنتك من قدّام بابك داخل الرياض: أدخل رقم الشحنة وآخر 4 أرقام من الجوال المسجل على الطلب لعرض حالة التوصيل وآخر تحديث على مسار الشحنة.",
  path: "/track",
});

export default function TrackLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
