import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, Check, MessageCircle, Phone } from "lucide-react";
import { FaqList } from "@/components/marketing/faq-list";
import { LandingHeader } from "@/components/marketing/landing-header";
import { LandingStickyBar } from "@/components/marketing/landing-sticky-bar";
import { QuoteForm } from "@/components/marketing/quote-form";
import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { operatingMetrics } from "@/lib/company";
import { CONTACT_PHONE, whatsappLink } from "@/lib/contact";
import { FAQ } from "@/lib/faq";
import {
  BUYER_MESSAGES,
  CLIENTS,
  DELIVERED_COUNT,
  LANDING_BLOCKS,
  LANDING_WHATSAPP_MESSAGE,
  START_STEPS,
  TRIAL_OFFER,
} from "@/lib/landing";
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

const FACTS = [{ label: "الحد الأدنى للطلبات", value: "لا يوجد" }, ...operatingMetrics];

const WHATSAPP = whatsappLink(LANDING_WHATSAPP_MESSAGE);

export default function Home() {
  const showProof = LANDING_BLOCKS.deliveredCount || LANDING_BLOCKS.clients;

  return (
    <>
      <JsonLd data={homeSchema} />
      <LandingHeader />
      <main>
        <section className="relative overflow-hidden bg-primary text-primary-foreground">
          <div className="absolute inset-0 brand-rings" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_27rem] lg:gap-16 lg:px-8 lg:py-16">
            <div className="lg:self-center">
              <Badge className="bg-accent text-accent-foreground">توصيل مبرّد وجاف · داخل الرياض</Badge>
              <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.25] text-balance sm:text-5xl sm:leading-[1.25]">
                توصيل طلبات متجرك داخل الرياض، مبرّدة أو جافة
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/85">
                قدّام بابك شركة توصيل للمتاجر الإلكترونية في الرياض. نستلم الطلب الجاهز من متجرك ونسلّمه عند باب
                عميلك، وأنت ترى المركبة على الخريطة. فإذا سألك «أين طلبي؟» كان الجواب أمامك.
              </p>

              {LANDING_BLOCKS.trialOffer ? (
                <div className="mt-6 max-w-xl rounded-lg border border-teal-light/50 bg-white/8 px-4 py-3">
                  <p className="text-xl font-bold text-teal-light">{TRIAL_OFFER.title}</p>
                  <p className="mt-1 text-sm leading-6 text-white/80">{TRIAL_OFFER.terms}</p>
                </div>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="h-12 bg-accent px-6 text-base font-bold text-accent-foreground hover:bg-accent/90 lg:hidden"
                >
                  <a href="#quote">
                    اطلب عرض سعر
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="secondary" className="h-12 px-6 text-base font-bold">
                  <a href={WHATSAPP} target="_blank" rel="noopener">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    راسلنا على واتساب
                  </a>
                </Button>
              </div>
            </div>

            <div id="quote" className="scroll-mt-22 rounded-xl bg-card p-5 text-card-foreground shadow-xl sm:p-7">
              <h2 className="text-2xl font-bold text-primary">اطلب عرض سعر لمتجرك</h2>
              <p className="mt-2 mb-5 text-sm leading-6 text-slatebrand">نرد عليك بعرض مكتوب، وطلبك لا يلزمك بشيء.</p>
              <QuoteForm short />
            </div>
          </div>

          <div className="relative border-t border-white/12">
            <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-5 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
              {FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm text-white/70">{fact.label}</dt>
                  <dd className="mt-1 text-lg font-bold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {showProof ? (
          <section className="border-b bg-white">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
              {LANDING_BLOCKS.deliveredCount ? (
                <p className="text-primary">
                  <span className="block text-2xl font-bold">{DELIVERED_COUNT.value}</span>
                  <span className="mt-1 block text-sm text-slatebrand">{DELIVERED_COUNT.label}</span>
                </p>
              ) : null}
              {LANDING_BLOCKS.clients ? (
                <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
                  <p className="w-full text-sm text-slatebrand sm:w-auto">من عملائنا</p>
                  {CLIENTS.map((client) => (
                    <Image
                      key={client.name}
                      src={client.logo}
                      alt={client.name}
                      width={client.width}
                      height={client.height}
                      className="h-auto max-h-14 w-28 object-contain"
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <h2 className="max-w-2xl text-3xl font-bold leading-snug text-primary text-balance">
            أربع رسائل لا يحب أي متجر أن تصله
          </h2>
          <p className="mt-3 max-w-2xl leading-8 text-slatebrand">وهذا ما نفعله حتى تقل، أو يكون جوابها جاهزاً عندك.</p>
          <ol className="mt-8 divide-y border-y">
            {BUYER_MESSAGES.map((row) => (
              <li key={row.message} className="grid gap-4 py-6 lg:grid-cols-[17rem_1fr_1fr] lg:items-center lg:gap-10">
                <p className="w-fit rounded-2xl rounded-ss-sm bg-frost px-4 py-3 text-lg font-bold text-primary">
                  {row.message}
                </p>
                <div>
                  <h3 className="text-sm font-bold text-ink-600">ما نفعله</h3>
                  <p className="mt-1 leading-7 text-foreground">{row.action}</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-ink-600">ما تكسبه</h3>
                  <p className="mt-1 flex items-start gap-2 font-medium leading-7 text-primary">
                    <Check className="mt-1.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {row.gain}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-frost">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <h2 className="text-3xl font-bold leading-snug text-primary">كيف تبدأ؟</h2>
            {/* الخط بين الخطوات هو مسار الطلب: من باب متجرك إلى باب عميلك. */}
            <ol className="relative mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
              {START_STEPS.map((step, index) => (
                <li key={step.title} className="relative flex gap-4 md:block">
                  {index < START_STEPS.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute start-5 top-11 -bottom-7 border-s-2 border-dashed border-accent md:start-11 md:-end-6 md:top-5 md:bottom-auto md:border-s-0 md:border-t-2"
                    />
                  ) : null}
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-latin text-lg font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <div className="md:mt-5">
                    <h3 className="text-lg font-bold text-primary">{step.title}</h3>
                    <p className="mt-2 max-w-sm leading-7 text-slatebrand">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-10 leading-8 text-slatebrand">
              متجرك على زد؟ تجدنا ضمن تطبيقات الشحن داخل متجرك.{" "}
              <Link href="/services/zid-delivery" className="font-bold text-primary underline underline-offset-4">
                طريقة التفعيل
              </Link>
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[20rem_1fr] lg:gap-16 lg:px-8 lg:py-20">
          <div>
            <h2 className="text-3xl font-bold leading-snug text-primary">ماذا نوصل؟</h2>
            <p className="mt-3 leading-8 text-slatebrand">
              المبرّد لما يتأثر بالحرارة، والجاف لبقية الطلبات. شركة واحدة للنوعين.
            </p>
            <p className="mt-5 border-t pt-5 text-sm leading-7 text-slatebrand">
              <span className="font-bold text-primary">ما لا نوصله: </span>
              ما يحتاج إلى تجميد، والأدوية، والوجبات الساخنة، والكيك وحلويات القشطة، والورد الطبيعي.
            </p>
            <Link
              href="/services"
              className="mt-5 inline-flex items-center gap-1.5 font-bold text-primary underline underline-offset-4"
            >
              كل الخدمات
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="divide-y border-y">
            {SECTORS.map((sector) => (
              <li key={sector.title} className="flex gap-4 py-5">
                <sector.icon className="mt-1 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold text-primary">
                    <Link href={sector.href} className="hover:underline">
                      {sector.title}
                    </Link>
                  </h3>
                  <p className="mt-1 leading-7 text-slatebrand">{sector.desc}</p>
                </div>
              </li>
            ))}
            <li className="py-5 leading-8 text-slatebrand">
              ونطوّر متجرك الإلكتروني أو ننشئه دون مقابل إذا تعاقدت معنا على التوصيل.{" "}
              <Link href="/services/store-development" className="font-bold text-primary underline underline-offset-4">
                شروط المبادرة
              </Link>
            </li>
          </ul>
        </section>

        <section className="bg-muted/60">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <h2 className="text-3xl font-bold leading-snug text-primary">أسئلة قبل أول شحنة</h2>
            <div className="mt-6">
              <FaqList items={[FAQ.price, FAQ.window, FAQ.minimum, FAQ.cod, FAQ.otherPlatforms, FAQ.coverage]} />
            </div>
            <Link href="/faq" className="mt-6 inline-block font-bold text-primary underline underline-offset-4">
              كل الأسئلة الشائعة
            </Link>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div>
              <h2 className="text-3xl font-bold leading-snug text-balance">ثلاث معلومات تكفي لنرسل لك عرض السعر</h2>
              <p className="mt-3 text-white/80">نوع المنتج، وحي الاستلام، وعدد الطلبات المتوقع.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild className="h-12 bg-accent px-6 text-base font-bold text-accent-foreground hover:bg-accent/90">
                <a href="#quote">اطلب عرض سعر</a>
              </Button>
              <Button asChild variant="secondary" className="h-12 px-6 text-base font-bold">
                <a href={WHATSAPP} target="_blank" rel="noopener">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  راسلنا على واتساب
                </a>
              </Button>
              <a
                href={`tel:${CONTACT_PHONE.e164}`}
                className="inline-flex h-12 items-center justify-center gap-2 px-2 font-bold hover:underline"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <bdi dir="ltr" className="font-latin">
                  {CONTACT_PHONE.display}
                </bdi>
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      {/* ارتفاع الشريط السفلي على الجوال، حتى لا يغطي آخر سطر في التذييل. */}
      <div className="h-20 bg-primary lg:hidden" aria-hidden="true" />
      <LandingStickyBar whatsapp={WHATSAPP} />
    </>
  );
}
