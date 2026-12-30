import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { PRODUCTS } from "@/data/products";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CopyTextButton } from "@/components/CopyTextButton";
import { PrintSpecButton } from "@/components/PrintSpecButton";
import { ProductCard } from "@/components/ProductCard";
import { COMPANY_INFO } from "@/data/site";

export function ProductDetailClient({ product }: { product: ProductItem }) {
  const interestParam =
    product.brand === "APC" ? "APC Pistons" : "KPR Rings";

  const quoteHref = `/quote?interest=${encodeURIComponent(
    interestParam
  )}&oem=${encodeURIComponent(product.oemNumber)}&engine=${encodeURIComponent(
    product.engineCode
  )}&maker=${encodeURIComponent(product.maker)}&fuel=${encodeURIComponent(
    product.fuelType
  )}`;

  const brandRoute =
    product.brand === "APC" ? "/products/apc-pistons" : "/products/kpr-rings";
  const brandLabel =
    product.brand === "APC" ? "APC Pistons" : "KPR Ring Sets";

  // Companion & related parts: prioritize same engine code (opposite brand), then same maker
  const sameEngine = PRODUCTS.filter(
    (p) => p.id !== product.id && p.engineCode === product.engineCode
  );
  const sameMaker = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.engineCode !== product.engineCode &&
      p.makerSlug === product.makerSlug
  );
  const relatedParts = [...sameEngine, ...sameMaker].slice(0, 3);

  return (
    <div className="bg-[#F8FAFC] py-10 print:bg-white print:py-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: brandLabel, href: brandRoute },
            { label: `${product.engineCode} (${product.oemNumber})` },
          ]}
        />

        {/* Print-only letterhead */}
        <div className="mb-4 hidden border-b border-slate-300 pb-3 print:flex print:items-center print:justify-between">
          <div>
            <div className="font-display text-lg font-extrabold text-slate-900">
              {COMPANY_INFO.name}
            </div>
            <div className="text-xs text-slate-600">{COMPANY_INFO.address}</div>
          </div>
          <div className="text-right text-xs text-slate-600">
            <div>Tel: {COMPANY_INFO.tel}</div>
            <div>{COMPANY_INFO.email}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm print:border-0 print:p-0 print:shadow-none lg:grid-cols-12 lg:p-10">
          {/* Left Visual */}
          <div className="lg:col-span-5">
            <div
              className={`relative flex h-72 w-full items-center justify-center overflow-hidden rounded-xl border sm:h-80 ${
                product.imageBg === "dark"
                  ? "border-slate-800 bg-[#0d0e10]"
                  : "border-slate-200 bg-[#F1F5F9]"
              }`}
            >
              <img
                src={product.image}
                alt={product.name}
                className={`h-full w-full ${
                  product.imageFit === "contain" || product.imageBg === "dark"
                    ? "object-contain p-4"
                    : "object-cover object-center"
                }`}
              />
              <span className="absolute left-3 top-3 rounded-md bg-[#0F172A]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                {product.brand} • Made in Korea
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Alternate / Cross-Reference OEM Numbers
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.altOemNumbers.map((num) => (
                  <span
                    key={num}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                  >
                    <span className="tabular-nums">{num}</span>
                    <CopyTextButton
                      value={num}
                      compact
                      className="print:hidden"
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Info & Specs */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-md px-2.5 py-1 text-xs font-bold text-white ${
                  product.brand === "APC" ? "bg-[#DC2626]" : "bg-[#2563EB]"
                }`}
              >
                {product.brand}
              </span>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
                {product.maker}
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
                {product.fuelType}
              </span>
              <span className="tabular-nums ml-auto text-xs font-semibold text-slate-500">
                SKU: {product.sku}
              </span>
            </div>

            <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {product.summary}
            </p>

            {/* Technical Spec Grid */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th className="w-32 bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:w-40">
                      OEM Part No.
                    </th>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center justify-between gap-2 sm:justify-start">
                        <span className="tabular-nums font-bold text-slate-900">
                          {product.oemNumber}
                        </span>
                        <CopyTextButton
                          value={product.oemNumber}
                          label="Copy OEM"
                          className="print:hidden"
                        />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Engine Code
                    </th>
                    <td className="tabular-nums px-4 py-2.5 font-bold text-slate-900">
                      {product.engineCode} ({product.displacement}{" "}
                      {product.cylinders})
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Bore Diameter
                    </th>
                    <td className="tabular-nums px-4 py-2.5 text-slate-800">
                      {product.boreSizeMm}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Ring Spec
                    </th>
                    <td className="tabular-nums px-4 py-2.5 text-slate-800">
                      {product.ringSpec}
                    </td>
                  </tr>
                  {product.pinDiameterMm && (
                    <tr>
                      <th className="bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Wrist Pin Ø
                      </th>
                      <td className="tabular-nums px-4 py-2.5 text-slate-800">
                        {product.pinDiameterMm}
                      </td>
                    </tr>
                  )}
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Available Sizes
                    </th>
                    <td className="tabular-nums px-4 py-2.5 text-slate-800">
                      {product.oversizeOptions.join("  •  ")}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Applications
                    </th>
                    <td className="px-4 py-2.5 text-slate-800">
                      {product.applications.join(" • ")}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Highlights */}
            <ul className="mt-5 space-y-2">
              {product.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-2 text-sm text-slate-700"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 print:hidden">
              Note: APC Engine Pistons and KPR Piston Ring Sets are ordered and
              supplied separately.
            </p>

            {/* Direct B2B Inquiry Actions */}
            <div className="mt-5 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:flex-wrap print:hidden">
              <Link
                href={quoteHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C] sm:flex-1"
              >
                <span>Request Quote for This Part</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
                <PrintSpecButton />
                <Link
                  href="/catalogs"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 sm:px-5"
                >
                  <FileText className="h-4 w-4 text-slate-500" />
                  <span>PDF Catalogs</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Companion & Related Engine Parts */}
        {relatedParts.length > 0 && (
          <section className="mt-12 print:hidden">
            <div className="mb-5 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end sm:gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  {sameEngine.length > 0
                    ? `Same Engine (${product.engineCode}) & Related`
                    : `More ${product.maker} Models`}
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                  Related Engine Parts
                </h2>
              </div>
              <Link
                href={`/products?maker=${product.makerSlug}`}
                className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                <span>All {product.maker} parts</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedParts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
