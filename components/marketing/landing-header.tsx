import Link from "next/link";
import { MapPinned, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { CONTACT_PHONE } from "@/lib/contact";

/**
 * رأس صفحة الهبوط. بلا قائمة عن قصد: كل رابط إضافي هنا مخرج من طلب السعر، وبقية
 * الصفحات في التذييل. يبقى التتبع لأن من يبحث عن شحنته يدخل من هذه الصفحة أيضاً.
 */
export function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/94 backdrop-blur no-print">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <BrandLogo size="sm" />
        <div className="flex items-center gap-1 sm:gap-3">
          <Link
            href="/track"
            className="inline-flex h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-ink-600 hover:text-primary hover:underline sm:px-3"
          >
            <MapPinned className="hidden h-4 w-4 sm:block" aria-hidden="true" />
            تتبع شحنتك
          </Link>
          <a
            href={`tel:${CONTACT_PHONE.e164}`}
            className="hidden h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-ink-600 hover:text-primary hover:underline md:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <bdi dir="ltr" className="font-latin">
              {CONTACT_PHONE.display}
            </bdi>
          </a>
          <Button asChild className="h-11 bg-accent px-4 font-bold text-accent-foreground hover:bg-accent/90">
            <a href="#quote">اطلب عرض سعر</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
