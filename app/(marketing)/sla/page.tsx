import { AlertTriangle, Clock3, FileCheck2, MapPinned, ShieldCheck, Thermometer } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { slaHighlights } from "@/lib/company";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "مستوى الخدمة ومدة التوصيل داخل الرياض",
  description:
    "حدود خدمة توصيل طلبات المتاجر داخل الرياض: نافذة 24 إلى 72 ساعة، حتى 3 محاولات، حدود الوزن والمقاس، وتوثيق الاستلام والتسليم.",
  path: "/sla",
});

const slaTable = [
  { metric: "نافذة التسليم", target: "من 24 إلى 72 ساعة من استلام الشحنة الجاهزة", note: "لا يُحتسب يوم الجمعة والعطل الرسمية" },
  { metric: "محاولات التوصيل", target: "حتى 3 محاولات", note: "مع إعادة تنسيق الموعد مع العميل" },
  { metric: "وزن الطرد ومقاسه", target: "حتى 25 كجم، و60 × 60 × 60 سم", note: "ما زاد عن ذلك يُناقش قبل الشحن" },
  { metric: "توثيق الاستلام", target: "صورة لحالة الطرد", note: "قبل بدء الرحلة" },
  { metric: "إثبات التسليم", target: "صورة أو توقيع", note: "حسب الإجراء المتفق عليه" },
  { metric: "التأخير أو الضرر", target: "إبلاغ المتجر مع السبب", note: "والتعويض حسب الاتفاقية" },
];

export default function SlaPage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="مستوى الخدمة"
          title="مستوى الخدمة في توصيل طلبات المتاجر"
          description="هذه حدود الخدمة المعتادة داخل الرياض. ما يخص متجرك من مواعيد استلام أو مناولة خاصة يُكتب في الاتفاقية."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {slaHighlights.map((item, index) => {
            const icons = [Clock3, MapPinned, ShieldCheck, Thermometer];
            const Icon = icons[index] ?? FileCheck2;
            return (
              <Card key={item.title} className="rounded-lg">
                <CardContent className="p-5">
                  <Icon className="h-6 w-6 text-accent" />
                  <h2 className="mt-4 font-bold text-primary">{item.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="bg-muted/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-lg border bg-background shadow-sm">
            <div className="grid grid-cols-3 bg-primary px-4 py-3 text-sm font-bold text-primary-foreground">
              <span>البند</span>
              <span>ما نقدمه</span>
              <span>ملاحظة</span>
            </div>
            {slaTable.map((row) => (
              <div key={row.metric} className="grid grid-cols-3 gap-3 border-t px-4 py-4 text-sm">
                <span className="font-semibold text-primary">{row.metric}</span>
                <span className="text-muted-foreground">{row.target}</span>
                <span className="text-muted-foreground">{row.note}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-950">
            <AlertTriangle className="mt-1 h-5 w-5" />
            <p>هذه حدود تشغيل متفق عليها وليست إحصاء أداء سابق. النص الملزم هو المكتوب في اتفاقية متجرك.</p>
          </div>
          <Button asChild className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/quote">اطلب عرض سعر</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
