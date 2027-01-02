import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { company } from "@/lib/company";
import { CONTACT_EMAILS, CONTACT_PHONE } from "@/lib/contact";
import { PRIVACY_APPROVED, PRIVACY_DECISIONS, PRIVACY_UPDATED } from "@/lib/privacy";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "سياسة الخصوصية",
  description:
    "ما يجمعه موقع قدّام بابك من بيانات عند طلب عرض السعر وتتبع الشحنات، ولماذا، ومن يطّلع عليها، وأين تُحفظ، وكيف تطلب تصحيحها أو حذفها.",
  path: "/privacy",
  noIndex: !PRIVACY_APPROVED,
});

/** قيمة تنتظر قرار المالك: ملوّنة ما دامت الصفحة مسودة، ونص عادي بعد الاعتماد. */
function Pending({ children }: { children: ReactNode }) {
  if (PRIVACY_APPROVED) return <>{children}</>;
  return <mark className="rounded bg-amber-100 box-decoration-clone px-1 py-0.5 text-amber-950">{children}</mark>;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-primary sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 leading-8 text-foreground">{children}</div>
    </section>
  );
}

function Rows({ rows }: { rows: { term: string; detail: ReactNode }[] }) {
  return (
    <dl className="divide-y border-y">
      {rows.map((row) => (
        <div key={row.term} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
          <dt className="font-bold text-primary">{row.term}</dt>
          <dd>{row.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

/** الاسم اللاتيني داخل الجملة العربية يُعزل حتى لا يقلب ترتيب ما حوله. */
function Latin({ children }: { children: string }) {
  return (
    <bdi dir="ltr" className="font-latin">
      {children}
    </bdi>
  );
}

const linkClass = "font-bold text-primary underline underline-offset-4";

function EmailLink() {
  return (
    <a href={`mailto:${CONTACT_EMAILS.hello}`} className={linkClass}>
      <Latin>{CONTACT_EMAILS.hello}</Latin>
    </a>
  );
}

/**
 * كل سطر هنا يصف ما يفعله الكود أو إعداد قائم، لا ما ننوي فعله. من يغيّر حقلاً في
 * النموذج أو يضيف أداة تحليل أو يبدّل مزوداً يعدّل هذه الصفحة معه.
 */
export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <Breadcrumbs trail={[{ name: "سياسة الخصوصية", path: "/privacy" }]} />
      <h1 className="mt-6 text-3xl font-bold text-primary sm:text-4xl">سياسة الخصوصية</h1>
      <p className="mt-2 text-sm text-muted-foreground">آخر تحديث: {PRIVACY_UPDATED}</p>

      {PRIVACY_APPROVED ? null : (
        <p role="note" className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-7 text-amber-950">
          مسودة للمراجعة، وليست سياسة معتمدة. النص الملوّن قيمة مقترحة تنتظر القرار.
        </p>
      )}

      <p className="mt-6 leading-8">
        تشرح هذه الصفحة ما نجمعه من بيانات في موقع <Latin>qbl.sa</Latin>، ولماذا، ومن يطّلع عليه. المسؤول عن بياناتك
        هو {company.officialName}، السجل التجاري {company.crNumber}، الرياض، طريق أبو عبيدة عامر بن الجراح.
      </p>

      <div className="mt-6 rounded-lg bg-frost p-5">
        <p className="font-bold text-primary">باختصار</p>
        <ul className="mt-2 list-disc space-y-1 ps-5 leading-8">
          <li>نطلب اسمك ورقم جوالك لنرد على طلب عرض السعر. بقية الحقول اختيارية.</li>
          <li>لا يستخدم الموقع أدوات تحليل أو إعلانات، ولا يضع ملفات تعريف ارتباط للزوار.</li>
          <li>تُحفظ بيانات الموقع على خوادم خارج المملكة.</li>
          <li>
            للاطلاع على بياناتك أو تصحيحها أو حذفها، راسلنا على <EmailLink />.
          </li>
        </ul>
      </div>

      <Section title="عند طلب عرض سعر">
        <Rows
          rows={[
            { term: "المطلوب", detail: "الاسم ورقم الجوال. بدونهما لا نستطيع الرد عليك." },
            {
              term: "الاختياري",
              detail: "اسم المتجر، والبريد، وعدد الطلبات، ومنصة المتجر، ونطاق التغطية، وما تكتبه عن احتياجك.",
            },
            {
              term: "لماذا",
              detail: (
                <>
                  لنتواصل معك بشأن طلبك ونعدّ عرض السعر. <Pending>{PRIVACY_DECISIONS.leadUse}</Pending>
                </>
              ),
            },
            { term: "الأساس النظامي", detail: "موافقتك عند إرسال الطلب. يمكنك سحبها في أي وقت، فنتوقف ونحذف بياناتك." },
          ]}
        />
        <p>لا تكتب في الطلب بيانات عملائك أو أي معلومة حساسة، فنحن لا نحتاجها لإعداد العرض.</p>
      </Section>

      <Section title="عند تتبع شحنة أو استلامها">
        <p>
          تطلب <Link href="/track" className={linkClass}>صفحة التتبع</Link> رقم الشحنة وآخر 4 أرقام من الجوال، للتأكد من
          أنك صاحبها. لا نحفظ ما تكتبه فيها. وعند عرض الخريطة يتصل متصفحك بخرائط <Latin>Google</Latin>، فتصلها بيانات
          تقنية مثل عنوان <Latin>IP</Latin> حسب سياستها.
        </p>
        <p>
          بيانات الشحنة تصلنا من المتجر الذي اشتريت منه: اسمك، وجوالك، وعنوانك، والمبلغ المطلوب عند الاستلام إن وجد.
          نستخدمها لتوصيل طلبك، ونوثّق التسليم بصورة أو توقيع. ولك أن تتواصل بشأنها مع المتجر أو معنا.
        </p>
        <p>
          وإذا فعّل متجرك تطبيقنا في زد، يقرأ التطبيق بيانات المتجر الأساسية ومخزونه وطلباته، ويحدّث حالة الطلب ويسجّل
          المرتجع.
        </p>
      </Section>

      <Section title="واتساب والبيانات التقنية">
        <p>
          زر واتساب يفتح محادثة مع فريق المبيعات، ولا يصلنا شيء حتى تضغط «إرسال». وتنطبق على المحادثة سياسة واتساب
          أيضاً.
        </p>
        <p>
          يستخدم الموقع عنوان <Latin>IP</Latin> مؤقتاً لإيقاف الطلبات المزعجة، ولا يحفظه مع طلبك. وقد يظهر في سجلات
          التشغيل لدى شركة الاستضافة. ويوجد ملف تعريف ارتباط واحد لدخول فريقنا، ينتهي بعد 12 ساعة.
        </p>
      </Section>

      <Section title="من يطّلع على بياناتك">
        <Rows
          rows={[
            { term: "فريقنا", detail: "إدارة الشركة وفريق المبيعات لطلبات الأسعار، وفريق التشغيل والمندوب للشحنات." },
            {
              term: "استضافة الموقع",
              detail: (
                <>
                  <Latin>Vercel</Latin> للموقع و<Latin>Neon</Latin> لقاعدة البيانات.
                </>
              ),
            },
            {
              term: "البريد",
              detail: (
                <>
                  <Latin>Zoho</Latin>، ويصله تنبيه فيه بيانات كل طلب عرض سعر.{" "}
                  <Pending>{PRIVACY_DECISIONS.mailCopy}</Pending>
                </>
              ),
            },
            {
              term: "إدارة الشحنات",
              detail: (
                <>
                  نظام <Latin>LogesTechs</Latin>، ومنصة متجرك مثل زد عند ربطها بنا.
                </>
              ),
            },
            { term: "الجهات الرسمية", detail: "عند وجود طلب نظامي." },
          ]}
        />
      </Section>

      <Section title="أين تُحفظ، وإلى متى">
        <p>
          خوادم الموقع وقاعدة بياناته والبريد خارج المملكة، ومنها الولايات المتحدة. فإرسال طلبك يعني انتقال بياناتك إليها.{" "}
          <Pending>{PRIVACY_DECISIONS.shipmentHosting}</Pending>
        </p>
        <Rows
          rows={[
            { term: "طلبات الأسعار", detail: <Pending>{PRIVACY_DECISIONS.leadRetention}</Pending> },
            { term: "بيانات الشحنات", detail: <Pending>{PRIVACY_DECISIONS.shipmentRetention}</Pending> },
          ]}
        />
      </Section>

      <Section title="حقوقك">
        <p>يعطيك نظام حماية البيانات الشخصية السعودي الحق في:</p>
        <ul className="list-disc space-y-1 ps-5">
          <li>معرفة سبب جمع بياناتك وطريقة استخدامها.</li>
          <li>الاطلاع عليها والحصول على نسخة منها.</li>
          <li>تصحيحها أو إكمالها أو تحديثها.</li>
          <li>حذفها عند انتهاء الحاجة إليها، وسحب موافقتك.</li>
        </ul>
        <p>
          راسلنا على <EmailLink /> أو على{" "}
          <a href={`tel:${CONTACT_PHONE.e164}`} className={linkClass}>
            <Latin>{CONTACT_PHONE.display}</Latin>
          </a>
          . نتحقق من هويتك ونرد خلال 30 يوماً، وقد نمددها 30 يوماً أخرى إذا احتاج الطلب جهداً أكبر، ونخبرك بالسبب.
        </p>
        <p>
          وإذا لم يرضك ردنا، يمكنك تقديم شكوى إلى الهيئة السعودية للبيانات والذكاء الاصطناعي «سدايا» خلال 90 يوماً من
          علمك بالواقعة.
        </p>
      </Section>

      <Section title="تحديث هذه السياسة">
        <p>ننشر أي تعديل في هذه الصفحة مع تاريخه. وإذا احتجنا بياناتك لغرض جديد، نخبرك قبل استخدامها.</p>
      </Section>
    </main>
  );
}
