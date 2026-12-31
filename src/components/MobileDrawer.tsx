"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, ChevronDown, ArrowRight, Globe, ClipboardList } from "lucide-react";
import { useLang, useQuoteList, type SiteLang } from "@/components/Providers";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

const LANG_OPTIONS: { code: SiteLang; label: string; title: string }[] = [
  { code: "en", label: "EN", title: "English" },
  { code: "ru", label: "RU", title: "Русский" },
  { code: "ar", label: "AR", title: "العربية" },
];

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const { lang, setLang, t } = useLang();
  const { count } = useQuoteList();
  const [productsExpanded, setProductsExpanded] = useState(true);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="absolute end-0 top-0 flex h-full w-full max-w-sm flex-col bg-[#0F172A] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div>
            <div className="ltr-val font-display text-lg font-extrabold tracking-tight text-white">
              K-MAX Co., Ltd.
            </div>
            <div className="text-[11px] text-slate-400">
              {t(
                "APC Pistons & Korean Engine Parts",
                "Поршни APC · Корейские автозапчасти",
                "مكابس APC وقطع محركات كورية"
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-5">
          <div className="space-y-1">
            <div className="border-b border-slate-800/80 pb-3">
              <button
                type="button"
                onClick={() => setProductsExpanded((prev) => !prev)}
                className="flex w-full items-center justify-between py-2.5 text-sm font-semibold text-white"
              >
                <span>{t("Products", "Продукция", "المنتجات")}</span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform ${
                    productsExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {productsExpanded && (
                <div className="mt-1 space-y-4 ps-3">
                  <div>
                    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {t("By Product Line", "По линейке", "حسب الفئة")}
                    </p>
                    <ul className="space-y-1.5">
                      <li>
                        <Link
                          href="/products/apc-pistons"
                          onClick={onClose}
                          className="block rounded-md py-1 text-sm text-slate-300 hover:text-white"
                        >
                          {t(
                            "APC Engine Pistons (K-MAX Brand)",
                            "Поршни APC (бренд K-MAX)",
                            "مكابس APC (علامة K-MAX)"
                          )}
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/products/kpr-rings"
                          onClick={onClose}
                          className="block rounded-md py-1 text-sm font-semibold text-white hover:text-slate-200"
                        >
                          {t("Piston Rings", "Поршневые кольца", "حلقات المكبس")}
                        </Link>
                        <ul className="mt-1 space-y-1 border-s border-slate-700 ps-3 text-xs">
                          <li>
                            <Link
                              href="/products/kpr-rings"
                              onClick={onClose}
                              className="block py-0.5 text-red-300 hover:text-white"
                            >
                              {t(
                                "KPR (Primary Line)",
                                "KPR (основная линейка)",
                                "KPR (الخط الأساسي)"
                              )}
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/products/kpr-rings#hdr-rings"
                              onClick={onClose}
                              className="block py-0.5 text-sky-300 hover:text-white"
                            >
                              {t(
                                "HDR (K-MAX Brand)",
                                "HDR (бренд K-MAX)",
                                "HDR (علامة K-MAX)"
                              )}
                            </Link>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {t("By Size", "По размеру", "حسب المقاس")}
                    </p>
                    <div className="flex flex-wrap gap-1.5" dir="ltr">
                      {[
                        { label: "STD", q: "STD" },
                        { label: "+0.25 mm", q: "+0.25" },
                        { label: "+0.50 mm", q: "+0.50" },
                      ].map((s) => (
                        <Link
                          key={s.q}
                          href={`/products?size=${encodeURIComponent(s.q)}`}
                          onClick={onClose}
                          className="tabular-nums rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-200 hover:border-red-400 hover:text-white"
                        >
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {t("By Korean Car Maker", "По марке авто", "حسب الشركة المصنعة")}
                    </p>
                    <ul className="space-y-1.5" dir="ltr">
                      <li>
                        <Link href="/products?maker=hyundai" onClick={onClose} className="block rounded-md py-1 text-sm text-slate-300 hover:text-white">
                          HYUNDAI
                        </Link>
                      </li>
                      <li>
                        <Link href="/products?maker=kia" onClick={onClose} className="block rounded-md py-1 text-sm text-slate-300 hover:text-white">
                          KIA
                        </Link>
                      </li>
                      <li>
                        <Link href="/products?maker=gm-daewoo" onClick={onClose} className="block rounded-md py-1 text-sm text-slate-300 hover:text-white">
                          GM DAEWOO / CHEVROLET
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/manufacturing"
              onClick={onClose}
              className="block border-b border-slate-800/80 py-3.5 text-sm font-semibold text-slate-200 hover:text-white"
            >
              {t("Supply & QC", "Поставки и контроль качества", "التوريد والجودة")}
            </Link>
            <Link
              href="/apc-factory"
              onClick={onClose}
              className="block border-b border-slate-800/80 py-3.5 text-sm font-semibold text-amber-200 hover:text-white"
            >
              {t("APC Piston Factory", "Завод поршней APC", "مصنع مكابس APC")}
            </Link>
            <Link
              href="/catalogs"
              onClick={onClose}
              className="block border-b border-slate-800/80 py-3.5 text-sm font-semibold text-slate-200 hover:text-white"
            >
              {t("Catalogs & OEM Finder", "Каталоги и подбор OEM", "الكتالوجات والبحث بـ OEM")}
            </Link>
            <Link
              href="/about"
              onClick={onClose}
              className="block border-b border-slate-800/80 py-3.5 text-sm font-semibold text-slate-200 hover:text-white"
            >
              {t("About K-MAX", "О компании K-MAX", "عن شركة K-MAX")}
            </Link>
            <Link
              href="/support"
              onClick={onClose}
              className="block border-b border-slate-800/80 py-3.5 text-sm font-semibold text-slate-200 hover:text-white"
            >
              {t("Support & Showroom", "Поддержка и офис в Сеуле", "الدعم والمعرض")}
            </Link>
          </div>
        </nav>

        <div className="space-y-3 border-t border-slate-800 p-5">
          <div className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-slate-400" />
              {t("Language", "Язык", "اللغة")}
            </span>
            <div className="inline-flex rounded-md border border-slate-700 bg-slate-950 p-0.5 font-bold" dir="ltr">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  title={opt.title}
                  onClick={() => setLang(opt.code)}
                  className={`rounded px-2 py-0.5 text-[11px] ${
                    lang === opt.code ? "bg-white text-slate-900" : "text-slate-400"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <Link
            href="/quote"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
          >
            {count > 0 && <ClipboardList className="h-4 w-4" />}
            <span>
              {count > 0
                ? t(
                    `Request Quote (${count})`,
                    `Запросить цену (${count})`,
                    `اطلب عرض سعر (${count})`
                  )
                : t("Request a Quote", "Запросить цену", "اطلب عرض سعر")}
            </span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
