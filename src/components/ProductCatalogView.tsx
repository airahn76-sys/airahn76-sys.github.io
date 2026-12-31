"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  ArrowUpDown,
  ChevronDown,
  Filter,
  PackageSearch,
  RotateCcw,
  Search,
} from "lucide-react";
import { filterProducts, PRODUCTS, SIZE_FILTER_OPTIONS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useLang } from "@/components/Providers";

interface ProductCatalogViewProps {
  lockedBrand?: "apc" | "kpr";
  showBrandFilter?: boolean;
}

const BRAND_OPTIONS = [
  { value: "all", label: "All Lines" },
  { value: "apc", label: "APC Pistons" },
  { value: "kpr", label: "KPR Rings" },
];

const MAKER_OPTIONS = [
  { value: "all", label: "All Makers" },
  { value: "hyundai", label: "Hyundai" },
  { value: "kia", label: "Kia" },
  { value: "gm-daewoo", label: "GM Daewoo" },
];

const FUEL_OPTIONS = [
  { value: "all", label: "All Fuels" },
  { value: "diesel", label: "Diesel" },
  { value: "gasoline", label: "Gasoline" },
  { value: "lpi", label: "LPI" },
];

type SortMode = "default" | "engine-asc" | "bore-asc" | "bore-desc";

function parseBore(boreStr: string): number {
  const num = parseFloat(boreStr);
  return Number.isFinite(num) ? num : 0;
}

export function ProductCatalogView({
  lockedBrand,
  showBrandFilter = true,
}: ProductCatalogViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useLang();

  const urlQuery = searchParams.get("q") ?? "";
  const urlMaker = (searchParams.get("maker") ?? "all").toLowerCase();
  const urlFuel = (searchParams.get("fuel") ?? "all").toLowerCase();
  const urlSize = searchParams.get("size") ?? "all";
  const urlBrand =
    lockedBrand ?? (searchParams.get("brand") ?? "all").toLowerCase();

  const [localSearch, setLocalSearch] = useState(urlQuery);
  const [sortMode, setSortMode] = useState<SortMode>("default");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setLocalSearch(urlQuery);
  }, [urlQuery]);

  const updateParams = (next: {
    q?: string;
    maker?: string;
    fuel?: string;
    brand?: string;
    size?: string;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    const merged = {
      q: next.q !== undefined ? next.q : urlQuery,
      maker: next.maker !== undefined ? next.maker : urlMaker,
      fuel: next.fuel !== undefined ? next.fuel : urlFuel,
      size: next.size !== undefined ? next.size : urlSize,
      brand:
        lockedBrand !== undefined
          ? undefined
          : next.brand !== undefined
          ? next.brand
          : urlBrand,
    };

    if (merged.q && merged.q.trim()) params.set("q", merged.q.trim());
    else params.delete("q");

    if (merged.maker && merged.maker !== "all") params.set("maker", merged.maker);
    else params.delete("maker");

    if (merged.fuel && merged.fuel !== "all") params.set("fuel", merged.fuel);
    else params.delete("fuel");

    if (merged.size && merged.size !== "all") params.set("size", merged.size);
    else params.delete("size");

    if (merged.brand && merged.brand !== "all") params.set("brand", merged.brand);
    else params.delete("brand");

    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleReset = () => {
    setLocalSearch("");
    setSortMode("default");
    router.replace(pathname, { scroll: false });
  };

  const filtered = useMemo(() => {
    const base = filterProducts({
      q: urlQuery,
      maker: urlMaker,
      fuel: urlFuel,
      brand: urlBrand,
      size: urlSize,
    });
    if (sortMode === "engine-asc") {
      return [...base].sort((a, b) => a.engineCode.localeCompare(b.engineCode));
    }
    if (sortMode === "bore-asc") {
      return [...base].sort(
        (a, b) => parseBore(a.boreSizeMm) - parseBore(b.boreSizeMm)
      );
    }
    if (sortMode === "bore-desc") {
      return [...base].sort(
        (a, b) => parseBore(b.boreSizeMm) - parseBore(a.boreSizeMm)
      );
    }
    return base;
  }, [urlQuery, urlMaker, urlFuel, urlBrand, urlSize, sortMode]);

  const totalPool = lockedBrand
    ? PRODUCTS.filter(
        (p) => p.brand.toLowerCase().replace(/\s+/g, "-") === lockedBrand
      ).length
    : PRODUCTS.length;

  const hasActiveFilters =
    Boolean(urlQuery) ||
    urlMaker !== "all" ||
    urlFuel !== "all" ||
    urlSize !== "all" ||
    sortMode !== "default" ||
    (!lockedBrand && urlBrand !== "all");

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateParams({ q: localSearch });
            }}
            className="flex flex-1 items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 focus-within:border-blue-600 focus-within:bg-white"
          >
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                updateParams({ q: e.target.value });
              }}
              placeholder={t(
                "Search OEM, engine (D4CB diesel), model, or size (+0.50)...",
                "Поиск по OEM, двигателю (D4CB diesel), модели или размеру (+0.50)...",
                "ابحث برقم OEM أو رمز المحرك أو الطراز أو المقاس (+0.50)..."
              )}
              aria-label="Filter catalog products"
              className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
          </form>

          <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-end">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 sm:hidden"
            >
              <Filter className="h-3.5 w-3.5" />
              <span>{t("Filters", "Фильтры", "تصفية")}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  mobileFiltersOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Sort products"
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600"
              >
                <option value="default">{t("Featured", "Популярные", "المميزة")}</option>
                <option value="engine-asc">{t("Engine (A–Z)", "Код (A–Z)", "المحرك (A–Z)")}</option>
                <option value="bore-asc">{t("Bore (Low–High)", "Диаметр ↑", "القطر ↑")}</option>
                <option value="bore-desc">{t("Bore (High–Low)", "Диаметр ↓", "القطر ↓")}</option>
              </select>
            </label>

            <span className="ltr-val tabular-nums text-xs font-semibold text-slate-600">
              <span className="text-slate-900">{filtered.length}</span> / {totalPool}{" "}
              {t("refs", "поз.", "صنف")}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{t("Reset", "Сброс", "مسح")}</span>
              </button>
            )}
          </div>
        </div>

        <div
          className={`mt-4 flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-100 pt-4 sm:flex ${
            mobileFiltersOpen ? "flex" : "hidden"
          }`}
        >
          {showBrandFilter && !lockedBrand && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="me-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <Filter className="h-3 w-3" /> {t("Line", "Линия", "الفئة")}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {BRAND_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateParams({ brand: opt.value })}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      urlBrand === opt.value
                        ? "bg-[#0F172A] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {opt.value === "all"
                      ? t("All Lines", "Все линии", "كل الفئات")
                      : opt.value === "apc"
                      ? t("APC Pistons", "Поршни APC", "مكابس APC")
                      : t("KPR Rings", "Кольца KPR", "حلقات KPR")}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="me-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t("Size", "Размер", "المقاس")}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {SIZE_FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => updateParams({ size: opt.value })}
                  className={`tabular-nums rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                    urlSize.toLowerCase() === opt.value.toLowerCase()
                      ? "bg-[#DC2626] text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:text-red-700"
                  }`}
                >
                  {opt.value === "all"
                    ? t("All Sizes", "Все размеры", "كل المقاسات")
                    : opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="me-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t("Maker", "Марка", "الشركة")}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {MAKER_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => updateParams({ maker: opt.value })}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    urlMaker === opt.value
                      ? "bg-[#2563EB] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {opt.value === "all"
                    ? t("All Makers", "Все марки", "كل الشركات")
                    : opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="me-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t("Fuel", "Топливо", "الوقود")}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {FUEL_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => updateParams({ fuel: opt.value })}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    urlFuel === opt.value
                      ? "bg-[#0F172A] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {opt.value === "all"
                    ? t("All Fuels", "Все виды", "كل الأنواع")
                    : opt.value === "diesel"
                    ? t("Diesel", "Дизель", "ديزل")
                    : opt.value === "gasoline"
                    ? t("Gasoline", "Бензин", "بنزين")
                    : opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {filtered.length > 0 ? (
        <>
          <p className="text-xs text-slate-500">
            {t(
              "Online cards show featured reference SKUs only. Looking for another engine code or oversize? Send your OEM list or photo to confirm availability.",
              "На сайте представлены базовые позиции. Нужен другой двигатель или ремонтный размер? Отправьте список OEM или фото для проверки наличия.",
              "تعرض البطاقات أصنافاً مرجعية مختارة. هل تبحث عن محرك أو مقاس آخر؟ أرسل قائمة OEM أو صورة القطعة للتأكد من التوفر."
            )}
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <PackageSearch className="mx-auto h-10 w-10 text-slate-400" />
          <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
            {t(
              "No matching featured reference found",
              "Совпадений в базовом каталоге не найдено",
              "لم يتم العثور على صنف مطابق"
            )}
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            {t(
              "Don't know the exact part number? Send us your vehicle model, year, engine code, or piston/box photos with the size you need.",
              "Не знаете точный номер OEM? Отправьте модель, год, код двигателя или фото поршня/коробки с нужным размером.",
              "لا تعرف رقم القطعة؟ أرسل طراز السيارة والسنة ورمز المحرك أو صورة المكبس مع المقاس المطلوب."
            )}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              {t("Clear All Filters", "Сбросить фильтры", "إلغاء التصفية")}
            </button>
            <button
              type="button"
              onClick={() =>
                router.push(
                  urlQuery.trim()
                    ? `/quote?oem=${encodeURIComponent(urlQuery.trim())}`
                    : "/quote"
                )
              }
              className="rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white hover:bg-[#B91C1C]"
            >
              {urlQuery.trim()
                ? t(
                    `Request Check for "${urlQuery.trim()}"`,
                    `Запросить проверку "${urlQuery.trim()}"`,
                    `اطلب فحص "${urlQuery.trim()}"`
                  )
                : t("Send Photo / OEM Check", "Запросить по фото / OEM", "أرسل صورة / رقم OEM")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
