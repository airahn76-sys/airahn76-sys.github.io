"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, FileText, Plus } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { useLang, useQuoteList } from "@/components/Providers";

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const { t } = useLang();
  const { addItem, hasProductOem } = useQuoteList();
  const inList = hasProductOem(product.oemNumber, product.brand);

  const brandBadgeClass =
    product.brand === "APC"
      ? "bg-[#672A24]/10 text-[#672A24] border-[#672A24]/25"
      : product.brand === "HDR"
      ? "bg-[#036EB8]/10 text-[#036EB8] border-[#036EB8]/30"
      : "bg-red-50 text-[#DC2626] border-red-200";

  const handleAdd = () => {
    addItem({
      productId: product.id,
      brand: product.brand,
      engineCode: product.engineCode,
      maker: product.maker,
      fuelType: product.fuelType,
      oemNumber: product.oemNumber,
      size: product.oversizeOptions[0] ?? "STD",
    });
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-lg">
      <Link href={`/products/${product.id}`} className="block p-3 pb-0">
        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-slate-800 bg-[#0F172A] bg-industrial-grid">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.10)_0%,transparent_72%)]" />
          <img
            src={product.image}
            alt={`${product.brand === "APC" ? "K-MAX APC" : "KPR"} ${product.name}`}
            loading="lazy"
            className={`relative h-full w-full transition-transform duration-300 group-hover:scale-105 ${
              product.imageFit === "contain"
                ? "object-contain px-5 py-4"
                : "object-cover object-center"
            }`}
          />
          <span
            dir="ltr"
            className="absolute end-2 top-2 rounded bg-[#0F172A]/85 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white backdrop-blur-sm"
          >
            {product.brand === "APC"
              ? "APC • KOREA"
              : product.brand === "HDR"
              ? "HDR • K-MAX"
              : "KPR RING"}
          </span>
          <span
            dir="ltr"
            className="tabular-nums absolute bottom-2 start-2 rounded bg-[#0F172A]/85 px-2 py-0.5 text-[10px] font-semibold text-slate-200 backdrop-blur-sm"
          >
            {product.engineCode} • Ø {product.boreSizeMm}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide ${brandBadgeClass}`}
          >
            {product.brand === "APC"
              ? t("APC (K-MAX)", "APC (K-MAX)", "APC (K-MAX)")
              : product.brand === "HDR"
              ? "HDR (K-MAX)"
              : "KPR"}
          </span>
          <span className="inline-flex rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
            {product.maker}
          </span>
          <span className="inline-flex rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {product.fuelType === "Diesel"
              ? t("Diesel", "Дизель", "ديزل")
              : product.fuelType === "Gasoline"
              ? t("Gasoline", "Бензин", "بنزين")
              : product.fuelType}
          </span>
        </div>

        <Link
          href={`/products/${product.id}`}
          dir="ltr"
          className="text-start font-display text-[15px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-700"
        >
          {product.name}
        </Link>

        <div className="mt-2.5 flex flex-wrap items-center gap-1">
          <div className="flex flex-wrap gap-1" dir="ltr">
            {product.oversizeOptions.map((sz) => (
              <span
                key={sz}
                className={`tabular-nums rounded border px-1.5 py-0.5 text-[10px] font-bold ${
                  sz === "STD"
                    ? "border-slate-200 bg-slate-100 text-slate-700"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {sz}
              </span>
            ))}
          </div>
          <span className="ms-auto text-[10px] font-medium text-slate-400">
            {t("Stock inquiry", "По запросу", "حسب التوفر")}
          </span>
        </div>

        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs">
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              {t("Engine Code", "Код двигателя", "رمز المحرك")}
            </dt>
            <dd className="ltr-val tabular-nums font-bold text-slate-900">
              {product.engineCode}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              {t("OEM Part No.", "Номер OEM", "رقم OEM")}
            </dt>
            <dd className="ltr-val tabular-nums font-bold text-slate-900">
              {product.oemNumber}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              {t("Bore Size", "Диаметр", "قطر الأسطوانة")}
            </dt>
            <dd className="ltr-val tabular-nums font-medium text-slate-700">
              {product.boreSizeMm}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              {t("Ring Spec", "Кольца", "مقاس الحلقات")}
            </dt>
            <dd
              className="ltr-val tabular-nums truncate font-medium text-slate-700"
              title={product.ringSpec}
            >
              {product.ringSpec}
            </dd>
          </div>
        </dl>

        <p className="mt-2.5 line-clamp-1 text-xs text-slate-500">
          {t("Fits:", "Применимость:", "متوافق مع:")}{" "}
          <span className="ltr-val">{product.applications.join(", ")}</span>
        </p>

        <div className="mt-auto flex items-center gap-2 pt-4">
          <Link
            href={`/products/${product.id}`}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{t("Specs", "Детали", "المواصفات")}</span>
          </Link>
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex flex-1 items-center justify-center gap-1 rounded-lg px-2.5 py-2 text-xs font-bold transition-colors ${
              inList
                ? "border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                : "bg-[#DC2626] text-white hover:bg-[#B91C1C]"
            }`}
          >
            {inList ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>{t("In List", "В списке", "تمت الإضافة")}</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>{t("Add Quote", "В запрос", "أضف للتسعير")}</span>
              </>
            )}
          </button>
        </div>

        <Link
          href={`/quote?interest=${encodeURIComponent(
            product.brand === "APC" ? "APC Pistons" : "KPR Rings"
          )}&oem=${encodeURIComponent(
            product.oemNumber
          )}&engine=${encodeURIComponent(
            product.engineCode
          )}&maker=${encodeURIComponent(
            product.maker
          )}&fuel=${encodeURIComponent(product.fuelType)}`}
          className="mt-2 inline-flex items-center justify-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#DC2626]"
        >
          <span>{t("Quick single-item RFQ", "Быстрый запрос по позиции", "طلب سعر فوري للصنف")}</span>
          <ArrowRight className="h-3 w-3 rtl:rotate-180" />
        </Link>
      </div>
    </article>
  );
}
