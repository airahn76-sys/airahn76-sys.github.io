"use client";

import React from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PartFinder } from "@/components/PartFinder";
import { CatalogDownloadCard } from "@/components/CatalogDownloadCard";
import { OemReferenceTable } from "@/components/OemReferenceTable";
import { BrochureGallery } from "@/components/BrochureGallery";
import { useLang } from "@/components/Providers";

export function CatalogsPageClient() {
  const { t } = useLang();

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0F172A] bg-industrial-grid pb-12 pt-10 text-white sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: t("Home", "Главная", "الرئيسية"), href: "/" },
              { label: t("Catalogs", "Каталоги", "الكتالوجات") },
            ]}
          />
          <div className="max-w-3xl">
            <div className="flex min-h-[28px] items-center">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                {t(
                  "OEM Reference & Oversize Finder",
                  "Справочник OEM и подбор размеров",
                  "مرجع أرقام OEM والبحث بالمقاسات"
                )}
              </p>
            </div>
            <div className="mt-3 flex min-h-[52px] items-center">
              <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {t(
                  "Catalogs & OEM Part Finder",
                  "Каталоги и поиск по OEM",
                  "الكتالوجات والبحث بـ OEM"
                )}
              </h1>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {t(
                "Search Hyundai, Kia, and GM Daewoo applications by OEM number, engine code, vehicle model, or oversize (STD, +0.25 mm, +0.50 mm) — add multiple items directly to your Quote List.",
                "Ищите детали Hyundai, Kia и GM Daewoo по номеру OEM, коду двигателя, модели или размеру (STD, +0.25 мм, +0.50 мм) — добавляйте сразу несколько позиций в запрос.",
                "ابحث في تطبيقات هيونداي وكيا وGM دايو برقم OEM أو رمز المحرك أو الطراز أو المقاس الزائد (STD، +0.25، +0.50 مم) وأضف الأصناف مباشرة لقائمة عرض السعر."
              )}
            </p>
          </div>

          <div className="mt-8 max-w-5xl">
            <PartFinder theme="dark" showFilters />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <CatalogDownloadCard
              footerHref="/products"
              footerLabel={t(
                "Browse Featured Cards →",
                "Смотреть карточки товаров →",
                "تصفح بطاقات المنتجات →"
              )}
            />
          </div>

          <div className="lg:col-span-8">
            <OemReferenceTable />
          </div>
        </div>

        <BrochureGallery />
      </section>
    </div>
  );
}
