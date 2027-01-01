import { BarChart3, CalendarCheck, ShieldCheck } from "lucide-react";
import { QuoteForm } from "@/components/marketing/quote-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "عرض سعر توصيل طلبات المتاجر في الرياض",
  description:
    "اطلب عرض سعر لتوصيل طلبات متجرك داخل الرياض، مبرّدة أو جافة: أرسل نوع المنتج وموقع الاستلام وعدد الطلبات المتوقع، ونرد عليك بعرض مكتوب.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
      <div>
        <p className="font-bold text-accent">طلب عرض سعر</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-primary">
          عرض سعر لتوصيل طلبات متجرك داخل الرياض
        </h1>
        <p className="mt-4 leading-8 text-muted-foreground">
          السعر يعتمد على ثلاثة أمور: هل منتجك يحتاج تبريداً، وكم طلباً تشحن، ومن أين نستلم. أرسلها لنا ونرد عليك بعرض مكتوب.
        </p>
        <div className="mt-8 grid gap-3">
          {[
            { icon: BarChart3, text: "نراجع عدد الطلبات المتوقع وموقع الاستلام في الرياض." },
            { icon: ShieldCheck, text: "نحدد هل يناسب منتجك التوصيل المبرّد أم الجاف." },
            { icon: CalendarCheck, text: "نقترح مواعيد الاستلام وطريقة إرسال الطلبات إلينا." },
          ].map((item) => (
            <div key={item.text} className="flex items-start gap-3 rounded-lg border bg-card p-4 text-sm font-medium">
              <item.icon className="mt-0.5 h-5 w-5 text-accent" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
      <Card className="rounded-lg">
        <CardHeader>
          <CardTitle>بيانات التواصل والتشغيل</CardTitle>
        </CardHeader>
        <CardContent>
          <QuoteForm />
        </CardContent>
      </Card>
    </main>
  );
}
