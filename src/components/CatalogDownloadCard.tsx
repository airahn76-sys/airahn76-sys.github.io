"use client";

import React, { useState } from "react";
import { FileDown, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";
import { CatalogDownloadModal } from "@/components/CatalogDownloadModal";
import { useLang } from "@/components/Providers";

export function CatalogDownloadCard({
  footerHref = "/catalogs",
  footerLabel,
}: {
  footerHref?: string;
  footerLabel?: string;
} = {}) {
  const { t } = useLang();
  const [selectedCatalog, setSelectedCatalog] = useState<string | null>(null);

  return (
    <>
      <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <FileText className="h-3.5 w-3.5" />
            <span>
              {t(
                "Reference Sheets (PDF)",
                "Справочные каталоги (PDF)",
                "الكتالوجات المرجعية (PDF)"
              )}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900">
            {t(
              "Request Product Catalogs",
              "Запросить каталоги продукции",
              "اطلب كتالوجات المنتجات"
            )}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {t(
              "Request structured OEM cross-references, engine codes, bore sizes, and oversize options (STD, +0.25, +0.50 mm).",
              "Получите структурированные кросс-номера OEM, коды двигателей, диаметры и ремонтные размеры (STD, +0.25, +0.50 мм).",
              "احصل على جداول أرقام OEM ورموز المحركات والأقطار والمقاسات الزائدة (STD، +0.25، +0.50 مم)."
            )}
          </p>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => setSelectedCatalog("APC Piston Catalog (PDF)")}
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-start transition-all hover:border-[#672A24]/40 hover:bg-[#672A24]/5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#672A24] text-white">
                  <FileDown className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {t(
                      "APC Piston Catalog (PDF)",
                      "Каталог поршней APC (PDF)",
                      "كتالوج مكابس APC (PDF)"
                    )}
                  </div>
                  <div className="text-xs text-slate-500">
                    {t(
                      "K-MAX’s piston brand • STD / +0.25 / +0.50 mm",
                      "Бренд поршней K-MAX • STD / +0.25 / +0.50 мм",
                      "علامة مكابس K-MAX • STD / +0.25 / +0.50 مم"
                    )}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#672A24] rtl:rotate-180" />
            </button>

            <button
              type="button"
              onClick={() => setSelectedCatalog("KPR & HDR Ring Catalog / List (PDF)")}
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-start transition-all hover:border-red-300 hover:bg-red-50/50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DC2626] text-white">
                  <FileDown className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {t(
                      "KPR & HDR Ring Catalog (PDF)",
                      "Каталог колец KPR и HDR (PDF)",
                      "كتالوج حلقات KPR و HDR (PDF)"
                    )}
                  </div>
                  <div className="text-xs text-slate-500">
                    {t(
                      "KPR primary line + HDR (K-MAX brand) rings",
                      "Основная линейка KPR + HDR (бренд K-MAX)",
                      "خط KPR الأساسي + HDR (علامة K-MAX)"
                    )}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#DC2626] rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>
            {t(
              "Need a quick OEM lookup?",
              "Нужен быстрый подбор OEM?",
              "هل تبحث عن رقم OEM؟"
            )}
          </span>
          <Link
            href={footerHref}
            className="whitespace-nowrap font-semibold text-blue-600 hover:text-blue-700"
          >
            {footerLabel ?? t("Open OEM Finder →", "Открыть поиск OEM →", "افتح البحث بـ OEM →")}
          </Link>
        </div>
      </div>

      <CatalogDownloadModal
        catalogTitle={selectedCatalog}
        onClose={() => setSelectedCatalog(null)}
      />
    </>
  );
}
