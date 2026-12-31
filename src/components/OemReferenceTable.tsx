"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, Search, X } from "lucide-react";
import { filterProducts, PRODUCTS, SIZE_FILTER_OPTIONS } from "@/data/products";
import { CopyTextButton } from "@/components/CopyTextButton";
import { useLang, useQuoteList } from "@/components/Providers";

export function OemReferenceTable() {
  const { t } = useLang();
  const { addItem, hasProductOem } = useQuoteList();
  const [query, setQuery] = useState("");
  const [maker, setMaker] = useState<"all" | "hyundai" | "kia" | "gm-daewoo">("all");
  const [brand, setBrand] = useState<"all" | "APC" | "KPR">("all");
  const [size, setSize] = useState<string>("all");

  const rows = useMemo(
    () =>
      filterProducts({
        q: query,
        maker,
        brand: brand === "all" ? "all" : brand.toLowerCase(),
        size,
      }),
    [query, maker, brand, size]
  );

  const isExactMatch = (oem: string, engine: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return false;
    return oem.toLowerCase() === q || engine.toLowerCase() === q;
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-5">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {t(
                "OEM Cross-Reference & Oversize Finder",
                "Таблица кросс-номеров OEM и размеров",
                "جدول أرقام OEM والمقاسات الزائدة"
              )}
            </h2>
            <p className="tabular-nums text-xs text-slate-500">
              {t(
                `Showing ${rows.length} of ${PRODUCTS.length} featured references (full list supplied on inquiry)`,
                `Показано ${rows.length} из ${PRODUCTS.length} базовых позиций (полный список — по запросу)`,
                `عرض ${rows.length} من أصل ${PRODUCTS.length} صنف مرجعي (القائمة الكاملة عند الطلب)`
              )}
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>{t("Open Card Grid", "Сетка карточек", "عرض البطاقات")}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 focus-within:border-blue-600 focus-within:bg-white">
            <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                "Filter by engine, OEM, model, or size (+0.25)...",
                "Фильтр по двигателю, OEM, модели или размеру (+0.25)...",
                "تصفية حسب المحرك أو OEM أو الطراز أو المقاس (+0.25)..."
              )}
              aria-label="Filter OEM cross-reference table"
              className="w-full bg-transparent text-xs text-slate-900 outline-none placeholder:text-slate-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear table search"
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5" dir="ltr">
            {(
              [
                ["all", t("All", "Все", "الكل")],
                ["APC", "APC"],
                ["KPR", "KPR"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setBrand(val)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  brand === val
                    ? "bg-[#0F172A] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {label}
              </button>
            ))}
            <span className="mx-0.5 self-center text-slate-200">|</span>
            {SIZE_FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSize(opt.value)}
                className={`tabular-nums rounded-md px-2 py-1 text-[11px] font-bold transition-colors ${
                  size === opt.value
                    ? "bg-[#DC2626] text-white"
                    : "bg-red-50/70 text-red-700 hover:bg-red-100"
                }`}
              >
                {opt.value === "all"
                  ? t("All Sizes", "Все размеры", "كل المقاسات")
                  : opt.label}
              </button>
            ))}
            <span className="mx-0.5 self-center text-slate-200">|</span>
            {(
              [
                ["all", t("All Makers", "Все марки", "كل الشركات")],
                ["hyundai", "Hyundai"],
                ["kia", "Kia"],
                ["gm-daewoo", "GM Daewoo"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setMaker(val)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  maker === val
                    ? "bg-[#2563EB] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile stacked OEM cards */}
      <div className="divide-y divide-slate-100 md:hidden">
        {rows.length > 0 ? (
          rows.map((item) => {
            const added = hasProductOem(item.oemNumber, item.brand);
            return (
              <div key={item.id} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5" dir="ltr">
                    <Link
                      href={`/products/${item.id}`}
                      className="tabular-nums font-display text-sm font-extrabold text-slate-900 hover:text-blue-600"
                    >
                      {item.engineCode}
                    </Link>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        item.brand === "APC"
                          ? "bg-[#672A24]/10 text-[#672A24]"
                          : item.brand === "HDR"
                          ? "bg-[#036EB8]/10 text-[#036EB8]"
                          : "bg-red-50 text-[#DC2626]"
                      }`}
                    >
                      {item.brand}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">
                      {item.maker} • {item.fuelType}
                    </span>
                  </div>
                  <span className="ltr-val tabular-nums text-[11px] font-semibold text-slate-600">
                    Ø {item.boreSizeMm}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1" dir="ltr">
                  {item.oversizeOptions.map((sz) => (
                    <span
                      key={sz}
                      className="tabular-nums rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                    >
                      {sz}
                    </span>
                  ))}
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900" dir="ltr">
                    <span className="tabular-nums">{item.oemNumber}</span>
                    <CopyTextButton value={item.oemNumber} compact />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        productId: item.id,
                        brand: item.brand,
                        engineCode: item.engineCode,
                        maker: item.maker,
                        fuelType: item.fuelType,
                        oemNumber: item.oemNumber,
                        size: size !== "all" ? size : item.oversizeOptions[0] ?? "STD",
                      })
                    }
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold ${
                      added
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-[#DC2626] text-white"
                    }`}
                  >
                    {added ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                    <span>{added ? t("Added", "В списке", "أُضيف") : t("Quote List", "В запрос", "أضف للسعر")}</span>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="px-4 py-10 text-center text-xs text-slate-500">
            {t("No matching featured reference.", "Совпадений не найдено.", "لا توجد نتائج مطابقة.")}{" "}
            <Link
              href={`/quote${query ? `?oem=${encodeURIComponent(query)}` : ""}`}
              className="font-semibold text-[#DC2626] hover:underline"
            >
              {t("Send photo / OEM check →", "Запросить по фото / OEM →", "أرسل صورة / رقم OEM →")}
            </Link>
          </div>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block" dir="ltr">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-3.5 py-3">{t("Engine", "Двигатель", "المحرك")}</th>
              <th className="px-3.5 py-3">{t("Maker / Fuel", "Марка / Топливо", "الشركة / الوقود")}</th>
              <th className="px-3.5 py-3">{t("Line", "Линия", "الفئة")}</th>
              <th className="px-3.5 py-3">{t("OEM Part No.", "Номер OEM", "رقم OEM")}</th>
              <th className="px-3.5 py-3">{t("Sizes", "Размеры", "المقاسات")}</th>
              <th className="px-3.5 py-3 text-right">{t("Quote Action", "Запрос", "إجراء التسعير")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length > 0 ? (
              rows.map((item) => {
                const exact = isExactMatch(item.oemNumber, item.engineCode);
                const added = hasProductOem(item.oemNumber, item.brand);
                return (
                  <tr
                    key={item.id}
                    className={`transition-colors hover:bg-slate-50 ${
                      exact ? "bg-blue-50/40" : ""
                    }`}
                  >
                    <td className="tabular-nums px-3.5 py-2.5 font-bold text-slate-900">
                      <Link
                        href={`/products/${item.id}`}
                        className="hover:text-blue-600 hover:underline"
                      >
                        {item.engineCode}
                      </Link>
                      {exact && (
                        <span className="ml-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold text-emerald-800">
                          {t("EXACT", "ТОЧНО", "مطابق")}
                        </span>
                      )}
                      <div className="text-[10px] font-normal text-slate-500">
                        Ø {item.boreSizeMm}
                      </div>
                    </td>
                    <td className="px-3.5 py-2.5 text-slate-700">
                      <div>{item.maker}</div>
                      <div className="text-[10px] text-slate-500">
                        {item.fuelType}
                      </div>
                    </td>
                    <td className="px-3.5 py-2.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          item.brand === "APC"
                            ? "bg-[#672A24]/10 text-[#672A24]"
                            : item.brand === "HDR"
                            ? "bg-[#036EB8]/10 text-[#036EB8]"
                            : "bg-red-50 text-[#DC2626]"
                        }`}
                      >
                        {item.brand}
                      </span>
                    </td>
                    <td className="tabular-nums px-3.5 py-2.5">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                        <span>{item.oemNumber}</span>
                        <CopyTextButton value={item.oemNumber} compact />
                      </div>
                    </td>
                    <td className="tabular-nums px-3.5 py-2.5">
                      <div className="flex flex-wrap gap-1">
                        {item.oversizeOptions.map((sz) => (
                          <span
                            key={sz}
                            className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700"
                          >
                            {sz.replace(" mm", "")}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-3.5 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            productId: item.id,
                            brand: item.brand,
                            engineCode: item.engineCode,
                            maker: item.maker,
                            fuelType: item.fuelType,
                            oemNumber: item.oemNumber,
                            size:
                              size !== "all"
                                ? size
                                : item.oversizeOptions[0] ?? "STD",
                          })
                        }
                        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                          added
                            ? "border border-emerald-300 bg-emerald-50 text-emerald-700"
                            : "bg-[#DC2626] text-white hover:bg-[#B91C1C]"
                        }`}
                      >
                        {added ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <Plus className="h-3 w-3" />
                        )}
                        <span>
                          {added
                            ? t("In Quote List", "В списке", "تمت الإضافة")
                            : t("Add to Quote", "В запрос", "أضف للتسعير")}
                        </span>
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-xs text-slate-500"
                >
                  {t("No matching featured reference found.", "Совпадений не найдено.", "لا توجد نتائج مطابقة.")}{" "}
                  <Link
                    href={`/quote${query ? `?oem=${encodeURIComponent(query)}` : ""}`}
                    className="font-semibold text-[#DC2626] hover:underline"
                  >
                    {t(
                      `Ask export sales to check ${query ? `"${query}"` : "your OEM / photo"} →`,
                      `Запросить проверку ${query ? `"${query}"` : "OEM / фото"} →`,
                      `اطلب التحقق من ${query ? `"${query}"` : "الرقم / الصورة"} →`
                    )}
                  </Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
