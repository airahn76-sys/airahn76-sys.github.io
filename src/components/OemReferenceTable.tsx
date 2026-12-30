"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CopyTextButton } from "@/components/CopyTextButton";

export function OemReferenceTable() {
  const [query, setQuery] = useState("");
  const [maker, setMaker] = useState<"all" | "hyundai" | "kia" | "gm-daewoo">("all");
  const [brand, setBrand] = useState<"all" | "APC" | "KPR">("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      if (maker !== "all" && item.makerSlug !== maker) return false;
      if (brand !== "all" && item.brand !== brand) return false;
      if (!q) return true;
      return [
        item.engineCode,
        item.maker,
        item.fuelType,
        item.brand,
        item.oemNumber,
        ...item.altOemNumbers,
        ...item.applications,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, maker, brand]);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-5">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Interactive OEM Cross-Reference Table
            </h2>
            <p className="tabular-nums text-xs text-slate-500">
              Showing {rows.length} of {PRODUCTS.length} highlighted engine
              references — click any OEM number to copy
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>Open Card Grid</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Inline instant filter controls */}
        <div className="mt-4 flex flex-col gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 focus-within:border-blue-600 focus-within:bg-white">
            <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by engine, OEM, or model..."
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

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["all", "All"],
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
            {(
              [
                ["all", "All Makers"],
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

      {/* Mobile stacked OEM cards (<768px) — zero horizontal clipping */}
      <div className="divide-y divide-slate-100 md:hidden">
        {rows.length > 0 ? (
          rows.map((item) => {
            const interest =
              item.brand === "APC" ? "APC Pistons" : "KPR Rings";
            const quoteHref = `/quote?interest=${encodeURIComponent(
              interest
            )}&oem=${encodeURIComponent(
              item.oemNumber
            )}&engine=${encodeURIComponent(
              item.engineCode
            )}&maker=${encodeURIComponent(
              item.maker
            )}&fuel=${encodeURIComponent(item.fuelType)}`;
            return (
              <div key={item.id} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/products/${item.id}`}
                      className="tabular-nums font-display text-sm font-extrabold text-slate-900 hover:text-blue-600"
                    >
                      {item.engineCode}
                    </Link>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        item.brand === "APC"
                          ? "bg-red-50 text-red-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {item.brand}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">
                      {item.maker} • {item.fuelType}
                    </span>
                  </div>
                  <span className="tabular-nums text-[11px] font-semibold text-slate-600">
                    Ø {item.boreSizeMm}
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                    <span className="text-[11px] font-normal text-slate-400">
                      OEM:
                    </span>
                    <span className="tabular-nums">{item.oemNumber}</span>
                    <CopyTextButton value={item.oemNumber} compact />
                  </div>
                  <Link
                    href={quoteHref}
                    className="whitespace-nowrap text-xs font-bold text-[#DC2626] hover:text-[#B91C1C]"
                  >
                    Inquire →
                  </Link>
                </div>
              </div>
            );
          })
        ) : (
          <div className="px-4 py-10 text-center text-xs text-slate-500">
            No matching references in this sample table.{" "}
            <Link
              href={`/quote${query ? `?oem=${encodeURIComponent(query)}` : ""}`}
              className="font-semibold text-[#DC2626] hover:underline"
            >
              Ask export sales to check {query ? `"${query}"` : "your OEM list"} →
            </Link>
          </div>
        )}
      </div>

      {/* Desktop structured OEM table (>=768px) */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Engine</th>
              <th className="px-4 py-3">Maker</th>
              <th className="px-4 py-3">Fuel</th>
              <th className="px-4 py-3">Line</th>
              <th className="px-4 py-3">OEM Part No.</th>
              <th className="px-4 py-3">Bore</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length > 0 ? (
              rows.map((item) => {
                const interest =
                  item.brand === "APC" ? "APC Pistons" : "KPR Rings";
                const quoteHref = `/quote?interest=${encodeURIComponent(
                  interest
                )}&oem=${encodeURIComponent(
                  item.oemNumber
                )}&engine=${encodeURIComponent(
                  item.engineCode
                )}&maker=${encodeURIComponent(
                  item.maker
                )}&fuel=${encodeURIComponent(item.fuelType)}`;
                return (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-slate-50"
                  >
                    <td className="tabular-nums px-4 py-2.5 font-bold text-slate-900">
                      <Link
                        href={`/products/${item.id}`}
                        className="hover:text-blue-600 hover:underline"
                      >
                        {item.engineCode}
                      </Link>
                    </td>
                    <td className="px-4 py-2.5 text-slate-700">{item.maker}</td>
                    <td className="px-4 py-2.5 text-slate-600">
                      {item.fuelType}
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          item.brand === "APC"
                            ? "bg-red-50 text-red-700"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {item.brand}
                      </span>
                    </td>
                    <td className="tabular-nums px-4 py-2.5">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                        <span>{item.oemNumber}</span>
                        <CopyTextButton value={item.oemNumber} compact />
                      </div>
                    </td>
                    <td className="tabular-nums px-4 py-2.5 text-slate-600">
                      {item.boreSizeMm}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <Link
                        href={quoteHref}
                        className="font-semibold text-[#DC2626] hover:text-[#B91C1C] hover:underline"
                      >
                        Inquire →
                      </Link>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-xs text-slate-500"
                >
                  No matching references in this sample table.{" "}
                  <Link
                    href={`/quote${query ? `?oem=${encodeURIComponent(query)}` : ""}`}
                    className="font-semibold text-[#DC2626] hover:underline"
                  >
                    Ask export sales to check {query ? `"${query}"` : "your OEM list"} →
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
