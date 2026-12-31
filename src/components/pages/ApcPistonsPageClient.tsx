"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductCatalogView } from "@/components/ProductCatalogView";
import { useLang } from "@/components/Providers";

export function ApcPistonsPageClient() {
  const { t } = useLang();

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0F172A] bg-industrial-grid pb-12 pt-10 text-white sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: t("Home", "Главная", "الرئيسية"), href: "/" },
              { label: t("Products", "Продукция", "المنتجات"), href: "/products" },
              { label: t("APC Pistons", "Поршни APC", "مكابس APC") },
            ]}
          />
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex min-h-[28px] flex-wrap items-center gap-2">
                <span className="inline-flex h-7 items-center rounded-full border border-red-500/40 bg-red-500/10 px-3 text-[11px] font-bold uppercase tracking-wider text-red-300">
                  {t(
                    "K-MAX’s Own Piston Brand • Made in Korea",
                    "Собственный бренд поршней K-MAX • Корея",
                    "علامة مكابس K-MAX الخاصة • صنع في كوريا"
                  )}
                </span>
              </div>
              <div className="mt-3 flex min-h-[52px] flex-wrap items-center gap-3.5">
                <img
                  src="/images/apc-logo.png"
                  alt="APC Official Logo"
                  className="h-11 w-auto shrink-0 object-contain drop-shadow-md"
                />
                <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {t(
                    "APC Engine Pistons & Pins",
                    "Поршни и пальцы APC",
                    "مكابس ومسامير APC"
                  )}
                </h1>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {t(
                  "Engineered for legacy & export-volume Hyundai, Kia, and GM Daewoo Gasoline, Diesel, and LPI engines. A key strength of APC Pistons is wide oversize coverage — check exact STD, +0.25 mm, and +0.50 mm options per engine code below.",
                  "Разработаны для популярных экспортных бензиновых, дизельных и LPI двигателей Hyundai, Kia и GM Daewoo. Сильная сторона поршней APC — широкий выбор ремонтных размеров: проверьте STD, +0.25 мм и +0.50 мм по каждому коду ниже.",
                  "مصممة لمحركات هيونداي وكيا وGM دايو (بنزين وديزل وLPI) الأكثر طلباً للتصدير. تتميز مكابس APC بتوفّر واسع للمقاسات الزائدة — تحقق من خيارات STD و+0.25 مم و+0.50 مم لكل رمز محرك أدناه."
                )}
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  t(
                    "Wide STD / +0.25 / +0.50 range",
                    "Широкий выбор STD / +0.25 / +0.50",
                    "توفّر STD / +0.25 / +0.50 مم"
                  ),
                  t(
                    "Wrist pins (snap rings per spec)",
                    "Пальцы (стопоры по модели)",
                    "مسامير (وحلقات تثبيت حسب الطراز)"
                  ),
                  t(
                    "Crown laser mark: MADE IN KOREA",
                    "Лазерная метка: MADE IN KOREA",
                    "نقش ليزر: MADE IN KOREA"
                  ),
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-red-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/quote?interest=APC+Pistons"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C]"
                >
                  <span>
                    {t(
                      "Quote APC Pistons",
                      "Запросить цену APC",
                      "اطلب سعر مكابس APC"
                    )}
                  </span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link
                  href="/apc-factory"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#B8574E]/60 bg-[#672A24]/30 px-5 py-2.5 text-sm font-semibold text-amber-100 hover:bg-[#672A24]/50"
                >
                  <span>
                    {t("APC Factory Tour", "Завод APC", "مصنع APC")}
                  </span>
                </Link>
                <Link
                  href="/products/kpr-rings"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-400 hover:text-white"
                >
                  <span>
                    {t(
                      "View Piston Rings",
                      "Поршневые кольца",
                      "عرض حلقات المكبس"
                    )}
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-xl border border-slate-700 bg-[#2C2C2C] shadow-xl lg:mx-0">
                <img
                  src="/images/apc-piston-hero.png"
                  alt="K-MAX APC Engine Piston Made in Korea"
                  className="h-full w-full object-cover object-center"
                />
                <img
                  src="/images/apc-logo.png"
                  alt="APC Brand Logo"
                  className="absolute start-3.5 top-3.5 h-10 w-auto object-contain drop-shadow-md"
                />
                <span
                  dir="ltr"
                  className="tabular-nums absolute bottom-3 start-3 rounded-md bg-[#0F172A]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-100 backdrop-blur-sm"
                >
                  STD • +0.25 mm • +0.50 mm
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              {t(
                "Loading APC Pistons catalog...",
                "Загрузка каталога поршней APC...",
                "جارٍ تحميل كتالوج مكابس APC..."
              )}
            </div>
          }
        >
          <ProductCatalogView lockedBrand="apc" showBrandFilter={false} />
        </Suspense>
      </section>
    </div>
  );
}
