"use client";

import React from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Printer } from "lucide-react";
import { COMPANY_INFO } from "@/data/site";
import { useLang } from "@/components/Providers";

export function Footer() {
  const { lang, t } = useLang();

  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src="/images/kmax-logo-mark.png"
                alt="K-MAX logo"
                className="h-12 w-auto rounded-[5px] object-contain shadow-md ring-1 ring-white/15"
              />
              <div className="border-s border-slate-700 ps-4">
                <div className="ltr-val font-display text-base font-extrabold tracking-tight text-white">
                  {COMPANY_INFO.name}
                </div>
                <div className="text-xs text-slate-400">
                  {COMPANY_INFO.tagline[lang]}
                </div>
              </div>
            </div>

            <div className="mt-4 inline-flex flex-wrap items-center gap-2.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-[11px]">
              <img
                src="/images/apc-logo.png"
                alt="APC Pistons"
                className="h-5 w-auto object-contain"
              />
              <span className="font-semibold text-slate-200">
                {t("K-MAX’s Piston Brand", "Бренд поршней K-MAX", "علامة K-MAX للمكابس")}
              </span>
              <span className="h-3.5 w-px bg-slate-700" />
              <span className="rounded bg-[#DC2626]/30 px-1.5 py-0.5 font-display text-[10px] font-extrabold text-red-200">
                KPR
              </span>
              <span className="h-3.5 w-px bg-slate-700" />
              <span className="rounded bg-[#036EB8]/45 px-1.5 py-0.5 font-display text-[10px] font-extrabold text-sky-100">
                HDR
              </span>
              <span className="font-semibold text-slate-300">
                {t("Piston Rings", "Поршневые кольца", "حلقات المكبس")}
              </span>
            </div>

            <div className="mt-5 space-y-2.5 text-sm text-slate-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span className="ltr-val">{COMPANY_INFO.address}</span>
              </p>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                  <a
                    href={COMPANY_INFO.telHref}
                    className="ltr-val tabular-nums hover:text-white"
                  >
                    Tel: {COMPANY_INFO.tel}
                  </a>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Printer className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="ltr-val tabular-nums">
                    Fax: {COMPANY_INFO.fax}
                  </span>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="ltr-val hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-xs text-slate-400">
                <Clock className="h-4 w-4 shrink-0 text-slate-500" />
                <span>
                  {COMPANY_INFO.businessHours[lang]} ·{" "}
                  {t("Reply SLA:", "Ответ:", "الرد:")}{" "}
                  {COMPANY_INFO.responseSla[lang]}
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              {t("Products", "Продукция", "المنتجات")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products/apc-pistons" className="hover:text-white">
                  {t("APC Pistons", "Поршни APC", "مكابس APC")}
                </Link>
              </li>
              <li>
                <Link href="/products/kpr-rings" className="hover:text-white">
                  {t("Piston Rings (KPR / HDR)", "Поршневые кольца", "حلقات المكبس")}
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white">
                  {t("All Featured Parts", "Все позиции", "جميع الأصناف")}
                </Link>
              </li>
              <li>
                <Link href="/products?size=%2B0.50" className="hover:text-white">
                  {t("Oversize +0.25 / +0.50", "Ремонтные +0.25 / +0.50", "مقاسات +0.25 / +0.50")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              {t("Car Makers", "Марки авто", "الشركات")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm" dir="ltr">
              <li>
                <Link href="/products?maker=hyundai" className="hover:text-white">
                  HYUNDAI
                </Link>
              </li>
              <li>
                <Link href="/products?maker=kia" className="hover:text-white">
                  KIA
                </Link>
              </li>
              <li>
                <Link href="/products?maker=gm-daewoo" className="hover:text-white">
                  GM DAEWOO / CHEVROLET
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              {t("Company & Support", "Компания и поддержка", "الشركة والدعم")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/manufacturing" className="hover:text-white">
                  {t("Supply & QC", "Поставки и ОТК", "التوريد والجودة")}
                </Link>
              </li>
              <li>
                <Link href="/apc-factory" className="hover:text-white">
                  {t("APC Piston Factory", "Завод поршней APC", "مصنع مكابس APC")}
                </Link>
              </li>
              <li>
                <Link href="/catalogs" className="hover:text-white">
                  {t("Catalogs & OEM Finder", "Каталоги и поиск OEM", "الكتالوجات والبحث")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  {t("About K-MAX & Showroom", "О компании и офис", "عن الشركة والمعرض")}
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white">
                  {t("Ordering Guide & FAQ", "Заказ и FAQ", "دليل الطلب والأسئلة")}
                </Link>
              </li>
              <li>
                <Link
                  href="/quote"
                  className="font-semibold text-red-400 hover:text-red-300"
                >
                  {t("Request a Quote", "Запросить цену", "اطلب عرض سعر")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p className="leading-relaxed">
            <span className="ltr-val block sm:inline">
              {COMPANY_INFO.copyright}
            </span>
            <span className="mx-1.5 hidden text-slate-600 sm:inline">|</span>
            <span className="mt-1 inline-flex items-center gap-2 sm:mt-0">
              <Link href="/terms" className="hover:text-white">
                {t("Terms of Use", "Условия", "الشروط")}
              </Link>
              <span className="text-slate-600">|</span>
              <Link href="/privacy" className="hover:text-white">
                {t("Privacy Policy", "Конфиденциальность", "الخصوصية")}
              </Link>
            </span>
          </p>
          <p className="text-slate-500">
            {t(
              "APC Pistons: Made in Korea • Global B2B Supply",
              "Поршни APC: Сделано в Корее • Оптовые поставки",
              "مكابس APC: صنع في كوريا • توريد B2B عالمي"
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
