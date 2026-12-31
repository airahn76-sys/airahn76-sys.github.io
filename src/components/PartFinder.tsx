"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Camera, ChevronDown, Check } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useLang } from "@/components/Providers";

interface PartFinderProps {
  initialQuery?: string;
  placeholder?: string;
  buttonLabel?: string;
  theme?: "dark" | "light";
  showFilters?: boolean;
  onSearchSubmit?: (query: string) => void;
}

export function PartFinder({
  initialQuery = "",
  placeholder,
  buttonLabel,
  theme = "dark",
  showFilters = false,
  onSearchSubmit,
}: PartFinderProps) {
  const router = useRouter();
  const { t } = useLang();
  const [query, setQuery] = useState(initialQuery);
  const [maker, setMaker] = useState("all");
  const [size, setSize] = useState("all");
  const [focused, setFocused] = useState(false);
  const [openMenu, setOpenMenu] = useState<"maker" | "size" | null>(null);
  const filterWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        filterWrapRef.current &&
        !filterWrapRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const makerOptions = [
    { value: "all", label: t("All Makers", "Все марки", "كل الشركات") },
    { value: "hyundai", label: "Hyundai" },
    { value: "kia", label: "Kia" },
    { value: "gm-daewoo", label: "GM Daewoo" },
  ];

  const sizeOptions = [
    { value: "all", label: t("All Sizes", "Все размеры", "كل المقاسات") },
    { value: "STD", label: "STD" },
    { value: "+0.25", label: "+0.25 mm" },
    { value: "+0.50", label: "+0.50 mm" },
  ];

  const activeMakerLabel =
    makerOptions.find((o) => o.value === maker)?.label ?? makerOptions[0].label;
  const activeSizeLabel =
    sizeOptions.find((o) => o.value === size)?.label ?? sizeOptions[0].label;

  const resolvedPlaceholder =
    placeholder ??
    t(
      "Search OEM No., Engine Code (D4CB, G4KD), Vehicle or Size (+0.25)...",
      "Поиск по OEM, коду двигателя (D4CB, G4KD), модели или размеру (+0.25)...",
      "ابحث برقم OEM أو رمز المحرك (D4CB) أو الطراز أو المقاس (+0.25)..."
    );

  const resolvedButtonLabel = buttonLabel ?? t("Find Parts", "Найти", "ابحث الآن");

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return PRODUCTS.filter((p) =>
      [p.engineCode, p.oemNumber, ...p.altOemNumbers, p.maker, ...p.applications]
        .join(" ")
        .toLowerCase()
        .includes(q)
    ).slice(0, 5);
  }, [query]);

  const navigateSearch = (
    nextQuery: string,
    nextMaker = maker,
    nextSize = size
  ) => {
    const trimmed = nextQuery.trim();
    if (onSearchSubmit) {
      onSearchSubmit(trimmed);
      return;
    }
    const params = new URLSearchParams();
    if (trimmed) params.set("q", trimmed);
    if (nextMaker !== "all") params.set("maker", nextMaker);
    if (nextSize !== "all") params.set("size", nextSize);
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFocused(false);
    setOpenMenu(null);
    navigateSearch(query);
  };

  const quickTerms: { label: string; q?: string; size?: string; accent?: boolean }[] = [
    { label: "D4CB", q: "D4CB" },
    { label: "G4KD", q: "G4KD" },
    { label: "23410-4A900", q: "23410-4A900" },
    { label: "Z20S1", q: "Z20S1" },
    { label: "+0.25 mm", size: "+0.25", accent: true },
    { label: "+0.50 mm", size: "+0.50", accent: true },
    { label: "L4KA", q: "L4KA" },
  ];

  return (
    <div className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className={`flex flex-col gap-2 rounded-xl border p-2 transition-all lg:flex-row lg:items-center ${
          theme === "dark"
            ? "border-white/90 bg-white shadow-2xl shadow-black/30 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/30"
            : "border-slate-300 bg-white shadow-xl shadow-slate-900/5 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20"
        }`}
      >
        <div className="relative flex h-11 flex-1 items-center gap-2.5 px-3">
          <Search className="h-5 w-5 shrink-0 text-slate-500" />
          <input
            type="text"
            value={query}
            onFocus={() => {
              setFocused(true);
              setOpenMenu(null);
            }}
            onBlur={() => setTimeout(() => setFocused(false), 160)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={resolvedPlaceholder}
            aria-label={resolvedPlaceholder}
            className="h-full w-full bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-500"
          />

          {focused && suggestions.length > 0 && (
            <ul
              role="listbox"
              className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
            >
              {suggestions.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/products/${item.id}`}
                    className="flex items-center justify-between gap-2 border-b border-slate-100 px-3.5 py-2.5 text-start text-xs transition-colors last:border-b-0 hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <span className="ltr-val tabular-nums font-bold text-slate-900">
                        {item.engineCode}
                      </span>{" "}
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
                      <span className="ltr-val ms-1.5 text-slate-500">
                        {item.maker} · {item.oemNumber}
                      </span>
                    </div>
                    <span className="ltr-val tabular-nums shrink-0 text-[10px] font-semibold text-slate-500">
                      {item.oversizeOptions.join(" / ")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {showFilters && (
          <div
            ref={filterWrapRef}
            className="flex shrink-0 items-center gap-2 border-t border-slate-200 pt-2 lg:h-11 lg:border-s lg:border-t-0 lg:ps-2 lg:pt-0"
          >
            {/* Maker Custom Dropdown */}
            <div className="relative flex-1 lg:w-36 lg:flex-none">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={openMenu === "maker"}
                onClick={() =>
                  setOpenMenu((prev) => (prev === "maker" ? null : "maker"))
                }
                className={`flex h-11 w-full items-center justify-between gap-2 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                  openMenu === "maker"
                    ? "border-blue-600 bg-white text-slate-900 ring-2 ring-blue-100"
                    : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300"
                }`}
              >
                <span className="truncate">{activeMakerLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform ${
                    openMenu === "maker" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "maker" && (
                <ul
                  role="listbox"
                  className="absolute start-0 top-full z-30 mt-1.5 w-full min-w-[144px] overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xl"
                >
                  {makerOptions.map((opt) => (
                    <li key={opt.value}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={maker === opt.value}
                        onClick={() => {
                          setMaker(opt.value);
                          setOpenMenu(null);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-start text-xs font-semibold transition-colors ${
                          maker === opt.value
                            ? "bg-blue-50 text-blue-700"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span className="truncate">{opt.label}</span>
                        {maker === opt.value && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Size Custom Dropdown */}
            <div className="relative flex-1 lg:w-36 lg:flex-none">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={openMenu === "size"}
                onClick={() =>
                  setOpenMenu((prev) => (prev === "size" ? null : "size"))
                }
                className={`flex h-11 w-full items-center justify-between gap-2 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                  openMenu === "size"
                    ? "border-blue-600 bg-white text-slate-900 ring-2 ring-blue-100"
                    : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300"
                }`}
              >
                <span className={size !== "all" ? "ltr-val truncate font-bold text-[#DC2626]" : "truncate"}>
                  {activeSizeLabel}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform ${
                    openMenu === "size" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === "size" && (
                <ul
                  role="listbox"
                  className="absolute start-0 top-full z-30 mt-1.5 w-full min-w-[144px] overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xl"
                >
                  {sizeOptions.map((opt) => (
                    <li key={opt.value}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={size === opt.value}
                        onClick={() => {
                          setSize(opt.value);
                          setOpenMenu(null);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-start text-xs font-semibold transition-colors ${
                          size === opt.value
                            ? "bg-red-50 text-[#DC2626]"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span className={opt.value !== "all" ? "ltr-val tabular-nums" : "truncate"}>
                          {opt.label}
                        </span>
                        {size === opt.value && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <span>{resolvedButtonLabel}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={
              theme === "dark" ? "text-slate-300" : "text-slate-500"
            }
          >
            {t("Quick:", "Быстро:", "بحث سريع:")}
          </span>
          <div className="flex flex-wrap items-center gap-1.5" dir="ltr">
            {quickTerms.map((term) => (
              <button
                key={term.label}
                type="button"
                onClick={() => {
                  if (term.size) {
                    setSize(term.size);
                    navigateSearch("", maker, term.size);
                  } else {
                    setQuery(term.q ?? "");
                    navigateSearch(term.q ?? "", maker, size);
                  }
                }}
                className={`tabular-nums rounded-md border px-2 py-0.5 font-semibold transition-colors ${
                  term.accent
                    ? theme === "dark"
                      ? "border-red-400/50 bg-red-600/20 text-red-200 hover:border-red-300 hover:text-white"
                      : "border-red-200 bg-red-50 text-red-700 hover:border-red-400"
                    : theme === "dark"
                    ? "border-slate-700 bg-slate-800/70 text-slate-300 hover:border-blue-500 hover:text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-500 hover:text-blue-700"
                }`}
              >
                {term.label}
              </button>
            ))}
          </div>
        </div>

        <Link
          href="/quote"
          className={`inline-flex items-center gap-1 font-semibold transition-colors ${
            theme === "dark"
              ? "text-blue-300 hover:text-white"
              : "text-blue-600 hover:text-blue-800"
          }`}
        >
          <Camera className="h-3.5 w-3.5" />
          <span>
            {t(
              "No part number? Send photo / OEM list",
              "Нет номера OEM? Отправьте фото",
              "لا تعرف الرقم؟ أرسل صورة القطعة"
            )}
          </span>
        </Link>
      </div>
    </div>
  );
}
