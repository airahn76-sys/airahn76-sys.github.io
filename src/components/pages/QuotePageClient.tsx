"use client";

import React, { Suspense } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuoteFormClient } from "@/components/QuoteFormClient";
import { useLang } from "@/components/Providers";

export function QuotePageClient() {
  const { t } = useLang();

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0F172A] bg-industrial-grid pb-12 pt-10 text-white sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: t("Home", "Главная", "الرئيسية"), href: "/" },
              { label: t("Request a Quote", "Запросить цену", "اطلب عرض سعر") },
            ]}
          />
          <div className="flex min-h-[28px] items-center">
            <p className="text-xs font-bold uppercase tracking-widest text-red-400">
              {t(
                "B2B Multi-Item Quotation",
                "Оптовый запрос (несколько позиций)",
                "طلب عرض سعر B2B متعدد الأصناف"
              )}
            </p>
          </div>
          <div className="mt-3 flex min-h-[52px] items-center">
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {t("Request a Quote", "Запросить цену", "اطلب عرض سعر")}
            </h1>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {t(
              "Add multiple OEM numbers, specify sizes (STD, +0.25 mm, +0.50 mm) and quantities, or attach your Excel/CSV/photo list. K-MAX replies within 24 business hours.",
              "Добавьте несколько номеров OEM, укажите размеры (STD, +0.25 мм, +0.50 мм) и количество, либо прикрепите файл Excel/CSV/фото. K-MAX отвечает в течение 24 рабочих часов.",
              "أضف عدة أرقام OEM، وحدد المقاسات (STD، +0.25 مم، +0.50 مم) والكميات، أو أرفق ملف Excel/CSV/صورة. ترد K-MAX خلال 24 ساعة عمل."
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              {t(
                "Loading quote form...",
                "Загрузка формы запроса...",
                "جارٍ تحميل نموذج عرض السعر..."
              )}
            </div>
          }
        >
          <QuoteFormClient />
        </Suspense>
      </section>
    </div>
  );
}
