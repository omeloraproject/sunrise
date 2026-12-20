import { ChevronRight } from "lucide-react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items }: {
  items: BreadcrumbItem[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="sr-breadcrumbs">
      <ol className="sr-breadcrumbs-inner">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={index}>
              {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
              {last ? (
                <span aria-current="page">{item.label}</span>
              ) : item.href ? (
                <a href={item.href}>{item.label}</a>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
