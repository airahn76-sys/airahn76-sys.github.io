"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  PackageCheck,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import { PartFinder } from "@/components/PartFinder";
import { WorldExportMap } from "@/components/WorldExportMap";
import { SeoulShowroomCard } from "@/components/SeoulShowroomCard";
import { CatalogDownloadCard } from "@/components/CatalogDownloadCard";
import {
  PistonIcon,
  PistonRingIcon,
} from "@/components/ProductIcons";
import { TRUST_PILLARS } from "@/data/site";
import { PRODUCTS } from "@/data/products";
import { useLang } from "@/components/Providers";

const apcCount = PRODUCTS.filter((p) => p.brand === "APC").length;
const kprCount = PRODUCTS.filter((p) => p.brand === "KPR").length;
const makerCounts: Record<string, number> = {
  hyundai: PRODUCTS.filter((p) => p.makerSlug === "hyundai").length,
  kia: PRODUCTS.filter((p) => p.makerSlug === "kia").length,
  "gm-daewoo": PRODUCTS.filter((p) => p.makerSlug === "gm-daewoo").length,
};

const CAR_MAKER_CARDS = [
  {
    maker: "HYUNDAI",
    cta: {
      en: "Browse HYUNDAI Parts",
      ru: "Смотреть детали HYUNDAI",
      ar: "تصفح قطع هيونداي",
    },
    slug: "hyundai",
    segment: {
      en: "CRDi Commercial & Fleet",
      ru: "Дизель CRDi и коммерческие авто",
      ar: "ديزل CRDi وسيارات الأساطيل",
    },
    boreRange: "81.0 – 91.0 mm",
    coreModels: "Porter II • Starex • Santa Fe • Sonata LPi",
    specialty: {
      en: "Legacy & export-volume Porter II / Starex diesels, Santa Fe SUVs, and Sonata LPi fleets.",
      ru: "Популярные дизели Porter II / Starex, внедорожники Santa Fe и седаны Sonata LPi.",
      ar: "محركات ديزل Porter II وStarex وSanta Fe وسيارات Sonata LPi.",
    },
    engineCodes: ["D4CB", "D4HA", "D4HB", "G4KD", "G4NA", "L4KA"],
    fuels: ["Diesel", "Gasoline", "LPI"],
    image: "/images/piston-dark-hyundai-d4.jpg",
    borderAccent: "border-t-[#1D4ED8]",
    badgeBg: "bg-blue-500/20 text-blue-200 border-blue-400/40",
    headerBg: "bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#0B1120]",
    statAccent: "text-blue-700 bg-blue-50 border-blue-100",
    chipHover: "hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white",
    ctaHover: "hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white",
  },
  {
    maker: "KIA",
    cta: {
      en: "Browse KIA Parts",
      ru: "Смотреть детали KIA",
      ar: "تصفح قطع كيا",
    },
    slug: "kia",
    segment: {
      en: "Bongo III, Gamma & GDi",
      ru: "Bongo III, Gamma и GDi",
      ar: "Bongo III وGamma وGDi",
    },
    boreRange: "75.0 – 91.0 mm",
    coreModels: "Bongo III • Sportage • Sorento • Forte",
    specialty: {
      en: "Forte & Rio Gamma sedans, Sportage / Sorento CRDi & GDi, and Bongo III trucks.",
      ru: "Седаны Forte / Rio (Gamma), кроссоверы Sportage / Sorento и грузовики Bongo III.",
      ar: "سيارات Forte وRio ومحركات Sportage وSorento وشاحنات Bongo III.",
    },
    engineCodes: ["D4FA", "D4EA", "G4FC", "G4KJ", "L6DB", "D4CB"],
    fuels: ["Diesel", "Gasoline", "LPI"],
    image: "/images/piston-dark-kia-1.jpg",
    borderAccent: "border-t-[#DC2626]",
    badgeBg: "bg-red-500/20 text-red-200 border-red-400/40",
    headerBg: "bg-gradient-to-br from-[#1C1017] via-[#3B111C] to-[#0F111A]",
    statAccent: "text-red-700 bg-red-50 border-red-100",
    chipHover: "hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white",
    ctaHover: "hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white",
  },
  {
    maker: "GM DAEWOO / CHEVROLET",
    cta: {
      en: "Browse GM DAEWOO Parts",
      ru: "Смотреть детали GM DAEWOO",
      ar: "تصفح قطع GM دايو / شيفروليه",
    },
    slug: "gm-daewoo",
    segment: {
      en: "VCDi & Ecotec Export",
      ru: "VCDi и Ecotec на экспорт",
      ar: "محركات VCDi وEcotec للتصدير",
    },
    boreRange: "79.0 – 83.0 mm",
    coreModels: "Captiva • Winstorm • Lacetti • Cruze",
    specialty: {
      en: "Captiva / Winstorm VCDi diesels and Lacetti / Cruze DOHC export platforms.",
      ru: "Дизели Captiva / Winstorm VCDi и популярные платформы Lacetti / Cruze DOHC.",
      ar: "محركات ديزل Captiva وWinstorm VCDi وسيارات Lacetti وCruze.",
    },
    engineCodes: ["Z20S1", "F16D3", "A18XER"],
    fuels: ["Diesel", "Gasoline"],
    image: "/images/piston-dark-gm-2.png",
    borderAccent: "border-t-[#D97706]",
    badgeBg: "bg-amber-500/20 text-amber-200 border-amber-400/40",
    headerBg: "bg-gradient-to-br from-[#1A1610] via-[#332410] to-[#0F1219]",
    statAccent: "text-amber-800 bg-amber-50 border-amber-200/70",
    chipHover: "hover:border-[#D97706] hover:bg-[#D97706] hover:text-white",
    ctaHover: "hover:border-[#D97706] hover:bg-[#D97706] hover:text-white",
  },
];

const PILLAR_ICONS = [Award, Ruler, ShieldCheck, PackageCheck];

export function HomeClient() {
  const { lang, t } = useLang();

  return (
    <div>
      {/* 1. Hero Banner — Clear K-MAX / APC Identity & Oversize Positioning */}
      <section className="relative overflow-hidden bg-[#080D18] text-white">
        {lang !== "ar" ? (
          <>
            <img
              src="/images/kmax-hero-bg.jpg"
              alt="K-MAX APC engine piston with crown marking and piston rings"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-right"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080D18] via-[#080D18]/90 to-[#080D18]/20 sm:via-[#080D18]/82 lg:via-[#080D18]/68 lg:to-transparent" />
          </>
        ) : (
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_48%,rgba(59,130,246,0.18)_0%,rgba(8,13,24,0)_52%)]" />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080D18] via-[#080D18]/50 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <div className="inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-white/20 bg-[#0F172A]/85 px-3.5 py-2 shadow-xl shadow-black/40 backdrop-blur-md">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white">
                  <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
                    <circle cx="16" cy="16" r="14" fill="#FFFFFF" />
                    <g transform="rotate(22 16 16)">
                      <path d="M4 16a12 12 0 0 1 24 0Z" fill="#CD2E3A" />
                      <path d="M28 16a12 12 0 0 1-24 0Z" fill="#0047A0" />
                      <circle cx="10" cy="16" r="6" fill="#CD2E3A" />
                      <circle cx="22" cy="16" r="6" fill="#0047A0" />
                    </g>
                  </svg>
                </span>
                <img
                  src="/images/apc-logo.png"
                  alt="APC Pistons"
                  className="h-4 w-auto shrink-0 object-contain sm:h-5"
                />
                <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-slate-100 sm:text-xs">
                  {t(
                    "K-MAX • Brand Owner of APC Pistons • Made in Korea",
                    "K-MAX • Бренд поршней APC • Сделано в Корее",
                    "K-MAX • العلامة المالكة لمكابس APC • صنع في كوريا"
                  )}
                </span>
              </div>

              <h1 className="mt-5 font-display text-[28px] font-extrabold leading-[1.24] tracking-tight text-white drop-shadow-sm sm:text-5xl sm:leading-[1.16] lg:text-[48px]">
                {lang === "en" ? (
                  <>
                    K-MAX | APC Pistons for{" "}
                    <span className="whitespace-nowrap">High-Demand</span>{" "}
                    Korean Engines
                  </>
                ) : lang === "ru" ? (
                  "K-MAX | Поршни APC для популярных корейских двигателей"
                ) : (
                  "K-MAX | مكابس APC للمحركات الكورية عالية الطلب"
                )}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-[1.7] text-slate-200 sm:text-lg sm:leading-relaxed">
                {t(
                  "K-MAX operates APC Pistons (Made in Korea), supplies KPR piston rings (primary Korean line), and backs its own HDR ring brand for additional models and oversize specs — Hyundai, Kia, and GM Daewoo.",
                  "K-MAX развивает бренд поршней APC (Корея), поставляет кольца KPR (Корея) и собственный бренд колец HDR для дополнительных моделей и размеров Hyundai, Kia и GM Daewoo.",
                  "تدير K-MAX علامة مكابس APC (كوريا)، وتورّد حلقات KPR الأساسية (كوريا)، وتقدم علامتها المضمونة HDR للموديلات والمقاسات الإضافية لمحركات هيونداي وكيا وGM دايو."
                )}
              </p>

              {/* Prominent Oversize Availability Strip */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  {t("Available Sizes:", "Размеры:", "المقاسات المتوفرة:")}
                </span>
                <div className="flex flex-wrap items-center gap-2" dir="ltr">
                  {["STD", "+0.25", "+0.50"].map((sz) => (
                    <Link
                      key={sz}
                      href={`/products?size=${encodeURIComponent(sz)}`}
                      className={`tabular-nums rounded-md border px-2.5 py-1 text-xs font-bold transition-colors ${
                        sz === "STD"
                          ? "border-slate-500 bg-slate-800/90 text-white hover:border-white"
                          : "border-red-400/60 bg-red-600/25 text-red-100 hover:bg-red-600 hover:text-white"
                      }`}
                    >
                      {sz === "STD" ? "STD" : `${sz} mm`}
                    </Link>
                  ))}
                </div>
                <Link
                  href="/quote"
                  className="rounded-md border border-slate-600/80 bg-[#0F172A]/75 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:border-slate-400 hover:text-white"
                >
                  {t(
                    "Other oversizes on inquiry",
                    "Другие размеры — по запросу",
                    "مقاسات إضافية عند الاستفسار"
                  )}
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-900/30 transition-colors hover:bg-[#B91C1C]"
                >
                  <span>{t("Request a Quote", "Запросить цену", "اطلب عرض سعر")}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link
                  href="/catalogs"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-500/80 bg-[#0F172A]/75 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-slate-300 hover:bg-slate-800/90"
                >
                  <span>
                    {t("Download Catalog", "Каталоги PDF", "الكتالوجات")}
                  </span>
                </Link>
              </div>
            </div>

            <div className="hidden lg:col-span-4 lg:flex lg:items-center lg:justify-center">
              {lang === "ar" && (
                <div className="relative flex w-full max-w-[360px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-b from-slate-800/40 to-slate-950/60 p-6 shadow-2xl backdrop-blur-sm">
                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.12)_0%,transparent_70%)]" />
                  <img
                    src="/images/apc-piston-050-cutout.png"
                    alt="APC 0.50 MADE IN KOREA piston"
                    className="relative h-auto w-full object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)]"
                  />
                  <div
                    dir="ltr"
                    className="relative mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0F172A]/90 px-3 py-1 text-xs font-bold text-slate-200"
                  >
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    <span>APC 0.50 • MADE IN KOREA</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Docked Fast Parts Finder Bar */}
      <section
        aria-label="Fast Parts Finder"
        className="relative z-20 -mt-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/10 sm:p-5">
          <PartFinder theme="light" showFilters />
        </div>
      </section>

      {/* 3. Brand Architecture & Product Lines */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl sm:mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              {t("Brand Architecture", "Структура брендов", "هيكلة العلامات التجارية")}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t(
                "APC Pistons, KPR Rings & K-MAX’s HDR Ring Brand",
                "Поршни APC, кольца KPR и бренд колец HDR от K-MAX",
                "مكابس APC وحلقات KPR وعلامة HDR من K-MAX"
              )}
            </h2>
          </div>

          <div className="mb-6 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0F172A] bg-industrial-grid px-5 py-5 text-white shadow-md sm:px-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/kmax-logo-mark.png"
                alt="K-MAX Co., Ltd."
                className="h-9 w-auto rounded-[4px] object-contain ring-1 ring-white/15 sm:h-11"
              />
              <div className="border-s border-slate-700 ps-3.5">
                <div className="ltr-val font-display text-sm font-extrabold uppercase tracking-wider text-white sm:text-base">
                  K-MAX Co., Ltd.
                </div>
                <div className="text-xs text-slate-300">
                  {t(
                    "Seoul, Korea — Pistons & Dual-Line Rings",
                    "Сеул, Корея — Поршни и 2 линейки колец",
                    "سيول، كوريا — مكابس وخطّا حلقات"
                  )}
                </div>
              </div>
            </div>

            <div className="grid w-full grid-cols-1 gap-2.5 border-t border-slate-800 pt-3 sm:grid-cols-3 lg:flex lg:w-auto lg:items-center lg:gap-3 lg:border-t-0 lg:pt-0">
              <Link
                href="/products/apc-pistons"
                className="group flex w-full items-center gap-2.5 rounded-xl border border-[#8E3C34]/60 bg-slate-900/90 px-3 py-2.5 transition-colors hover:border-[#B8574E] lg:w-auto"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#2B120F] to-[#672A24] text-white shadow-sm ring-1 ring-[#A64F46]/50">
                  <PistonIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-1.5">
                    <img
                      src="/images/apc-logo.png"
                      alt="APC"
                      className="h-4 w-auto shrink-0 object-contain"
                    />
                    <span className="truncate font-display text-xs font-extrabold text-white group-hover:text-amber-200">
                      {t("Pistons", "Поршни", "المكابس")}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[11px] font-medium text-slate-300">
                    {t("Own • Korea", "Свой • Корея", "علامتنا • كوريا")}
                  </div>
                </div>
              </Link>

              <Link
                href="/products/kpr-rings"
                className="group flex w-full items-center gap-2.5 rounded-xl border border-red-500/45 bg-slate-900/90 px-3 py-2.5 transition-colors hover:border-red-400 lg:w-auto"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#2A0A0A] to-[#DC2626] text-white shadow-sm ring-1 ring-red-400/45">
                  <PistonRingIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center rounded border border-red-400/50 bg-red-500/25 px-1.5 py-0.5 font-display text-[11px] font-black leading-none text-red-200">
                      KPR
                    </span>
                    <span className="truncate font-display text-xs font-extrabold text-white group-hover:text-red-300">
                      {t("Primary", "Основная", "الأساسي")}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[11px] font-medium text-slate-300">
                    {t("Popular Models", "Популярные модели", "الموديلات الشائعة")}
                  </div>
                </div>
              </Link>

              <Link
                href="/products/kpr-rings#hdr-rings"
                className="group flex w-full items-center gap-2.5 rounded-xl border border-[#036EB8]/65 bg-slate-900/90 px-3 py-2.5 transition-colors hover:border-sky-400 lg:w-auto"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#051F35] to-[#036EB8] text-white shadow-sm ring-1 ring-sky-400/45">
                  <PistonRingIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center rounded border border-sky-400/50 bg-[#036EB8]/35 px-1.5 py-0.5 font-display text-[11px] font-black leading-none text-sky-100">
                      HDR
                    </span>
                    <span className="truncate font-display text-xs font-extrabold text-white group-hover:text-sky-300">
                      {t("Own Brand", "Свой бренд", "علامتنا")}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[11px] font-medium text-slate-300">
                    {t("Extra Models/Sizes", "Доп. модели/размеры", "موديلات ومقاسات مكملة")}
                  </div>
                </div>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
            {/* APC Card — Exact APC Maroon (#672A24) */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#672A24] bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="p-5 sm:p-6">
                <div className="relative mb-4 h-44 w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] bg-industrial-grid">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.10)_0%,transparent_72%)]" />
                  <img
                    src="/images/apc-piston-050-cutout.png"
                    alt="K-MAX APC Engine Piston 0.50 Made in Korea"
                    className="relative h-full w-full object-contain px-5 pb-3 pt-9"
                  />
                  <img
                    src="/images/apc-logo.png"
                    alt="APC Official Brand Mark"
                    className="absolute start-3 top-3 h-7 w-auto object-contain drop-shadow-md"
                  />
                  <span
                    dir="ltr"
                    className="tabular-nums absolute bottom-2 end-2 rounded-md bg-[#672A24]/95 px-2 py-0.5 text-[10px] font-bold text-white shadow"
                  >
                    STD · +0.25 · +0.50 mm
                  </span>
                </div>
                <span className="inline-flex rounded-full border border-[#672A24]/25 bg-[#672A24]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#672A24]">
                  {t("K-MAX Own Brand • Korea", "Бренд K-MAX • Корея", "علامة K-MAX • كوريا")}
                </span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                  {t("APC Engine Pistons & Pins", "Поршни и пальцы APC", "مكابس ومسامير APC")}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t(
                    "Gasoline, Diesel & LPI pistons for legacy and export-volume Korean engines — wide oversize range.",
                    "Бензиновые, дизельные и LPI поршни для популярных корейских двигателей с широким выбором размеров.",
                    "مكابس بنزين وديزل وLPI للمحركات الكورية مع وفرة المقاسات الزائدة."
                  )}
                </p>

                <ul className="mt-3.5 space-y-1.5">
                  {[
                    t("STD, +0.25 & +0.50 mm sizes", "Размеры STD, +0.25 и +0.50 мм", "مقاسات STD و+0.25 و+0.50 مم"),
                    t("High-silicon alloy & CNC finish", "Высококремнистый сплав и ЧПУ", "سبائك عالية السيليكون وتصنيع CNC"),
                    t("Laser-etched APC origin mark", "Лазерная маркировка APC", "نقش ليزر APC وبلد المنشأ"),
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#672A24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3.5">
                <Link
                  href="/products/apc-pistons"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#672A24] transition-colors hover:opacity-80"
                >
                  <span>{t("View APC Pistons", "Поршни APC", "مكابس APC")}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
                <span className="tabular-nums text-[11px] font-semibold text-slate-500">
                  {apcCount} {t("refs", "поз.", "صنف")}
                </span>
              </div>
            </div>

            {/* KPR Card — Vibrant Box Red (#DC2626) */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#DC2626] bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="p-5 sm:p-6">
                <div className="relative mb-4 h-44 w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] bg-industrial-grid">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.18)_0%,transparent_72%)]" />
                  <img
                    src="/images/kpr-ring-set-cutout.png"
                    alt="KPR Piston Ring Set (Korea Piston Ring) with box"
                    className="relative h-full w-full object-contain px-5 pb-3 pt-9"
                  />
                  <span className="absolute start-3 top-3 inline-flex h-7 items-center rounded-md border border-red-400/60 bg-[#DC2626] px-2.5 font-display text-xs font-black tracking-tight text-white shadow-md">
                    KPR
                  </span>
                  <span
                    dir="ltr"
                    className="absolute bottom-2 end-2 rounded-md bg-[#DC2626]/95 px-2 py-0.5 text-[10px] font-bold text-white shadow"
                  >
                    Top · 2nd · Oil Ring
                  </span>
                </div>
                  <span className="inline-flex rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#DC2626]">
                    {t("Primary Ring • Korea", "Основная • Корея", "الأساسي • كوريا")}
                  </span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                  {t("KPR Piston Ring Sets", "Комплекты колец KPR", "مجموعات حلقات KPR")}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t(
                    "Widely recognized Korea Piston Ring line covering high-volume mainstream Hyundai, Kia & GM Daewoo engines.",
                    "Хорошо известная линейка Korea Piston Ring для самых востребованных корейских двигателей.",
                    "علامة Korea Piston Ring المعروفة لتغطية المحركات الكورية الأكثر انتشاراً."
                  )}
                </p>

                <ul className="mt-3.5 space-y-1.5">
                  {[
                    t("Mainstream high-turnover SKUs", "Основные ходовые позиции", "الأصناف الأساسية عالية الطلب"),
                    t("Matched pairing with APC pistons", "Пара к поршням APC", "إقران مع مكابس APC"),
                    t("Top / 2nd / Oil specs listed", "Размеры Top / 2nd / Oil", "مواصفات Top / 2nd / Oil"),
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3.5">
                <Link
                  href="/products/kpr-rings"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DC2626] transition-colors hover:text-[#B91C1C]"
                >
                  <span>{t("View KPR Rings", "Кольца KPR", "حلقات KPR")}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
                <span className="tabular-nums text-[11px] font-semibold text-slate-500">
                  {kprCount} {t("refs", "поз.", "صنف")}
                </span>
              </div>
            </div>

            {/* HDR Card — Exact K-MAX Logo Blue (#036EB8) */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#036EB8] bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="p-5 sm:p-6">
                <div className="relative mb-4 flex h-44 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-[#051F35] bg-industrial-grid p-4 text-center text-white">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(3,110,184,0.45)_0%,transparent_72%)]" />
                  <div className="relative flex items-center gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/50 bg-[#036EB8]/45 text-sky-100">
                      <PistonRingIcon className="h-6 w-6" />
                    </span>
                    <span className="ltr-val font-display text-4xl font-black tracking-tight text-white">
                      HDR
                    </span>
                  </div>
                  <span
                    className="relative mt-2.5 rounded-full border border-sky-300/50 bg-[#036EB8] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white"
                  >
                    {t(
                      "Quality Backed by K-MAX",
                      "Гарантия качества K-MAX",
                      "جودة مضمونة من K-MAX"
                    )}
                  </span>
                  <span className="relative mt-1.5 text-[11px] text-sky-100/90">
                    {t(
                      "Models & Oversizes Not Covered by KPR",
                      "Модели и размеры вне линейки KPR",
                      "موديلات ومقاسات غير متوفرة في KPR"
                    )}
                  </span>
                </div>

                <span className="inline-flex rounded-full border border-[#036EB8]/25 bg-[#036EB8]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#036EB8]">
                  {t(
                    "K-MAX Own Ring Brand",
                    "Собственный бренд K-MAX",
                    "علامة K-MAX الخاصة"
                  )}
                </span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
                  {t("HDR Piston Ring Sets", "Комплекты колец HDR", "مجموعات حلقات HDR")}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t(
                    "K-MAX’s own quality-backed piston ring brand, selected specifically to cover engine models and oversize specs not produced by KPR.",
                    "Собственный бренд поршневых колец с гарантией качества K-MAX — для моделей и ремонтных размеров, которых нет в каталоге KPR.",
                    "علامة K-MAX الخاصة والمضمونة لحلقات المكبس لتغطية الموديلات والمقاسات الزائدة غير المنتجة لدى KPR."
                  )}
                </p>

                <ul className="mt-3.5 space-y-1.5">
                  {[
                    t("Fills KPR model & oversize gaps", "Закрывает пробелы KPR", "تغطية نواقص KPR"),
                    t("Quality assured by K-MAX", "Гарантия качества K-MAX", "ضمان جودة K-MAX"),
                    t("Quoted together with KPR / APC", "Заказ вместе с KPR / APC", "طلب مع KPR أو APC"),
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#036EB8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3.5">
                <Link
                  href="/products/kpr-rings#hdr-rings"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#036EB8] transition-colors hover:opacity-80"
                >
                  <span>{t("Learn About HDR", "Подробнее о HDR", "تفاصيل HDR")}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
                <Link
                  href="/quote?interest=HDR+Rings"
                  className="text-[11px] font-bold text-slate-600 hover:text-[#036EB8]"
                >
                  {t("Inquire →", "Запрос →", "استفسار →")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. High-Demand Korean Applications */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col items-start justify-between gap-2.5 sm:mb-10 sm:flex-row sm:items-end sm:gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                {t(
                  "High-Demand Legacy & Export-Volume Applications",
                  "Востребованные экспортные модели",
                  "التطبيقات الكورية الأكثر طلباً للتصدير"
                )}
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t(
                  "Browse by Korean Car Makers",
                  "Подбор по марке автомобиля",
                  "تصفح حسب الشركة المصنعة"
                )}
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>
                {t(
                  `View ${PRODUCTS.length} featured references`,
                  `Все ${PRODUCTS.length} базовых позиций`,
                  `عرض ${PRODUCTS.length} أصناف مميزة`
                )}
              </span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            {CAR_MAKER_CARDS.map((card) => (
              <div
                key={card.slug}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 border-t-4 ${card.borderAccent} bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg`}
              >
                <div>
                  <div
                    className={`relative flex min-h-[116px] items-center justify-between gap-2.5 ${card.headerBg} px-5 py-4 text-white`}
                  >
                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${card.badgeBg}`}
                      >
                        {card.segment[lang]}
                      </span>
                      <h3
                        dir="ltr"
                        className="mt-2 font-display text-lg font-extrabold leading-tight tracking-tight text-white md:text-[17px] lg:text-[18px]"
                      >
                        {card.maker}
                      </h3>
                      <p className="tabular-nums mt-1 text-[11px] font-medium text-slate-300">
                        {makerCounts[card.slug]}{" "}
                        {t("featured refs", "поз.", "صنف")} •{" "}
                        <span className="ltr-val">STD / +0.25 / +0.50</span>
                      </p>
                    </div>
                    <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl border border-white/25 bg-[radial-gradient(circle_at_center,#334155_0%,#0f172a_78%)] p-1 shadow-lg">
                      <img
                        src={card.image}
                        alt={`${card.maker} APC piston`}
                        className="h-full w-full object-contain brightness-125 contrast-110 transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </div>

                  <div className="p-5">
                    <div
                      dir="ltr"
                      className={`mb-3.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-lg border px-3 py-2 text-[11px] font-semibold ${card.statAccent}`}
                    >
                      <span>{card.coreModels}</span>
                      <span className="tabular-nums shrink-0 font-bold">
                        Ø {card.boreRange}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600">
                      {card.specialty[lang]}
                    </p>

                    <div className="mt-4">
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {t("Key Engine Codes", "Основные коды двигателей", "رموز المحركات الرئيسية")}
                      </p>
                      <div className="flex flex-wrap gap-1.5" dir="ltr">
                        {card.engineCodes.map((code) => (
                          <Link
                            key={code}
                            href={`/products?maker=${card.slug}&q=${encodeURIComponent(code)}`}
                            className="tabular-nums rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                          >
                            {code}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 border-t border-slate-100 pt-4">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {t("Filter by Fuel Type", "По типу топлива", "حسب نوع الوقود")}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {card.fuels.map((fuel) => (
                          <Link
                            key={fuel}
                            href={`/products?maker=${card.slug}&fuel=${fuel.toLowerCase()}`}
                            className={`rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors ${card.chipHover}`}
                          >
                            {fuel === "Diesel"
                              ? t("Diesel", "Дизель", "ديزل")
                              : fuel === "Gasoline"
                              ? t("Gasoline", "Бензин", "بنزين")
                              : fuel}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Link
                    href={`/products?maker=${card.slug}`}
                    className={`inline-flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-900 transition-colors ${card.ctaHover}`}
                  >
                    <span>{card.cta[lang]}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why K-MAX — Product Depth, Oversize Range, Supply & QC */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 lg:hidden">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
              {t("WHY K-MAX", "ПОЧЕМУ K-MAX", "لماذا K-MAX")}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t(
                "Real Product Depth, Oversize Range & Dependable B2B Supply",
                "Точный подбор, широкий выбор размеров и надежные поставки",
                "تخصص فعلي، مقاسات متنوعة وتوريد B2B موثوق"
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            <div className="flex flex-col gap-3 sm:gap-4 lg:col-span-5">
              <div className="relative h-56 w-full overflow-hidden rounded-xl border border-slate-200 bg-[#F1F5F9] shadow-sm sm:h-72 lg:h-auto lg:min-h-[260px] lg:flex-1">
                <img
                  src="/images/apc-pistons-lineup-studio.jpg"
                  alt="APC Pistons, wrist pins and snap rings real lineup"
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
                <span className="absolute bottom-3 start-3 rounded-md bg-[#0F172A]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  {t(
                    "APC Pistons, Pins & Snap Rings Lineup",
                    "Поршни, пальцы и стопорные кольца APC",
                    "تشكيلة مكابس ومسامير وحلقات تثبيت APC"
                  )}
                </span>
              </div>
              <div className="grid shrink-0 grid-cols-2 gap-3">
                <div className="relative h-36 overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] shadow-sm sm:h-40">
                  <img
                    src="/images/apc-factory-cnc-pistons.jpg"
                    alt="Korean CNC lathe machining APC engine pistons"
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute bottom-2 start-2 rounded bg-[#0F172A]/85 px-2 py-0.5 text-[10px] font-semibold text-white">
                    {t("CNC Machining • Korea", "ЧПУ обработка • Корея", "تصنيع CNC • كوريا")}
                  </span>
                </div>
                <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm sm:h-40">
                  <img
                    src="/images/apc-crown-engraving.jpg"
                    alt="APC 0.50 MADE IN KOREA crown laser etching"
                    className="h-full w-full object-contain"
                  />
                  <span
                    className="absolute bottom-2 start-2 rounded bg-[#0F172A]/85 px-2 py-0.5 text-[10px] font-semibold text-white"
                  >
                    {t("APC 0.50 Etching", "Лазер APC 0.50", "نقش APC 0.50")}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:col-span-7">
              <div className="hidden lg:block">
                <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
                  {t("WHY K-MAX", "ПОЧЕМУ K-MAX", "لماذا K-MAX")}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {t(
                    "Real Product Depth, Oversize Range & Dependable B2B Supply",
                    "Точный подбор, широкий выбор размеров и надежные поставки",
                    "تخصص فعلي، مقاسات متنوعة وتوريد B2B موثوق"
                  )}
                </h2>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-7">
                {TRUST_PILLARS.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
                  return (
                    <div
                      key={pillar.title.en}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5"
                    >
                      <div>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] text-white sm:h-10 sm:w-10">
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </span>
                        <h3 className="mt-3 font-display text-sm font-bold text-slate-900 sm:text-base">
                          {pillar.title[lang]}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {pillar.description[lang]}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 sm:mt-8 sm:flex-row sm:items-center sm:px-6 sm:py-4">
            <p className="text-xs font-medium text-slate-700 sm:text-sm">
              {t(
                "See how APC pistons & KPR ring sets are inspected, size-sorted, and packed for export.",
                "Посмотрите, как проходят проверка, сортировка по размерам и экспортная упаковка APC и KPR.",
                "تعرف على آلية الفحص وفرز المقاسات والتغليف للتصدير لمكابس APC وحلقات KPR."
              )}
            </p>
            <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row">
              <Link
                href="/apc-factory"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-[#672A24]/40 bg-[#672A24]/10 px-5 py-2.5 text-sm font-bold text-[#672A24] transition-colors hover:bg-[#672A24] hover:text-white sm:w-auto sm:py-3"
              >
                <span>{t("APC Factory Tour", "Завод APC", "جولة مصنع APC")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/manufacturing"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 sm:w-auto sm:py-3"
              >
                <span>{t("Explore Supply & QC", "Поставки и контроль", "عرض التوريد والجودة")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Export Markets & Visit Dongdaemun Seoul Showroom (balanced height!) */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-2xl sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              {t(
                "Global Markets & Seoul Showroom",
                "Экспортные рынки и офис в Сеуле",
                "الأسواق العالمية ومعرض سيول"
              )}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t(
                "Export Demand Corridors & Visit Our Office",
                "Популярные двигатели по регионам и визит в офис",
                "أسواق الطلب الرئيسية وزيارة مكتبنا"
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <WorldExportMap />
            </div>
            <div className="lg:col-span-5">
              <SeoulShowroomCard />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Catalog Download & Multi-Item RFQ Banner */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <CatalogDownloadCard />
            </div>

            <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl bg-[#0F172A] bg-industrial-grid px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12 lg:col-span-7">
              <div className="pointer-events-none absolute -start-16 top-0 h-56 w-56 rounded-full bg-red-600/15 blur-3xl" />
              <div className="pointer-events-none absolute -end-16 bottom-0 h-56 w-56 rounded-full bg-blue-600/15 blur-3xl" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-widest text-red-400">
                  {t(
                    "Multi-Item B2B RFQ",
                    "Оптовый запрос (несколько позиций)",
                    "طلب تسعير B2B متعدد الأصناف"
                  )}
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {t(
                    "Send Your OEM List, Engine Code or Part Photo",
                    "Отправьте список OEM, код двигателя или фото детали",
                    "أرسل قائمة OEM أو رمز المحرك أو صورة القطعة"
                  )}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
                  {t(
                    "Add multiple part rows with STD / +0.25 / +0.50 mm quantities, or upload Excel/CSV/PDF lists. Our export desk replies within 24 business hours.",
                    "Укажите несколько позиций с количеством по размерам (STD / +0.25 / +0.50 мм) или приложите Excel/CSV/PDF. Отвечаем в течение 24 рабочих часов.",
                    "أضف عدة أصناف مع الكميات حسب المقاس (STD / +0.25 / +0.50 مم) أو أرفق ملف Excel/CSV/PDF. نرد خلال 24 ساعة عمل."
                  )}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#B91C1C]"
                  >
                    <span>{t("Open RFQ Form", "Открыть форму запроса", "فتح نموذج التسعير")}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                  <Link
                    href="/catalogs"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/70 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-slate-400"
                  >
                    <span>{t("Search OEM Table", "Таблица кросс-номеров", "جدول البحث OEM")}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
