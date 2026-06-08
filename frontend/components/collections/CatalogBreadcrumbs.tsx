import Link from "next/link";
import { MaterialIcon } from "@frontend/components/ui/MaterialIcon";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type CatalogBreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export function CatalogBreadcrumbs({ items }: CatalogBreadcrumbsProps) {
  return (
    <nav
      aria-label="مسار التنقل"
      className="mb-8 flex items-center gap-2 text-body-sm text-on-surface-variant"
    >
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-2">
          {index > 0 && (
            <MaterialIcon name="chevron_left" className="text-sm" />
          )}
          {item.href ? (
            <Link
              href={item.href}
              className="transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-primary">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
