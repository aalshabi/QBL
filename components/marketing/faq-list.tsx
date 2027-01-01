import type { FaqItem } from "@/lib/faq";

/**
 * أسئلة ظاهرة بعنصر details الأصلي: تعمل بلا JavaScript، والإجابة موجودة في
 * HTML فيقرؤها محرك البحث قبل أن يفتحها الزائر. لا سكيما FAQPage عن قصد —
 * Google قصر نتائجها الغنية على الجهات الحكومية والصحية، فلا عائد منها هنا.
 */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="grid gap-3">
      {items.map((item) => (
        <details key={item.question} className="group rounded-lg border bg-card p-5">
          <summary className="cursor-pointer list-none font-bold [&::-webkit-details-marker]:hidden text-primary focus-visible:outline-2 focus-visible:outline-offset-4">
            <span className="flex items-start justify-between gap-4">
              <h3 className="text-base leading-7">{item.question}</h3>
              <span aria-hidden="true" className="mt-0.5 text-xl leading-none text-accent group-open:rotate-45">
                +
              </span>
            </span>
          </summary>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
