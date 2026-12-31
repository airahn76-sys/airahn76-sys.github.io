"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";
import { PartFinder } from "@/components/PartFinder";
import { useLang } from "@/components/Providers";

export function NotFoundClient() {
  const { t } = useLang();

  return (
    <div className="bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="ltr-val tabular-nums inline-flex rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold tracking-widest text-[#DC2626]">
          ERROR 404
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {t(
            "Page or Part Not Found",
            "Страница или деталь не найдена",
            "الصفحة أو القطعة غير موجودة"
          )}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {t(
            "The page you requested may have moved or been updated. Search directly by OEM part number or engine code below, or return to our active APC Piston and Piston Ring catalogs.",
            "Запрошенная страница могла быть перемещена или обновлена. Найдите деталь по номеру OEM или коду двигателя ниже либо перейдите в каталоги APC и поршневых колец.",
            "قد تكون الصفحة التي طلبتها قد نُقلت أو حُدّثت. ابحث مباشرة برقم OEM أو رمز المحرك أدناه أو عُد إلى كتالوجات مكابس APC وحلقات المكبس."
          )}
        </p>

        <div className="mx-auto mt-8 max-w-2xl text-start">
          <PartFinder theme="light" />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <Home className="h-4 w-4" />
            <span>{t("Back to Home", "На главную", "العودة للرئيسية")}</span>
          </Link>
          <Link
            href="/products/apc-pistons"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <span>{t("APC Pistons", "Поршни APC", "مكابس APC")}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
          <Link
            href="/products/kpr-rings"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <span>{t("Piston Rings", "Поршневые кольца", "حلقات المكبس")}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
          <Link
            href="/quote"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C]"
          >
            <Search className="h-3.5 w-3.5" />
            <span>{t("Request OEM Check", "Проверить OEM", "اطلب فحص OEM")}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
