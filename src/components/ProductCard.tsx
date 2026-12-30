import React from "react";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import type { ProductItem } from "@/data/products";

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const brandBadgeClass =
    product.brand === "APC"
      ? "bg-red-50 text-red-700 border-red-200"
      : "bg-blue-50 text-blue-700 border-blue-200";

  const interestParam =
    product.brand === "APC" ? "APC Pistons" : "KPR Rings";

  const quoteHref = `/quote?interest=${encodeURIComponent(
    interestParam
  )}&oem=${encodeURIComponent(product.oemNumber)}&engine=${encodeURIComponent(
    product.engineCode
  )}&maker=${encodeURIComponent(product.maker)}&fuel=${encodeURIComponent(
    product.fuelType
  )}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-lg">
      {/* Unified Dark Industrial Studio Photo Header */}
      <Link href={`/products/${product.id}`} className="block p-3 pb-0">
        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-slate-800 bg-[#0F172A] bg-industrial-grid">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.10)_0%,transparent_72%)]" />
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`relative h-full w-full transition-transform duration-300 group-hover:scale-105 ${
              product.imageFit === "contain"
                ? "object-contain px-5 py-4"
                : "object-cover object-center"
            }`}
          />
          <span className="absolute right-2 top-2 rounded bg-[#0F172A]/85 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white backdrop-blur-sm">
            MADE IN KOREA
          </span>
          <span className="tabular-nums absolute bottom-2 left-2 rounded bg-[#0F172A]/85 px-2 py-0.5 text-[10px] font-semibold text-slate-200 backdrop-blur-sm">
            {product.engineCode} • Ø {product.boreSizeMm}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {/* Badges */}
        <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide ${brandBadgeClass}`}
          >
            {product.brand}
          </span>
          <span className="inline-flex rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
            {product.maker}
          </span>
          <span className="inline-flex rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {product.fuelType}
          </span>
        </div>

        {/* Title */}
        <Link
          href={`/products/${product.id}`}
          className="font-display text-[15px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-700"
        >
          {product.name}
        </Link>

        {/* Key Specs Table */}
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs">
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Engine Code
            </dt>
            <dd className="tabular-nums font-bold text-slate-900">
              {product.engineCode}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              OEM Part No.
            </dt>
            <dd className="tabular-nums font-bold text-slate-900">
              {product.oemNumber}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Bore Size
            </dt>
            <dd className="tabular-nums font-medium text-slate-700">
              {product.boreSizeMm}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Ring Spec
            </dt>
            <dd
              className="tabular-nums truncate font-medium text-slate-700"
              title={product.ringSpec}
            >
              {product.ringSpec}
            </dd>
          </div>
        </dl>

        {/* Applications & Available Repair Specs */}
        <p className="mt-2.5 line-clamp-1 text-xs text-slate-500">
          Fits: {product.applications.join(", ")}
        </p>
        <p className="tabular-nums mt-1 text-[11px] text-slate-400">
          Sizes: {product.oversizeOptions.join(" / ")}
        </p>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          <Link
            href={`/products/${product.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>View Specs</span>
          </Link>
          <Link
            href={quoteHref}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C]"
          >
            <span>Inquire</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
