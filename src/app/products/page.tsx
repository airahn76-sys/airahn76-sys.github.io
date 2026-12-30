import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductCatalogView } from "@/components/ProductCatalogView";

export const metadata: Metadata = {
  title: "Products — APC Pistons & KPR Ring Sets",
  description:
    "Browse Korean engine pistons (APC) and piston ring sets (KPR) for Hyundai, Kia, and GM Daewoo gasoline, diesel, and LPI engines.",
};

export default function ProductsPage() {
  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0F172A] bg-industrial-grid py-12 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[{ label: "Home", href: "/" }, { label: "Products" }]}
          />
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                Direct from South Korea
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Product Catalog
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                Filter APC Engine Pistons and KPR Piston Ring Sets by Korean
                vehicle maker, fuel type, engine code, or OEM part number.
              </p>
            </div>
            <Link
              href="/quote"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C]"
            >
              <span>Request Custom OEM List</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Loading product catalog...
            </div>
          }
        >
          <ProductCatalogView showBrandFilter />
        </Suspense>
      </section>
    </div>
  );
}
