import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/lib/company";
import { CONTACT_PHONE, whatsappLink } from "@/lib/contact";
import { Card, CardContent } from "@/components/ui/card";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { contactSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "رقم التواصل والعنوان في الرياض",
  description:
    "تواصل مع شركة قدّام بابك للخدمات اللوجستية في الرياض: جوال المبيعات وواتساب، والبريد، والعنوان. أرسل نوع منتجك وموقع الاستلام ونرد عليك بعرض سعر.",
  path: "/contact",
});

export default function ContactPage() {
  const emails = [
    ["البريد العام", company.emails.general],
    ["المبيعات", company.emails.sales],
    ["التشغيل", company.emails.ops],
    ["الفواتير", company.emails.billing],
    ["المدير العام", company.emails.manager],
  ];

  return (
      <>
        <JsonLd data={contactSchema} />
      <main className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="font-bold text-accent">التواصل</p>
        <h1 className="mt-3 text-4xl font-bold text-primary">تواصل مع قدّام بابك في الرياض</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Card className="rounded-lg md:col-span-2">
            <CardContent className="p-6">
              <Phone className="h-6 w-6 text-accent" aria-hidden="true" />
              <h2 className="mt-4 font-bold text-primary">المبيعات</h2>
              <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
                <a href={`tel:${CONTACT_PHONE.e164}`} className="rounded-md border px-4 py-3 hover:bg-muted">
                  اتصل: <bdi dir="ltr">{CONTACT_PHONE.display}</bdi>
                </a>
                <a
                  href={whatsappLink("السلام عليكم، أرغب بالاستفسار عن توصيل طلبات متجري داخل الرياض.")}
                  target="_blank"
                  rel="noopener"
                  className="rounded-md border px-4 py-3 hover:bg-muted"
                >
                  راسلنا على واتساب
                </a>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-lg">
            <CardContent className="p-6">
              <MapPin className="h-6 w-6 text-accent" />
              <h2 className="mt-4 font-bold text-primary">العنوان</h2>
              <p className="mt-3 leading-8 text-muted-foreground">{company.address}</p>
            </CardContent>
          </Card>
          <Card className="rounded-lg">
            <CardContent className="p-6">
              <Mail className="h-6 w-6 text-accent" />
              <h2 className="mt-4 font-bold text-primary">البريد الإلكتروني</h2>
              <div className="mt-3 grid gap-2 text-sm">
                {emails.map(([label, email]) => (
                  <a key={email} href={`mailto:${email}`} className="flex justify-between gap-4 rounded-md border px-3 py-2 hover:bg-muted">
                    <span>{label}</span><span className="ltr">{email}</span>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      </>
  );
}
