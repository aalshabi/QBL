import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { FaqList } from "@/components/marketing/faq-list";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/contact";
import { FAQ, type FaqItem } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "أسئلة شائعة عن توصيل طلبات المتاجر في الرياض",
  description:
    "إجابات مباشرة لأصحاب المتاجر: مدة التوصيل داخل الرياض، الفرق بين المبرّد والجاف، الوزن والمقاس، الدفع عند الاستلام، المرتجعات، والربط مع متجر زد.",
  path: "/faq",
});

const GROUPS: { title: string; items: FaqItem[] }[] = [
  { title: "البدء والسعر", items: [FAQ.start, FAQ.minimum, FAQ.price, FAQ.zid, FAQ.otherPlatforms] },
  { title: "التوصيل داخل الرياض", items: [FAQ.coverage, FAQ.window, FAQ.sameDay, FAQ.attempts, FAQ.tracking, FAQ.limits, FAQ.excluded] },
  { title: "التوصيل المبرّد", items: [FAQ.chilledMeaning, FAQ.temperatureView] },
  { title: "التحصيل والمرتجعات والضرر", items: [FAQ.cod, FAQ.returns, FAQ.damage] },
  { title: "التخزين وتطوير المتجر", items: [FAQ.storage, FAQ.storeFree, FAQ.storeScope] },
];

export default function FaqPage() {
  return (
    <main>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs trail={[{ name: "الأسئلة الشائعة", path: "/faq" }]} />
        <h1 className="mt-8 text-3xl font-bold leading-snug text-primary sm:text-4xl">أسئلة شائعة عن توصيل طلبات المتاجر في الرياض</h1>
        <p className="mt-4 text-base leading-8 text-muted-foreground">
          ما يسأل عنه أصحاب المتاجر قبل أول شحنة. إذا لم تجد سؤالك هنا فراسلنا.
        </p>
        {GROUPS.map((group) => (
          <section key={group.title} className="mt-10">
            <h2 className="text-xl font-bold text-primary">{group.title}</h2>
            <div className="mt-4">
              <FaqList items={group.items} />
            </div>
          </section>
        ))}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/quote">اطلب عرض سعر</Link>
          </Button>
          <Button asChild variant="outline">
            <a href={whatsappLink("السلام عليكم، لدي سؤال عن خدمة التوصيل.")} target="_blank" rel="noopener">
              راسلنا على واتساب
            </a>
          </Button>
        </div>
      </div>
    </main>
  );
}
