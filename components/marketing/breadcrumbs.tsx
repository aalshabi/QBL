import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";

/**
 * مسار التنقل المرئي وبياناته المنظمة من قائمة واحدة: السكيما لا تعلن إلا ما
 * يراه الزائر، وفصلهما يفتح باب أن يختلفا.
 */
export function Breadcrumbs({ trail, inverse = false }: { trail: { name: string; path: string }[]; inverse?: boolean }) {
  const last = trail.length - 1;
  const muted = inverse ? "text-white/70" : "text-muted-foreground";
  const strong = inverse ? "text-white" : "text-primary";

  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <nav aria-label="مسار التنقل" className={`text-sm ${muted}`}>
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:underline">
              الرئيسية
            </Link>
          </li>
          {trail.map((item, index) => (
            <li key={item.path} className="flex items-center gap-2">
              <span aria-hidden="true">‹</span>
              {index === last ? (
                <span aria-current="page" className={`font-medium ${strong}`}>
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
