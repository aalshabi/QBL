"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { submitLead, type LeadResult } from "@/lib/actions";
import { SAUDI_MOBILE_ERROR, saudiMobile, whatsappLink } from "@/lib/contact";
// من lib/lead-options لا lib/lead-schema: هذا مكوّن عميل، والثاني يبني مخطط
// zod في أعلى الوحدة فيجرّ مشغّله كاملاً إلى حزمة /quote بلا أن ينفّذه المتصفح.
import {
  COVERAGE_AREA_OPTIONS,
  DAILY_VOLUME_OPTIONS,
  PLATFORM_OPTIONS,
  choiceLabel,
  type ChoiceOption,
  type QualificationField,
} from "@/lib/lead-options";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormState = LeadResult & { whatsapp?: string };

const INITIAL: FormState = { ok: false };

/**
 * نسخة الطلب على واتساب. الطلب المحفوظ يصل بالبريد ويظهر في لوحة الإدارة؛
 * والرسالة هي ما يصل إلى جوال المبيعات في لحظتها، وهي أيضاً
 * المخرج الوحيد للزائر إذا تعذر الحفظ. البريد والجوال لا يُكرَّران فيها.
 */
function whatsappCopy(formData: FormData): string {
  const value = (key: string) => String(formData.get(key) ?? "").trim();
  const volume = choiceLabel(DAILY_VOLUME_OPTIONS, value("dailyVolume"));
  // الحرف العربي ستة رموز في الرابط، والنص الكامل قد يتجاوز ما تقبله المتصفحات.
  // المحفوظ في القاعدة كامل؛ المختصر هنا نسخة واتساب وحدها.
  const message = value("message");
  const details = message.length > 600 ? `${message.slice(0, 600)}…` : message;
  return whatsappLink(
    [
      "السلام عليكم، أرغب بعرض سعر لتوصيل طلبات متجري داخل الرياض (من نموذج qbl.sa).",
      `الاسم: ${value("name")}`,
      value("company") && `المتجر: ${value("company")}`,
      volume && `عدد الطلبات: ${volume}`,
      details && `التفاصيل: ${details}`,
    ]
      .filter(Boolean)
      .join("\n"),
  );
}

async function action(_prev: FormState, formData: FormData): Promise<FormState> {
  const whatsapp = whatsappCopy(formData);
  // نفس فحص الخادم قبل الإرسال، فيظهر الخطأ فوراً. الخادم يبقى صاحب القرار.
  if (!saudiMobile(String(formData.get("phone") ?? ""))) {
    return { ok: false, error: SAUDI_MOBILE_ERROR, whatsapp };
  }
  try {
    return { ...(await submitLead(formData)), whatsapp };
  } catch {
    // انقطاع الشبكة يرمي هنا، وبلا التقاطه تسقط الصفحة كلها ومعها ما كتبه الزائر.
    return { ok: false, error: "تعذر الاتصال، حاول مرة أخرى.", whatsapp };
  }
}

function Optional() {
  return <span className="font-normal text-muted-foreground">(اختياري)</span>;
}

/**
 * حقل تأهيل اختياري. قائمة واحدة لا اختيار متعدد عن قصد: الإجراء الخادمي يقرأ
 * `Object.fromEntries(formData)`، وهي تُبقي آخر قيمة فقط لمفتاح مكرر — فمجموعة
 * خانات اختيار كانت ستفقد كل ما عدا الأخير بصمت.
 *
 * `id` يصير سمة `name`، ونوعه QualificationField لا string: مفتاح مكتوب خطأً
 * كان يُصرَّف بلا شكوى وتسقط إجابته صامتةً في Object.fromEntries.
 */
function ChoiceField({
  id,
  label,
  options,
}: {
  id: QualificationField;
  label: string;
  options: readonly ChoiceOption[];
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>
        {label} <Optional />
      </Label>
      <select
        id={id}
        name={id}
        defaultValue=""
        className="h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-base text-foreground md:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="">اختر…</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/**
 * `short` لصفحة الهبوط: بيانات التواصل، وعدد الطلبات، وسطر للمنتج وحي
 * الاستلام. المنصة والنطاق يبقيان في /quote، ويُستدركان في أول مكالمة.
 * الإلزامي في النموذجين الاسم والجوال وحدهما (قرار المالك، 2027-01-01).
 */
export function QuoteForm({ short = false }: { short?: boolean }) {
  const [state, formAction, pending] = useActionState(action, INITIAL);
  const doneRef = useRef<HTMLDivElement>(null);

  // النموذج الطويل يختفي ومعه الزر المركَّز عليه، فيبقى التأكيد على الجوال خارج
  // الشاشة. نقل التركيز إليه يُظهره ويقرؤه قارئ الشاشة.
  useEffect(() => {
    if (state.ok) doneRef.current?.focus();
  }, [state.ok]);

  if (state.ok) {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        className="scroll-mt-24 rounded-lg border border-accent/30 bg-frost-50 p-5 outline-none"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
          <div>
            <p className="font-bold text-primary">حفظنا طلبك</p>
            <p className="mt-1 text-sm leading-6 text-slatebrand">
              سنتواصل معك على جوالك. ولرد أسرع، أرسل نسخة على واتساب: الرسالة مكتوبة، ويبقى أن تضغط إرسال.
            </p>
          </div>
        </div>
        <Button asChild className="mt-4 h-12 w-full bg-accent text-base font-bold text-accent-foreground hover:bg-accent/90">
          <a href={state.whatsapp} target="_blank" rel="noopener">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            أرسل نسخة على واتساب
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      // React يفرّغ الحقول بعد كل action ولو رجع بخطأ، فيعيد الزائر كتابة كل شيء
      // بسبب رقم ناقص. الإرسال اليدوي يُبقي ما كتبه.
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className={short ? "grid gap-4" : "grid gap-5"}
    >
      <input type="hidden" name="source" value={short ? "home" : "quote"} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">{short ? "اسمك" : "اسم المسؤول"}</Label>
          <Input id="name" name="name" autoComplete="name" minLength={2} maxLength={120} required className="h-11" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">الجوال</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            maxLength={24}
            placeholder="05xxxxxxxx"
            required
            className="h-11 text-start"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="company">
            {short ? "اسم المتجر" : "اسم الشركة أو المتجر"} <Optional />
          </Label>
          <Input id="company" name="company" autoComplete="organization" maxLength={160} className="h-11" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">
            البريد الإلكتروني <Optional />
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder="name@company.com"
            className="h-11 text-start"
          />
        </div>
      </div>
      <ChoiceField id="dailyVolume" label="عدد الطلبات المتوقع" options={DAILY_VOLUME_OPTIONS} />
      {short ? null : (
        <div className="grid gap-4 sm:grid-cols-2">
          <ChoiceField id="platform" label="منصة متجرك" options={PLATFORM_OPTIONS} />
          <ChoiceField id="coverageArea" label="نطاق التغطية المطلوب" options={COVERAGE_AREA_OPTIONS} />
        </div>
      )}
      <div className="grid gap-2">
        <Label htmlFor="message">
          {short ? "المنتج وحي الاستلام" : "ما الذي تحتاجه شركتك؟"}{" "}
          <Optional />
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={short ? 2 : 6}
          maxLength={2000}
          placeholder={
            short
              ? "مثال: عطور، الاستلام من حي السلي"
              : "مثال: متجر عطور، 20 طلباً يومياً داخل الرياض، الاستلام من حي السلي، نحتاج توصيلاً مبرّداً في الصيف."
          }
        />
      </div>
      {state.error && (
        <div role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm leading-6 text-destructive">
          {state.error}{" "}
          <a href={state.whatsapp} target="_blank" rel="noopener" className="font-bold underline underline-offset-4">
            أو أرسله على واتساب
          </a>
        </div>
      )}
      <Button
        type="submit"
        disabled={pending}
        className="h-12 bg-accent text-base font-bold text-accent-foreground hover:bg-accent/90"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {pending ? "نرسل طلبك…" : "أرسل طلب عرض السعر"}
      </Button>
      {/* تبويب جديد: الانتقال في التبويب نفسه يمسح ما كتبه الزائر. */}
      <p className="text-xs leading-6 text-slatebrand">
        بإرسال الطلب توافق على استخدام بياناتك للرد عليه وإعداد عرض السعر، كما في{" "}
        <Link href="/privacy" target="_blank" className="font-bold text-primary underline underline-offset-4">
          سياسة الخصوصية
        </Link>
        .
      </p>
    </form>
  );
}
