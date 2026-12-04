import Link from "next/link";
import { decodeHtmlEntities, type BreadcrumbItem } from "@/lib/breadcrumbs";

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  containerClassName?: string;
}

export default function Breadcrumb({ items, className, containerClassName }: BreadcrumbProps) {
  if (!items || items.length === 0) return null;

  // Ensure items start with Anasayfa
  const normalizedItems: BreadcrumbItem[] =
    items[0]?.href === "/" || items[0]?.name.toLowerCase() === "anasayfa"
      ? items
      : [{ name: "Anasayfa", href: "/" }, ...items];

  const baseUrl = "https://ekimdemirci.com";

  // Generate Schema.org JSON-LD BreadcrumbList
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": normalizedItems.map((item, index) => {
      const cleanName = decodeHtmlEntities(item.name);
      const url = item.href
        ? (item.href.startsWith("http") ? item.href : `${baseUrl}${item.href === "/" ? "" : item.href}`)
        : undefined;

      const listItem: Record<string, any> = {
        "@type": "ListItem",
        "position": index + 1,
        "name": cleanName,
      };

      if (url) {
        listItem.item = url;
      }

      return listItem;
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <nav aria-label="Breadcrumb" className={`w-full pt-24 pb-4 px-4 sm:px-6 lg:px-8 relative z-10 ${className || ""}`}>
        <div className={containerClassName || "max-w-7xl mx-auto"}>
          <ol className="ed-label flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
            {normalizedItems.map((item, index) => {
              const isFirst = index === 0;
              const isLast = index === normalizedItems.length - 1;
              const cleanName = decodeHtmlEntities(item.name);

              return (
                <li key={item.href || index} className="flex min-w-0 items-baseline gap-2">
                  {!isFirst && (
                    <span className="text-ed-rule-2" aria-hidden="true">
                      /
                    </span>
                  )}
                  {isLast && !isFirst ? (
                    <span aria-current="page" title={cleanName} className="truncate text-ed-ink">
                      {cleanName}
                    </span>
                  ) : (
                    <Link href={isFirst ? "/" : item.href || "#"} className="ed-link whitespace-nowrap text-ed-muted">
                      {isFirst ? "Anasayfa" : cleanName}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}
