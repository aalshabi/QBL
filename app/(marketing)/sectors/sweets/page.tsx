import type { Metadata } from "next";
import Link from "next/link";
import { CalendarHeart, Cookie, Gift, Route, Snowflake } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { CONTACT_PHONE, whatsappLink } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";
import styles from "./sector.module.css";

const whatsapp = whatsappLink("السلام عليكم، لدي متجر تمور أو معمول وأرغب بمعرفة تفاصيل التوصيل داخل الرياض.");

export const metadata: Metadata = {
  ...pageMetadata({
    title: "توصيل التمور والمعمول والشوكولاتة في الرياض",
    description: "توصيل طلبات متاجر التمور والمعمول والشوكولاتة داخل الرياض: تبريد معتدل لما يتأثر بالحرارة، ومناولة حذرة لعلب الهدايا والقطع الهشة في المواسم.",
    path: "/sectors/sweets",
  }),
};

const products = [
  { title: "التمور", text: "الرطب والتمور المحشوة حساسة للحرارة، وعلب الهدايا تحتاج مناولة تحفظ شكل التغليف.", tag: "طلب هدية", icon: Gift },
  { title: "المعمول", text: "قطع هشة تتفتت بالضغط، والطلب عليها يرتفع في رمضان والعيدين.", tag: "قابل للكسر", icon: Cookie },
  { title: "الشوكولاتة", text: "تفقد شكلها بالحرارة قبل أن تصل، لذلك ننقلها بتبريد معتدل في مركبة مبرّدة ومعزولة.", tag: "حساسة للحرارة", icon: Snowflake },
];

const services = [
  { title: "التبريد عند الحاجة", text: "نقيّم خيار التبريد المعتدل حسب تعليمات المنتج وظروف المسار.", icon: Snowflake },
  { title: "مسار التوصيل", text: "حدّد موقع الاستلام ونطاق التوصيل داخل الرياض.", icon: Route },
  { title: "ذروة المواسم", text: "شاركنا حجم الطلبات المتوقع في رمضان والعيدين.", icon: CalendarHeart },
];

const wrap = "mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16";
const heading = "mb-6 text-2xl font-extrabold sm:text-3xl";
const focus = "h-auto min-h-11 px-4 py-2 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4";

export default function SweetsSectorPage() {
  return (
    <main lang="ar" dir="rtl" className={styles.sector}>
      <section className="bg-[var(--sector-cocoa)] text-white">
        <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[3fr_2fr]`}>
          <div>
            <Breadcrumbs inverse trail={[{ name: "القطاعات", path: "/sectors" }, { name: "التمور والمعمول", path: "/sectors/sweets" }]} />
            <Badge className="mt-6 bg-[var(--sector-pistachio)] text-[#0D1B3A]">التمور · المعمول · الشوكولاتة</Badge>
            <h1 className="mt-4 text-[36px] leading-tight font-extrabold lg:text-[48px]">توصيل التمور والمعمول والشوكولاتة في الرياض</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--sector-cream-strong)]">شاركنا نوع المنتج وتغليفه ومسار التوصيل داخل الرياض. نقيّم احتياج المناولة والتبريد المعتدل عند الحاجة حسب تعليمات المنتج.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className={`${focus} bg-[#00A7B6] text-[#0D1B3A] hover:bg-[#3FCBD6] focus-visible:outline-white`}><a href={whatsapp} target="_blank" rel="noopener">اطلب عرض سعر</a></Button>
              <Button asChild variant="outline" className={`${focus} border-white bg-transparent text-white`}><Link href="/track">تتبّع شحنة قائمة</Link></Button>
            </div>
          </div>
          <div className="rounded-xl border border-white/30 p-5">
            <h2 className="text-xl font-bold">ما نحتاجه لتقييم طلبك</h2>
            <ul className="mt-3 list-inside list-disc space-y-2 text-[var(--sector-cream-strong)]">
              <li>نوع المنتج وتعليمات حفظه</li>
              <li>نوع التغليف وموقع الاستلام</li>
              <li>حجم الطلبات اليومية المتوقع</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-[var(--sector-cream)] text-[var(--sector-cocoa)]">
        <div className={wrap}>
          <h2 className={heading}>لكل نوع حاجته في الطريق</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map(({ title: name, text, tag, icon: Icon }) => (
              <Card key={name} className="bg-white text-[var(--sector-cocoa)]">
                <CardHeader>
                  <Icon aria-hidden="true" className="size-11 rounded-lg bg-[var(--sector-cream-strong)] p-2" />
                  <CardTitle><h3>{name}</h3></CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-3 leading-7">{text}</p>
                  <Badge className={tag === "طلب هدية" ? "bg-[var(--sector-pistachio)] text-[#0D1B3A]" : "bg-[var(--sector-cocoa)] text-[var(--sector-cream)]"}>
                    <Icon aria-hidden="true" />{tag}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white text-[#0D1B3A]">
        <div className={wrap}>
          <h2 className={heading}>ماذا نراجع قبل عرض السعر؟</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ title: name, text, icon: Icon }) => (
              <Card key={name} className="bg-white text-[#0D1B3A]">
                <CardHeader><Icon aria-hidden="true" className="size-6" /><CardTitle><h3>{name}</h3></CardTitle></CardHeader>
                <CardContent><p className="leading-7">{text}</p></CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[var(--sector-cream-strong)] text-[var(--sector-cocoa)]">
        <div className={wrap}>
          <h2 className={heading}>خطّط لموسمك قبل أن يبدأ</h2>
          <p className="mb-4 leading-7">رمضان · عيد الفطر · عيد الأضحى · يوم التأسيس · اليوم الوطني</p>
          <Button asChild variant="outline" className={`${focus} border-current bg-transparent text-[var(--sector-cocoa)]`}><a href={whatsapp}>تحدّث معنا</a></Button>
        </div>
      </section>
      <section className="bg-[#0D1B3A] text-white">
        <div className={wrap}>
          <p className="mb-2 text-[#00A7B6]">قدّام بابك · الرياض</p>
          <h2 className={heading}>جاهزون لأول شحنة؟</h2>
          <p className="mb-4 leading-7">أخبرنا بنوع منتجك وحجم طلباتك اليومية، ونرسل لك عرض سعر.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild className={`${focus} bg-[#00A7B6] text-[#0D1B3A] hover:bg-[#3FCBD6] focus-visible:outline-white`}><a href={whatsapp}>واتساب</a></Button>
            <Button asChild variant="outline" className={`${focus} border-white bg-transparent text-white`}><a href={`tel:${CONTACT_PHONE.e164}`} aria-label={`اتصل على ${CONTACT_PHONE.display}`}><bdi dir="ltr">{CONTACT_PHONE.display}</bdi></a></Button>
            <Button asChild variant="outline" className={`${focus} border-white bg-transparent text-white`}><Link href="/track">تتبّع شحنة قائمة</Link></Button>
          </div>
        </div>
      </section>
    </main>
  );
}
