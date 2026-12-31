"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductCatalogView } from "@/components/ProductCatalogView";
import { useLang } from "@/components/Providers";

export function ProductsPageClient() {
  const { t } = useLang();

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0F172A] bg-industrial-grid pb-12 pt-10 text-white sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: t("Home", "Главная", "الرئيسية"), href: "/" },
              { label: t("Products", "Продукция", "المنتجات") },
            ]}
          />
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex min-h-[28px] items-center">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                  {t(
                    "APC Pistons (K-MAX Brand) & Piston Rings",
                    "Поршни APC (бренд K-MAX) и поршневые кольца",
                    "مكابس APC (علامة K-MAX) وحلقات المكبس"
                  )}
                </p>
              </div>
              <div className="mt-3 flex min-h-[52px] items-center">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {t("Product Catalog", "Каталог продукции", "كتالوج المنتجات")}
                </h1>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {t(
                  "Filter featured Korean engine parts by line (APC / KPR), size (STD, +0.25, +0.50 mm), vehicle maker, fuel type, engine code, or OEM part number. Add items to build a multi-item RFQ list.",
                  "Фильтруйте популярные детали по линейке (APC / KPR), размеру (STD, +0.25, +0.50 мм), марке авто, типу топлива, коду двигателя или номеру OEM. Добавляйте позиции в общий запрос.",
                  "صفِّ قطع المحركات الكورية حسب الفئة (APC / KPR) أو المقاس (STD، +0.25، +0.50 مم) أو الشركة أو الوقود أو رمز المحرك أو رقم OEM، وأضف الأصناف إلى قائمة عرض السعر."
                )}
              </p>
            </div>
            <Link
              href="/quote"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C]"
            >
              <span>
                {t(
                  "Request Custom OEM List",
                  "Запросить список OEM",
                  "اطلب قائمة OEM مخصصة"
                )}
              </span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              {t(
                "Loading product catalog...",
                "Загрузка каталога...",
                "جارٍ تحميل كتالوج المنتجات..."
              )}
            </div>
          }
        >
          <ProductCatalogView showBrandFilter />
        </Suspense>
      </section>
    </div>
  );
}
