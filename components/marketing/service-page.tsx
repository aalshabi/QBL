import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { FaqList } from "@/components/marketing/faq-list";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import type { FaqItem } from "@/lib/faq";
import { whatsappLink } from "@/lib/contact";
import { serviceSchema } from "@/lib/structured-data";

export type ServiceSection = {
  eyebrow: string;
  title: string;
  intro?: string;
  items?: { title: string; description: string }[];
  /** خطوات مرتبة: الترقيم معنى هنا لا زينة، فتُكتب قائمة مرقمة. */
  ordered?: boolean;
  content?: ReactNode;
};

/**
 * قالب صفحات الخدمات. الصفحات تختلف في السؤال الذي تجيبه لا في الشكل، فالشكل
 * في مكان واحد والنص في صفحته.
 */
export function ServicePage({
  path,
  breadcrumb,
  eyebrow,
  title,
  description,
  serviceType,
  whatsappMessage,
  facts,
  sections,
  faq,
  related,
}: {
  path: string;
  breadcrumb: string;
  eyebrow: string;
  title: string;
  description: string;
  serviceType: string;
  whatsappMessage: string;
  facts?: { label: string; value: string }[];
  sections: ServiceSection[];
  faq: FaqItem[];
  related: { href: string; title: string; description: string }[];
}) {
  const whatsapp = whatsappLink(whatsappMessage);

  return (
    <main>
      <JsonLd data={serviceSchema({ name: title, serviceType, description, path })} />

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <Breadcrumbs
            inverse
            trail={[
              { name: "الخدمات", path: "/services" },
              { name: breadcrumb, path },
            ]}
          />
          <p className="mt-8 text-sm font-bold text-accent">{eyebrow}</p>
          <h1 className="mt-3 max-w-4xl text-3xl font-extrabold leading-tight sm:text-5xl sm:leading-tight">{title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/80">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/quote">
                اطلب عرض سعر
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <a href={whatsapp} target="_blank" rel="noopener">
                راسلنا على واتساب
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
          {facts ? (
            <dl className="mt-10 grid gap-3 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label} className="rounded-lg border border-white/15 bg-white/8 p-4">
                  <dt className="text-sm text-white/70">{fact.label}</dt>
                  <dd className="mt-1 text-xl font-bold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </section>

      {sections.map((section, index) => {
        const List = section.ordered ? "ol" : "ul";
        return (
          <section key={section.title} className={index % 2 === 1 ? "bg-muted/60" : "bg-background"}>
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
              <p className="text-sm font-bold text-accent">{section.eyebrow}</p>
              <h2 className="mt-2 max-w-3xl text-2xl font-bold leading-snug text-primary sm:text-3xl">{section.title}</h2>
              {section.intro ? (
                <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">{section.intro}</p>
              ) : null}
              {section.items ? (
                <List className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((item, step) => (
                    <li key={item.title} className="rounded-lg border bg-card p-5">
                      {section.ordered ? (
                        <span aria-hidden="true" className="font-latin text-lg font-bold text-accent">
                          {step + 1}
                        </span>
                      ) : (
                        <CheckCircle2 className="h-5 w-5 text-accent" aria-hidden="true" />
                      )}
                      <h3 className="mt-3 text-base font-bold text-primary">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
                    </li>
                  ))}
                </List>
              ) : null}
              {section.content}
            </div>
          </section>
        );
      })}

      <section className={sections.length % 2 === 1 ? "bg-muted/60" : "bg-background"}>
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary sm:text-3xl">أسئلة يسألها أصحاب المتاجر</h2>
          <div className="mt-6">
            <FaqList items={faq} />
          </div>
          <p className="mt-5 text-sm">
            <Link href="/faq" className="font-bold text-primary underline underline-offset-4">
              كل الأسئلة الشائعة
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-primary">خدمات مرتبطة</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg border bg-card p-5 transition-shadow hover:shadow-md">
                <span className="font-bold text-primary">{item.title}</span>
                <span className="mt-2 block text-sm leading-7 text-muted-foreground">{item.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
