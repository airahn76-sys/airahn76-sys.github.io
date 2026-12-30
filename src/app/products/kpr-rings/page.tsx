import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductCatalogView } from "@/components/ProductCatalogView";

export const metadata: Metadata = {
  title: "KPR Piston Ring Sets",
  description:
    "High-performance KPR piston ring sets for Hyundai, Kia, and GM Daewoo vehicles — engineered for consistent thermal stability, oil control, and OEM fitment.",
};

export default function KprRingsPage() {
  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0F172A] bg-industrial-grid py-14 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Breadcrumbs
              theme="dark"
              items={[
                { label: "Home", href: "/" },
                { label: "Products", href: "/products" },
                { label: "KPR Ring Sets" },
              ]}
            />
            <span className="inline-flex rounded-full border border-blue-500/40 bg-blue-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-400">
              High-Performance Sealing
            </span>
            <div className="mt-3 flex flex-wrap items-center gap-3.5">
              <span className="inline-flex h-11 items-center rounded-lg border border-blue-400/50 bg-[#2563EB]/20 px-3.5 font-display text-xl font-black tracking-tight text-blue-300 shadow-md">
                KPR
              </span>
              <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                KPR Piston Ring Sets
              </h1>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Engineered compression, scraper, and oil control ring sets built
              for Korean passenger cars, SUVs, and commercial diesel fleets with
              wear-resistant surface treatments.
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                "Consistent thermal stability",
                "Wear-resistant coating",
                "Full OEM-spec compatibility",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/quote?interest=KPR+Rings"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <span>Quote KPR Ring Sets</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products/apc-pistons"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-400 hover:text-white"
              >
                <span>View APC Pistons</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-xl border border-slate-700 bg-[#0F172A] bg-industrial-grid shadow-xl lg:mx-0">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12)_0%,transparent_72%)]" />
              <img
                src="/images/kpr-ring-set-cutout.png"
                alt="KPR Piston Ring Set with Official Box"
                className="relative h-full w-full object-contain px-6 pb-6 pt-12"
              />
              <span className="absolute left-3.5 top-3.5 inline-flex h-9 items-center rounded-lg border border-slate-500/70 bg-slate-900/90 px-3 font-display text-sm font-black tracking-tight text-white shadow-md backdrop-blur-sm">
                KPR
              </span>
              <span className="absolute bottom-3 left-3 rounded-md bg-[#0F172A]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-200 backdrop-blur-sm">
                Top • 2nd • Oil Ring Sets
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Loading KPR Ring Sets...
            </div>
          }
        >
          <ProductCatalogView lockedBrand="kpr" showBrandFilter={false} />
        </Suspense>
      </section>
    </div>
  );
}
