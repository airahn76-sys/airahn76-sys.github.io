"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, FileText, Plus } from "lucide-react";
import type { ProductItem } from "@/data/products";
import {
  getMatchedCounterpart,
  parseRingDimensions,
  PRODUCTS,
} from "@/data/products";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CopyTextButton } from "@/components/CopyTextButton";
import { PrintSpecButton } from "@/components/PrintSpecButton";
import { ProductCard } from "@/components/ProductCard";
import { COMPANY_INFO } from "@/data/site";
import { useLang, useQuoteList } from "@/components/Providers";

export function ProductDetailClient({ product }: { product: ProductItem }) {
  const { t } = useLang();
  const { addItem } = useQuoteList();
  const [selectedSize, setSelectedSize] = useState(
    product.oversizeOptions[0] ?? "STD"
  );
  const [justAddedPair, setJustAddedPair] = useState(false);

  const interestParam =
    product.brand === "APC"
      ? "APC Pistons"
      : product.brand === "HDR"
      ? "HDR Rings"
      : "KPR Rings";

  const quoteHref = `/quote?interest=${encodeURIComponent(
    interestParam
  )}&oem=${encodeURIComponent(product.oemNumber)}&engine=${encodeURIComponent(
    product.engineCode
  )}&maker=${encodeURIComponent(product.maker)}&fuel=${encodeURIComponent(
    product.fuelType
  )}&size=${encodeURIComponent(selectedSize)}`;

  const brandRoute =
    product.brand === "APC" ? "/products/apc-pistons" : "/products/kpr-rings";
  const brandLabel =
    product.brand === "APC"
      ? t("APC Pistons", "Поршни APC", "مكابس APC")
      : product.brand === "HDR"
      ? t("HDR Rings", "Кольца HDR", "حلقات HDR")
      : t("KPR Ring Sets", "Кольца KPR", "حلقات KPR");

  const counterpart = getMatchedCounterpart(product);
  const ringBreakdown =
    product.brand === "KPR" ? parseRingDimensions(product.ringSpec) : null;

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

  const handleAddSingle = () => {
    addItem({
      productId: product.id,
      brand: product.brand,
      engineCode: product.engineCode,
      maker: product.maker,
      fuelType: product.fuelType,
      oemNumber: product.oemNumber,
      size: selectedSize,
    });
  };

  const handleAddPair = () => {
    if (!counterpart) return;
    handleAddSingle();
    addItem({
      productId: counterpart.id,
      brand: counterpart.brand,
      engineCode: counterpart.engineCode,
      maker: counterpart.maker,
      fuelType: counterpart.fuelType,
      oemNumber: counterpart.oemNumber,
      size: counterpart.oversizeOptions.includes(selectedSize)
        ? selectedSize
        : counterpart.oversizeOptions[0] ?? "STD",
    });
    setJustAddedPair(true);
    setTimeout(() => setJustAddedPair(false), 2000);
  };

  return (
    <div className="bg-[#F8FAFC] py-10 print:bg-white print:py-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: t("Home", "Главная", "الرئيسية"), href: "/" },
            { label: t("Products", "Продукция", "المنتجات"), href: "/products" },
            { label: brandLabel, href: brandRoute },
            { label: `${product.engineCode} (${product.oemNumber})` },
          ]}
        />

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
                alt={`${product.brand === "APC" ? "K-MAX APC" : "KPR"} ${product.name}`}
                className={`h-full w-full ${
                  product.imageFit === "contain" || product.imageBg === "dark"
                    ? "object-contain p-4"
                    : "object-cover object-center"
                }`}
              />
              <span
                dir="ltr"
                className="absolute start-3 top-3 rounded-md bg-[#0F172A]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white"
              >
                {product.brand === "APC"
                  ? "K-MAX / APC • Made in Korea"
                  : product.brand === "HDR"
                  ? "HDR • K-MAX Ring Brand"
                  : "KPR Ring Set"}
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {t(
                  "Alternate / Reference OEM Numbers",
                  "Кросс-номера OEM",
                  "أرقام OEM البديلة والمرجعية"
                )}
              </div>
              <div className="mt-2 flex flex-wrap gap-2" dir="ltr">
                {product.altOemNumbers.map((num) => (
                  <span
                    key={num}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                  >
                    <span className="tabular-nums">{num}</span>
                    <CopyTextButton value={num} compact className="print:hidden" />
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-slate-500">
                {t(
                  "Please verify engine code & bore measurement against your existing part before ordering.",
                  "Перед заказом сверьте код двигателя и диаметр цилиндра с текущей деталью.",
                  "يرجى التأكد من رمز المحرك وقياس القطر مقارنة بالقطعة الحالية قبل الطلب."
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-md px-2.5 py-1 text-xs font-bold text-white ${
                  product.brand === "APC"
                    ? "bg-[#672A24]"
                    : product.brand === "HDR"
                    ? "bg-[#036EB8]"
                    : "bg-[#DC2626]"
                }`}
              >
                {product.brand === "APC"
                  ? t(
                      "APC (K-MAX Piston Brand)",
                      "APC (бренд поршней K-MAX)",
                      "APC (علامة مكابس K-MAX)"
                    )
                  : product.brand === "HDR"
                  ? t(
                      "HDR (K-MAX Ring Brand)",
                      "HDR (бренд колец K-MAX)",
                      "HDR (علامة حلقات K-MAX)"
                    )
                  : t(
                      "KPR (Primary Ring Line)",
                      "KPR (основная линейка колец)",
                      "KPR (الخط الأساسي للحلقات)"
                    )}
              </span>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
                {product.maker}
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
                {product.fuelType}
              </span>
              <span className="ltr-val tabular-nums ms-auto text-xs font-semibold text-slate-500">
                SKU: {product.sku}
              </span>
            </div>

            <h1
              dir="ltr"
              className="mt-3 text-start font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
            >
              {product.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600" dir="ltr">
              {product.summary}
            </p>

            {/* Interactive Size Selector */}
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50/40 p-4 print:hidden">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-red-800">
                  {t(
                    "Select Size for Inquiry",
                    "Выберите размер для запроса",
                    "اختر المقاس للاستفسار"
                  )}
                </span>
                <span className="text-[11px] font-medium text-slate-600">
                  {t(
                    "Confirm live stock per size upon RFQ",
                    "Наличие уточняется по каждому размеру",
                    "تأكيد التوفر لكل مقاس عند عرض السعر"
                  )}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2" dir="ltr">
                {product.oversizeOptions.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`tabular-nums rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
                      selectedSize === sz
                        ? "border-[#DC2626] bg-[#DC2626] text-white shadow-sm"
                        : "border-slate-300 bg-white text-slate-800 hover:border-red-400"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-start text-sm">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th className="w-32 bg-slate-50 px-4 py-2.5 text-start text-xs font-semibold uppercase tracking-wide text-slate-500 sm:w-44">
                      {t("OEM Part No.", "Номер OEM", "رقم OEM")}
                    </th>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center justify-between gap-2 sm:justify-start" dir="ltr">
                        <span className="tabular-nums font-bold text-slate-900">
                          {product.oemNumber}
                        </span>
                        <CopyTextButton
                          value={product.oemNumber}
                          label={t("Copy OEM", "Копировать OEM", "نسخ OEM")}
                          className="print:hidden"
                        />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {t("Engine Code", "Код двигателя", "رمز المحرك")}
                    </th>
                    <td className="ltr-val tabular-nums px-4 py-2.5 font-bold text-slate-900">
                      {product.engineCode} ({product.displacement}{" "}
                      {product.cylinders})
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {t("Bore Diameter", "Диаметр цилиндра", "قطر الأسطوانة")}
                    </th>
                    <td className="ltr-val tabular-nums px-4 py-2.5 text-slate-800">
                      {product.boreSizeMm}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {t("Ring Spec", "Размер колец", "مقاس الحلقات")}
                    </th>
                    <td className="ltr-val tabular-nums px-4 py-2.5 text-slate-800">
                      {product.ringSpec}
                    </td>
                  </tr>
                  {product.pinDiameterMm && (
                    <tr>
                      <th className="bg-slate-50 px-4 py-2.5 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                        {t("Wrist Pin Ø", "Диаметр пальца", "قطر المسمار")}
                      </th>
                      <td className="ltr-val tabular-nums px-4 py-2.5 text-slate-800">
                        {product.pinDiameterMm}
                      </td>
                    </tr>
                  )}
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {t("Set Contents", "Комплектация", "محتويات الطقم")}
                    </th>
                    <td className="ltr-val px-4 py-2.5 text-slate-800">
                      {product.setContents ??
                        (product.brand === "APC"
                          ? t(
                              "Piston + wrist pin (snap rings per OEM spec)",
                              "Поршень + палец (стопоры по OEM)",
                              "مكبس + مسمار (حلقات تثبيت حسب المواصفات)"
                            )
                          : t(
                              "Top / 2nd / Oil ring set",
                              "Комплект колец Top / 2nd / Oil",
                              "طقم حلقات Top / 2nd / Oil"
                            ))}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {t("Available Sizes", "Доступные размеры", "المقاسات المتوفرة")}
                    </th>
                    <td className="ltr-val tabular-nums px-4 py-2.5 font-semibold text-slate-900">
                      {product.oversizeOptions.join("  •  ")}
                    </td>
                  </tr>
                  <tr>
                    <th className="bg-slate-50 px-4 py-2.5 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {t("Applications", "Применимость", "التطبيقات")}
                    </th>
                    <td className="ltr-val px-4 py-2.5 text-slate-800">
                      {product.applications.join(" • ")}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {ringBreakdown && (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-800">
                  {t(
                    "Ring Thickness Breakdown (Top / 2nd / Oil)",
                    "Толщина колец (Top / 2nd / Oil)",
                    "توزيع سماكة الحلقات (Top / 2nd / Oil)"
                  )}
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs" dir="ltr">
                  <div className="rounded-lg border border-blue-200 bg-white py-2">
                    <div className="text-[10px] font-semibold text-slate-500">
                      {t("Top Ring", "Верхнее (Top)", "الحلقة العليا")}
                    </div>
                    <div className="tabular-nums mt-0.5 font-bold text-slate-900">
                      {ringBreakdown.top}
                    </div>
                  </div>
                  <div className="rounded-lg border border-blue-200 bg-white py-2">
                    <div className="text-[10px] font-semibold text-slate-500">
                      {t("2nd Ring", "Среднее (2nd)", "الحلقة الثانية")}
                    </div>
                    <div className="tabular-nums mt-0.5 font-bold text-slate-900">
                      {ringBreakdown.second}
                    </div>
                  </div>
                  <div className="rounded-lg border border-blue-200 bg-white py-2">
                    <div className="text-[10px] font-semibold text-slate-500">
                      {t("Oil Ring", "Маслосъемное (Oil)", "حلقة الزيت")}
                    </div>
                    <div className="tabular-nums mt-0.5 font-bold text-slate-900">
                      {ringBreakdown.oil}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <ul className="mt-5 space-y-2" dir="ltr">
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

            {counterpart && (
              <div className="mt-5 flex flex-col gap-3 rounded-xl border border-blue-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    {t(
                      `Matched ${counterpart.brand === "KPR" ? "Ring Set" : "APC Piston"} for ${product.engineCode}`,
                      `Совместимый ${counterpart.brand === "KPR" ? "комплект колец KPR" : "поршень APC"} (${product.engineCode})`,
                      `${counterpart.brand === "KPR" ? "طقم حلقات KPR" : "مكبس APC"} مطابق لمحرك ${product.engineCode}`
                    )}
                  </p>
                  <Link
                    href={`/products/${counterpart.id}`}
                    dir="ltr"
                    className="mt-0.5 block truncate text-start text-sm font-bold text-slate-900 hover:text-blue-700"
                  >
                    {counterpart.name} ({counterpart.oemNumber})
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={handleAddPair}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                >
                  {justAddedPair ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {justAddedPair
                      ? t("Added Both!", "Оба добавлены!", "تمت الإضافة معاً!")
                      : t("Add Both to Quote List", "Добавить пару", "أضف الاثنين معاً")}
                  </span>
                </button>
              </div>
            )}

            <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 print:hidden">
              {t(
                "Note: APC Engine Pistons (K-MAX brand) and KPR / HDR Piston Ring Sets are ordered and invoiced separately.",
                "Примечание: поршни APC (бренд K-MAX) и комплекты колец KPR / HDR заказываются и выставляются отдельными позициями.",
                "ملاحظة: يتم طلب وفوترة مكابس APC (علامة K-MAX) وحلقات KPR / HDR بشكل منفصل."
              )}
            </p>

            <div className="mt-5 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:flex-wrap print:hidden">
              <button
                type="button"
                onClick={handleAddSingle}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#0F172A] bg-[#0F172A] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-800 sm:flex-1"
              >
                <Plus className="h-4 w-4" />
                <span>
                  {t(
                    `Add ${selectedSize} to Quote List`,
                    `Добавить ${selectedSize} в запрос`,
                    `أضف ${selectedSize} لقائمة السعر`
                  )}
                </span>
              </button>
              <Link
                href={quoteHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C] sm:flex-1"
              >
                <span>{t("Request Quote Now", "Запросить цену", "اطلب عرض سعر")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
                <PrintSpecButton />
                <Link
                  href="/catalogs"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 sm:px-5"
                >
                  <FileText className="h-4 w-4 text-slate-500" />
                  <span>{t("Catalogs", "Каталоги", "الكتالوجات")}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {relatedParts.length > 0 && (
          <section className="mt-12 print:hidden">
            <div className="mb-5 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end sm:gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  {sameEngine.length > 0
                    ? t(
                        `Same Engine (${product.engineCode}) & Related`,
                        `Тот же двигатель (${product.engineCode}) и похожие`,
                        `نفس المحرك (${product.engineCode}) وأصناف مشابهة`
                      )
                    : t(
                        `More ${product.maker} Models`,
                        `Другие модели ${product.maker}`,
                        `المزيد من موديلات ${product.maker}`
                      )}
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                  {t("Related Engine Parts", "Похожие позиции", "قطع محركات ذات صلة")}
                </h2>
              </div>
              <Link
                href={`/products?maker=${product.makerSlug}`}
                className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                <span>
                  {t(
                    `All ${product.maker} parts`,
                    `Все детали ${product.maker}`,
                    `كل قطع ${product.maker}`
                  )}
                </span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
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
