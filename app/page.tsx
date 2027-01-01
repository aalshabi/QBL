import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  FileCheck2,
  MapPinned,
  PackageCheck,
  Route,
  ShieldCheck,
  Snowflake,
  Thermometer,
  Truck,
} from "lucide-react";
import { FaqList } from "@/components/marketing/faq-list";
import { HomeTrack } from "@/components/marketing/home-track";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { operatingMetrics, services } from "@/lib/company";
import { FAQ } from "@/lib/faq";
import { SECTORS } from "@/lib/site";
import type { Metadata } from "next";
import { HOME_LANGUAGES, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { homeSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  // الجذر لا يطبّق قالب العنوان على صفحته نفسها، فيُكتب الاسم هنا صراحة: كان من
  // يبحث باسم الشركة يجد عنواناً بلا اسمها.
  title: "قدّام بابك | شركة توصيل للمتاجر في الرياض",
  description:
    "قدّام بابك للخدمات اللوجستية توصل طلبات متجرك داخل الرياض خلال 24 إلى 72 ساعة، مبرّدة أو جافة، بتتبع مباشر للمركبة وصورة عند الاستلام. اطلب عرض سعر.",
  path: "/",
  languages: HOME_LANGUAGES,
});

// أربع خدمات مختلفة على الواجهة؛ التفاصيل والبقية في /services.
const HOME_SERVICE_HREFS = [
  "/services/store-delivery",
  "/services/chilled-delivery",
  "/services/zid-delivery",
  "/services/store-development",
];
const HOME_SERVICES = HOME_SERVICE_HREFS.flatMap((href) => services.filter((service) => service.href === href).slice(0, 1));

const proofPoints = [
  { icon: Thermometer, label: "مبرّد أو جاف" },
  { icon: MapPinned, label: "تتبع مباشر للمركبة" },
  { icon: ShieldCheck, label: "توثيق الاستلام والتسليم" },
];

const flow = [
  { icon: PackageCheck, title: "استلام", text: "نستلم الطلب الجاهز من متجرك أو مستودعك ونصوّر حالته." },
  { icon: Route, title: "توزيع", text: "نرتب الطلبات على أحياء الرياض ونحدد المسار." },
  { icon: MapPinned, title: "تتبع", text: "ترى المركبة على خريطة مباشرة أثناء التوصيل." },
  { icon: FileCheck2, title: "تسليم", text: "يُغلق الطلب بصورة أو توقيع من عميلك." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-primary text-primary-foreground">
          <div className="absolute inset-0 opacity-15 map-grid" aria-hidden="true" />
          <div className="absolute inset-0 brand-rings" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8 lg:py-16">
            <div className="self-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
              <Badge className="bg-accent text-accent-foreground">توصيل مبرّد وجاف · داخل الرياض</Badge>
              <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
                توصيل طلبات متجرك داخل الرياض، مبرّدة أو جافة
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/82">
                قدّام بابك شركة توصيل للمتاجر الإلكترونية في الرياض. نستلم الطلب من بابك ونسلّمه عند باب عميلك، وأنت ترى أين وصل.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {proofPoints.map((item) => (
                  <span key={item.label} className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/8 px-3 py-2 text-sm">
                    <item.icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    {item.label}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/quote">
                    اطلب عرض سعر
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/track">تتبع شحنة</Link>
                </Button>
              </div>
            </div>

            <div className="relative space-y-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-700 motion-safe:delay-150 motion-safe:fill-mode-backwards">
              <div
                aria-hidden="true"
                className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-accent/25 blur-3xl"
              />
              <HomeTrack />
              <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3">
                {operatingMetrics.map((stat) => (
                  <div key={stat.label} className="rounded-lg border border-white/15 bg-white/8 p-4">
                    <p className="text-xl font-bold sm:text-2xl">{stat.value}</p>
                    <p className="mt-1 text-xs text-white/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b bg-background">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
              قدّام بابك للخدمات اللوجستية (QBL) شركة سعودية مقرها الرياض. نوصل طلبات المتاجر بمختلف
              منتجاتها: العطور والتجميل، والتمور والشوكولاتة، والقهوة والبهارات، والهدايا، وغيرها. المبرّد
              لما يتأثر بالحرارة، والجاف لبقية الطلبات، من دون أن تتعامل مع شركتين.
            </p>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {["لا حد أدنى لعدد الطلبات", "حرارة المركبة يراها متجرك", "متاحون ضمن تطبيقات الشحن في زد"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-accent" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-bold text-accent">الخدمات</p>
              <h2 className="mt-2 text-3xl font-bold text-primary">خدمات التوصيل للمتاجر في الرياض</h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/services">كل الخدمات</Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {HOME_SERVICES.map((service) => (
              <Card key={service.title} className="rounded-lg transition-shadow hover:shadow-md">
                <CardContent className="p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-accent/10 text-accent">
                    {service.href === "/services/chilled-delivery" ? (
                      <Snowflake className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Truck className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-primary">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.description}</p>
                  {service.href && service.linkLabel ? (
                    <Link href={service.href} className="mt-3 inline-block text-sm font-bold text-primary underline underline-offset-4">
                      {service.linkLabel}
                    </Link>
                  ) : null}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-muted/60">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <p className="font-bold text-accent">طريقة العمل</p>
            <h2 className="mt-2 text-3xl font-bold text-primary">أربع خطوات من متجرك إلى باب عميلك</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {flow.map((step, index) => (
                <Card key={step.title} className="rounded-lg">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <step.icon className="h-6 w-6 text-accent" aria-hidden="true" />
                      <span className="font-mono text-sm text-muted-foreground">0{index + 1}</span>
                    </div>
                    <h3 className="mt-4 font-bold text-primary">{step.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <p className="font-bold text-accent">القطاعات</p>
            <h2 className="mt-2 text-3xl font-bold text-primary">منتجات نوصلها لمتاجر الرياض</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SECTORS.map((sector) => (
                <Card key={sector.title} className="rounded-lg transition-shadow hover:shadow-md">
                  <CardContent className="p-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-md bg-accent/10 text-accent">
                      <sector.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-primary">
                      <Link href={sector.href} className="hover:underline">
                        {sector.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{sector.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted/60">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-primary">أسئلة قبل أول شحنة</h2>
            <div className="mt-6">
              <FaqList items={[FAQ.window, FAQ.price, FAQ.minimum, FAQ.coverage, FAQ.otherPlatforms]} />
            </div>
            <Link href="/faq" className="mt-5 inline-block text-sm font-bold text-primary underline underline-offset-4">
              كل الأسئلة الشائعة
            </Link>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div>
              <p className="text-sm text-white/70">نوع منتجك، وموقع الاستلام، وعدد الطلبات</p>
              <h2 className="mt-2 text-3xl font-bold">ثلاث معلومات تكفي لنرسل لك عرض السعر</h2>
            </div>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/quote">
                اطلب عرض سعر
                <Truck className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
