"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { PistonIcon, PistonRingIcon } from "@/components/ProductIcons";

interface MegaMenuProps {
  onClose: () => void;
}

const makerCounts: Record<string, number> = {
  hyundai: PRODUCTS.filter((p) => p.makerSlug === "hyundai").length,
  kia: PRODUCTS.filter((p) => p.makerSlug === "kia").length,
  "gm-daewoo": PRODUCTS.filter((p) => p.makerSlug === "gm-daewoo").length,
};

const PRODUCT_LINES = [
  {
    href: "/products/apc-pistons",
    badge: "APC",
    title: "APC Engine Pistons & Pins",
    desc: "Precision aluminum alloy pistons machined in Korea for Gasoline, Diesel & LPI.",
    icon: PistonIcon,
    cardBorder: "border-l-[#DC2626] hover:border-red-300 hover:bg-red-50/50",
    iconBg:
      "bg-gradient-to-br from-[#1C1017] to-[#DC2626] text-white ring-red-500/30",
    tagClass: "bg-red-50 text-red-700 border-red-200/80",
    titleHover: "group-hover:text-[#DC2626]",
  },
  {
    href: "/products/kpr-rings",
    badge: "KPR",
    title: "KPR Piston Ring Sets",
    desc: "Thermal-stable compression & oil control ring sets built to full OEM specs.",
    icon: PistonRingIcon,
    cardBorder: "border-l-[#2563EB] hover:border-blue-300 hover:bg-blue-50/50",
    iconBg:
      "bg-gradient-to-br from-[#0F172A] to-[#2563EB] text-white ring-blue-500/30",
    tagClass: "bg-blue-50 text-blue-700 border-blue-200/80",
    titleHover: "group-hover:text-[#2563EB]",
  },
];

const CAR_MAKERS = [
  {
    slug: "hyundai",
    href: "/products?maker=hyundai",
    monogram: "H",
    title: "HYUNDAI",
    highlight: "Porter II • Starex • D4CB / G4KD",
    fuels: "Diesel • Gasoline • LPI",
    cardBorder: "border-l-[#1D4ED8] hover:border-blue-300 hover:bg-blue-50/60",
    badgeClass:
      "bg-gradient-to-br from-[#0F172A] to-[#1D4ED8] text-white ring-blue-500/30",
    skuClass: "bg-blue-50 text-blue-700 border-blue-200/80",
    titleHover: "group-hover:text-[#1D4ED8]",
    arrowHover: "group-hover:text-[#1D4ED8]",
  },
  {
    slug: "kia",
    href: "/products?maker=kia",
    monogram: "K",
    title: "KIA",
    highlight: "Bongo III • Forte • D4FA / G4FC",
    fuels: "Diesel • Gasoline • LPI",
    cardBorder: "border-l-[#DC2626] hover:border-red-300 hover:bg-red-50/60",
    badgeClass:
      "bg-gradient-to-br from-[#1C1017] to-[#DC2626] text-white ring-red-500/30",
    skuClass: "bg-red-50 text-red-700 border-red-200/80",
    titleHover: "group-hover:text-[#DC2626]",
    arrowHover: "group-hover:text-[#DC2626]",
  },
  {
    slug: "gm-daewoo",
    href: "/products?maker=gm-daewoo",
    monogram: "GM",
    title: "GM DAEWOO / CHEVROLET",
    highlight: "Captiva • Cruze • Z20S1 / F16D3",
    fuels: "Diesel • Gasoline",
    cardBorder: "border-l-[#D97706] hover:border-amber-300 hover:bg-amber-50/60",
    badgeClass:
      "bg-gradient-to-br from-[#1C1710] to-[#D97706] text-white ring-amber-500/30",
    skuClass: "bg-amber-50 text-amber-800 border-amber-200/80",
    titleHover: "group-hover:text-[#B45309]",
    arrowHover: "group-hover:text-[#D97706]",
  },
];

export function MegaMenu({ onClose }: MegaMenuProps) {
  return (
    <div
      className="w-[740px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
      role="menu"
    >
      <div className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-12 sm:divide-x sm:divide-y-0">
        {/* Column A: By Product Line */}
        <div className="p-5 sm:col-span-6">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            By Product Line
          </p>
          <div className="space-y-2.5">
            {PRODUCT_LINES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`group flex items-start gap-3 rounded-lg border border-slate-200/80 border-l-[3px] bg-white p-3 shadow-sm transition-all ${item.cardBorder}`}
                >
                  <span
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg shadow-sm ring-1 ${item.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-sm font-bold text-slate-900 transition-colors ${item.titleHover}`}
                      >
                        {item.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Column B: By Korean Car Maker */}
        <div className="flex flex-col justify-between bg-slate-50/70 p-5 sm:col-span-6">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              By Korean Car Maker
            </p>
            <div className="space-y-2">
              {CAR_MAKERS.map((maker) => (
                <Link
                  key={maker.href}
                  href={maker.href}
                  onClick={onClose}
                  className={`group flex items-center justify-between gap-2.5 rounded-lg border border-slate-200/80 border-l-[3px] bg-white px-3 py-2.5 shadow-sm transition-all ${maker.cardBorder}`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-xs font-black tracking-tight shadow-sm ring-1 ${maker.badgeClass}`}
                    >
                      {maker.monogram}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`truncate text-xs font-extrabold tracking-wide text-slate-900 transition-colors ${maker.titleHover}`}
                        >
                          {maker.title}
                        </span>
                        <span
                          className={`tabular-nums shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-bold ${maker.skuClass}`}
                        >
                          {makerCounts[maker.slug]} SKUs
                        </span>
                      </div>
                      <div className="truncate text-[10px] font-medium text-slate-600">
                        {maker.highlight}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {maker.fuels}
                      </div>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-3.5 w-3.5 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 ${maker.arrowHover}`}
                  />
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/products"
            onClick={onClose}
            className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
          >
            <span>View Full Product Catalog</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
