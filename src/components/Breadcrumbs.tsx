import { SITE } from "../lib/site";

export type Crumb = { name: string; href: string };

/**
 * Ruta de navegación (Inicio › Blog › …) de las páginas del blog y de la
 * charla: enlaces pequeños en tinta suave, la página actual sin enlace. Lleva
 * su JSON-LD `BreadcrumbList` al lado, generado de la misma lista.
 */
export default function Breadcrumbs({ items, label }: { items: Crumb[]; label: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.href}`,
    })),
  };

  return (
    <nav aria-label={label} className="print:hidden">
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-2 gap-y-1 p-0 text-[14px] font-semibold text-[#5E6B64]">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-muted">
                  {item.name}
                </span>
              ) : (
                <>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-[#5E6B64] no-underline transition-colors duration-200 hover:text-brand"
                  >
                    {item.name}
                  </a>
                  <span aria-hidden="true" className="text-muted">
                    ›
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
      <script
        type="application/ld+json"
        // JSON estático generado en el build: no hay entrada de usuario.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </nav>
  );
}
