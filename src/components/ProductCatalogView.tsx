"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  ArrowUpDown,
  Filter,
  PackageSearch,
  RotateCcw,
  Search,
} from "lucide-react";
import { filterProducts, PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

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

  const urlQuery = searchParams.get("q") ?? "";
  const urlMaker = (searchParams.get("maker") ?? "all").toLowerCase();
  const urlFuel = (searchParams.get("fuel") ?? "all").toLowerCase();
  const urlBrand =
    lockedBrand ?? (searchParams.get("brand") ?? "all").toLowerCase();

  const [localSearch, setLocalSearch] = useState(urlQuery);
  const [sortMode, setSortMode] = useState<SortMode>("default");

  // Keep search input synchronized with browser back/forward navigation
  useEffect(() => {
    setLocalSearch(urlQuery);
  }, [urlQuery]);

  const updateParams = (next: {
    q?: string;
    maker?: string;
    fuel?: string;
    brand?: string;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    const merged = {
      q: next.q !== undefined ? next.q : urlQuery,
      maker: next.maker !== undefined ? next.maker : urlMaker,
      fuel: next.fuel !== undefined ? next.fuel : urlFuel,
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
  }, [urlQuery, urlMaker, urlFuel, urlBrand, sortMode]);

  const totalPool = lockedBrand
    ? PRODUCTS.filter(
        (p) => p.brand.toLowerCase().replace(/\s+/g, "-") === lockedBrand
      ).length
    : PRODUCTS.length;

  const hasActiveFilters =
    Boolean(urlQuery) ||
    urlMaker !== "all" ||
    urlFuel !== "all" ||
    sortMode !== "default" ||
    (!lockedBrand && urlBrand !== "all");

  return (
    <div className="space-y-6">
      {/* Filter Control Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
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
              placeholder="Search OEM No., engine, or model..."
              aria-label="Filter catalog products"
              className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
          </form>

          <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Sort products"
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-800 outline-none focus:border-blue-600"
              >
                <option value="default">Sort: Featured</option>
                <option value="engine-asc">Engine Code (A–Z)</option>
                <option value="bore-asc">Bore Size (Low–High)</option>
                <option value="bore-desc">Bore Size (High–Low)</option>
              </select>
            </label>

            <span className="tabular-nums text-xs font-semibold text-slate-600">
              Showing{" "}
              <span className="text-slate-900">{filtered.length}</span> of{" "}
              {totalPool} items
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-100 pt-4">
          {showBrandFilter && !lockedBrand && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <Filter className="h-3 w-3" /> Line
              </span>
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
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Maker
            </span>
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
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Fuel
            </span>
            {FUEL_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateParams({ fuel: opt.value })}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  urlFuel === opt.value
                    ? "bg-[#DC2626] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <PackageSearch className="mx-auto h-10 w-10 text-slate-400" />
          <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
            No matching parts found in sample catalog
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            We produce a much wider range of Korean engine pistons and ring sets
            beyond the highlighted online SKUs. Send us your OEM number for a
            fast direct check.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Clear All Filters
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
                ? `Request Check for "${urlQuery.trim()}"`
                : "Request OEM Check"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
