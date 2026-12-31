"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { PistonIcon, PistonRingIcon } from "@/components/ProductIcons";
import { useLang } from "@/components/Providers";

interface MegaMenuProps {
  onClose: () => void;
}

const makerCounts: Record<string, number> = {
  hyundai: PRODUCTS.filter((p) => p.makerSlug === "hyundai").length,
  kia: PRODUCTS.filter((p) => p.makerSlug === "kia").length,
  "gm-daewoo": PRODUCTS.filter((p) => p.makerSlug === "gm-daewoo").length,
};

export function MegaMenu({ onClose }: MegaMenuProps) {
  const { t } = useLang();

  const productLines = [
    {
      href: "/products/apc-pistons",
      title: t(
        "APC Engine Pistons & Pins",
        "Поршни и пальцы APC",
        "مكابس ومسامير APC"
      ),
      tag: t("K-MAX Brand", "Бренд K-MAX", "علامة K-MAX"),
      desc: t(
        "Korean-made pistons for Gasoline, Diesel & LPI in STD, +0.25 & +0.50 mm.",
        "Корейские поршни (бензин, дизель, LPI) в размерах STD, +0.25 и +0.50 мм.",
        "مكابس كورية للبنزين والديزل وLPI بمقاسات STD و+0.25 و+0.50 مم."
      ),
      icon: PistonIcon,
      cardBorder: "border-s-[#672A24] hover:border-[#672A24]/50 hover:bg-[#672A24]/5",
      iconBg:
        "bg-gradient-to-br from-[#2B120F] to-[#672A24] text-white ring-[#672A24]/40",
      tagClass: "bg-[#672A24]/10 text-[#672A24] border-[#672A24]/25",
      titleHover: "group-hover:text-[#672A24]",
    },
    {
      href: "/products/kpr-rings",
      title: t(
        "KPR Piston Ring Sets",
        "Комплекты колец KPR",
        "مجموعات حلقات KPR"
      ),
      tag: t("Primary Ring", "Основная", "الأساسي"),
      desc: t(
        "Mainstream Korea Piston Ring line paired with popular Hyundai, Kia & GM Daewoo engines.",
        "Основная линейка Korea Piston Ring для популярных корейских двигателей.",
        "الخط الأساسي المعروف Korea Piston Ring للمحركات الكورية الشائعة."
      ),
      icon: PistonRingIcon,
      cardBorder: "border-s-[#DC2626] hover:border-red-300 hover:bg-red-50/50",
      iconBg:
        "bg-gradient-to-br from-[#2A0A0A] to-[#DC2626] text-white ring-red-500/30",
      tagClass: "bg-red-50 text-[#DC2626] border-red-200/80",
      titleHover: "group-hover:text-[#DC2626]",
    },
    {
      href: "/products/kpr-rings#hdr-rings",
      title: t(
        "HDR Piston Ring Sets",
        "Комплекты колец HDR",
        "مجموعات حلقات HDR"
      ),
      tag: t("K-MAX Brand", "Бренд K-MAX", "علامة K-MAX"),
      desc: t(
        "K-MAX’s own quality-backed ring brand covering models & oversizes not available in KPR.",
        "Собственный бренд колец с гарантией K-MAX для моделей и размеров вне линейки KPR.",
        "علامة K-MAX الخاصة والمضمونة للموديلات والمقاسات غير المتوفرة في KPR."
      ),
      icon: PistonRingIcon,
      cardBorder: "border-s-[#036EB8] hover:border-[#036EB8]/50 hover:bg-[#036EB8]/5",
      iconBg:
        "bg-gradient-to-br from-[#051F35] to-[#036EB8] text-white ring-sky-400/40",
      tagClass: "bg-[#036EB8]/10 text-[#036EB8] border-[#036EB8]/25",
      titleHover: "group-hover:text-[#036EB8]",
    },
  ];

  const carMakers = [
    {
      slug: "hyundai",
      href: "/products?maker=hyundai",
      monogram: "H",
      title: "HYUNDAI",
      highlight: "Porter II • Starex • D4CB / G4KD",
      fuels: t(
        "Diesel • Gasoline • LPI",
        "Дизель • Бензин • LPI",
        "ديزل • بنزين • LPI"
      ),
      cardBorder: "border-s-[#1D4ED8] hover:border-blue-300 hover:bg-blue-50/60",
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
      fuels: t(
        "Diesel • Gasoline • LPI",
        "Дизель • Бензин • LPI",
        "ديزل • بنزين • LPI"
      ),
      cardBorder: "border-s-[#DC2626] hover:border-red-300 hover:bg-red-50/60",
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
      fuels: t("Diesel • Gasoline", "Дизель • Бензин", "ديزل • بنزين"),
      cardBorder:
        "border-s-[#D97706] hover:border-amber-300 hover:bg-amber-50/60",
      badgeClass:
        "bg-gradient-to-br from-[#1C1710] to-[#D97706] text-white ring-amber-500/30",
      skuClass: "bg-amber-50 text-amber-800 border-amber-200/80",
      titleHover: "group-hover:text-[#B45309]",
      arrowHover: "group-hover:text-[#D97706]",
    },
  ];

  return (
    <div
      className="w-[760px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
      role="menu"
    >
      <div className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-12 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
        <div className="flex flex-col justify-between p-5 sm:col-span-6">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t("By Product Line", "По линейке", "حسب الفئة")}
            </p>
            <div className="space-y-2.5">
              {productLines.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`group flex items-start gap-3 rounded-lg border border-slate-200/80 border-s-[3px] bg-white p-3 shadow-sm transition-all ${item.cardBorder}`}
                  >
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg shadow-sm ring-1 ${item.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`text-sm font-bold text-slate-900 transition-colors ${item.titleHover}`}
                        >
                          {item.title}
                        </span>
                        <span
                          className={`rounded border px-1.5 py-0.5 text-[9px] font-bold ${item.tagClass}`}
                        >
                          {item.tag}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {t("Quick Filter by Size", "Быстрый выбор размера", "تصفية سريعة حسب المقاس")}
              </p>
              <Link
                href="/apc-factory"
                onClick={onClose}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#672A24] hover:underline"
              >
                <span>{t("APC Factory Tour →", "Завод APC →", "مصنع APC →")}</span>
              </Link>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5" dir="ltr">
              {[
                { label: "STD", size: "STD" },
                { label: "+0.25 mm", size: "+0.25" },
                { label: "+0.50 mm", size: "+0.50" },
              ].map((s) => (
                <Link
                  key={s.size}
                  href={`/products?size=${encodeURIComponent(s.size)}`}
                  onClick={onClose}
                  className="tabular-nums rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 transition-colors hover:border-[#DC2626] hover:bg-red-50 hover:text-[#DC2626]"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-slate-50/70 p-5 sm:col-span-6">
          <div>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t("By Korean Car Maker", "По марке авто", "حسب الشركة المصنعة")}
            </p>
            <div className="space-y-2">
              {carMakers.map((maker) => (
                <Link
                  key={maker.href}
                  href={maker.href}
                  onClick={onClose}
                  className={`group flex items-center justify-between gap-2.5 rounded-lg border border-slate-200/80 border-s-[3px] bg-white px-3 py-2.5 shadow-sm transition-all ${maker.cardBorder}`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-xs font-black tracking-tight shadow-sm ring-1 ${maker.badgeClass}`}
                    >
                      {maker.monogram}
                    </span>
                    <div className="min-w-0" dir="ltr">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`truncate text-xs font-extrabold tracking-wide text-slate-900 transition-colors ${maker.titleHover}`}
                        >
                          {maker.title}
                        </span>
                        <span
                          className={`tabular-nums shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-bold ${maker.skuClass}`}
                        >
                          {makerCounts[maker.slug]} {t("ref.", "поз.", "صنف")}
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
                    className={`h-3.5 w-3.5 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 ${maker.arrowHover}`}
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
            <span>
              {t(
                "View Featured Catalog",
                "Открыть каталог позиций",
                "عرض الكتالوج المميز"
              )}
            </span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
