import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductCatalogView } from "@/components/ProductCatalogView";

export const metadata: Metadata = {
  title: "APC Engine Pistons & Pins",
  description:
    "Factory-direct APC aluminum alloy engine pistons & wrist pins manufactured in South Korea for Hyundai, Kia, and GM Daewoo gasoline, diesel, and LPI vehicles.",
};

export default function ApcPistonsPage() {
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
                { label: "APC Pistons" },
              ]}
            />
            <span className="inline-flex rounded-full border border-red-500/40 bg-red-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-400">
              Own Korean Factory Production
            </span>
            <div className="mt-3 flex flex-wrap items-center gap-3.5">
              <img
                src="/images/apc-logo.png"
                alt="APC Official Logo"
                className="h-11 w-auto shrink-0 object-contain drop-shadow-md"
              />
              <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                APC Engine Pistons &amp; Pins
              </h1>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Engineered for Korean Gasoline, Diesel, and LPI engines spanning
              passenger sedans, SUVs, and light commercial vehicles. Supplied
              with precision-matched wrist pins and oversize repair options.
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                "High-grade aluminum alloy",
                "Precision CNC machining",
                "Strict dimensional tolerance",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-red-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/quote?interest=APC+Pistons"
                className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C]"
              >
                <span>Quote APC Pistons</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products/kpr-rings"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-400 hover:text-white"
              >
                <span>View KPR Rings</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-xl border border-slate-700 bg-[#2C2C2C] shadow-xl lg:mx-0">
              <img
                src="/images/apc-piston-hero.png"
                alt="APC Engine Piston Made in Korea"
                className="h-full w-full object-cover object-center"
              />
              <img
                src="/images/apc-logo.png"
                alt="APC Brand Logo"
                className="absolute left-3.5 top-3.5 h-10 w-auto object-contain drop-shadow-md"
              />
              <span className="absolute bottom-3 left-3 rounded-md bg-[#0F172A]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-200 backdrop-blur-sm">
                STD • +0.25 mm • +0.50 mm
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Loading APC Pistons...
            </div>
          }
        >
          <ProductCatalogView lockedBrand="apc" showBrandFilter={false} />
        </Suspense>
      </section>
    </div>
  );
}
