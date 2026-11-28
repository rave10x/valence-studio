import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
        <li>
          <Link href="/" className="transition-colors hover:text-[#C5F36B]">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
            <ChevronRight className="size-3.5 text-white/30" />
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-[#C5F36B]">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#C5F36B]">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
