"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * شريط الطلب على الجوال. يظهر بعد أن يتجاوز الزائر النموذج فقط: قبل ذلك الزر أمامه
 * في الصدر، وفوق النموذج يغطي الشريط الحقل الذي يكتب فيه.
 */
export function LandingStickyBar({ whatsapp }: { whatsapp: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById("quote");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom < 0);
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-200 motion-reduce:transition-none lg:hidden no-print",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="flex gap-3">
        <Button asChild className="h-12 flex-1 bg-accent text-base font-bold text-accent-foreground hover:bg-accent/90">
          <a href="#quote">اطلب عرض سعر</a>
        </Button>
        <Button asChild variant="outline" className="h-12 flex-1 text-base font-bold">
          <a href={whatsapp} target="_blank" rel="noopener">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            واتساب
          </a>
        </Button>
      </div>
    </div>
  );
}
