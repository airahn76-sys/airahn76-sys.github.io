import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  theme = "light",
}: {
  items: BreadcrumbItem[];
  theme?: "light" | "dark";
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 print:hidden">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
          theme === "dark" ? "text-slate-400" : "text-slate-500"
        }`}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className={`h-3 w-3 shrink-0 rtl:rotate-180 ${
                    theme === "dark" ? "text-slate-600" : "text-slate-300"
                  }`}
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={
                    theme === "dark"
                      ? "hover:text-white"
                      : "hover:text-slate-900"
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    theme === "dark"
                      ? "font-semibold text-slate-200"
                      : "font-semibold text-slate-900"
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
