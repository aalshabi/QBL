"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * زر واتساب عائم على الجوال. طلب السعر ثابت في الرأس فلا يُكرَّر هنا. يظهر بعد أن
 * يتجاوز الزائر النموذج فقط: فوق النموذج يغطي الحقل الذي يكتب فيه.
 */
export function LandingWhatsappButton({ href }: { href: string }) {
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
        "fixed end-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 transition-opacity duration-200 motion-reduce:transition-none lg:hidden no-print",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      <Button asChild className="h-12 rounded-full border-white/25 px-5 text-base font-bold shadow-lg">
        <a href={href} target="_blank" rel="noopener">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          واتساب
        </a>
      </Button>
    </div>
  );
}
