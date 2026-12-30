import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Layers,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { WorldExportMap } from "@/components/WorldExportMap";
import { CatalogDownloadCard } from "@/components/CatalogDownloadCard";
import {
  PartFinderIcon,
  PistonIcon,
  PistonRingIcon,
} from "@/components/ProductIcons";
import { TRUST_PILLARS } from "@/data/site";
import { PRODUCTS } from "@/data/products";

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
    ctaLabel: "Browse HYUNDAI Parts",
    slug: "hyundai",
    subtitle: "Old & New Models",
    segment: "CRDi Commercial & Fleet",
    boreRange: "81.0 – 91.0 mm",
    coreModels: "Porter II • Starex • Santa Fe",
    specialty:
      "Porter II & Starex diesels, Santa Fe / Tucson SUVs, and Sonata LPi fleets.",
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
    ctaLabel: "Browse KIA Parts",
    slug: "kia",
    subtitle: "Old & New Models",
    segment: "Gamma / GDi & Bongo",
    boreRange: "75.0 – 91.0 mm",
    coreModels: "Bongo III • Sportage • Forte",
    specialty:
      "Forte & Rio Gamma sedans, Optima / Sorento GDi, and Bongo III trucks.",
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
    ctaLabel: "Browse GM DAEWOO / CHEVROLET Parts",
    slug: "gm-daewoo",
    subtitle: "Old & New Models",
    segment: "Ecotec & VCDi Export",
    boreRange: "79.0 – 83.0 mm",
    coreModels: "Captiva • Winstorm • Cruze",
    specialty:
      "Captiva / Winstorm VCDi diesels and Cruze / Lacetti DOHC platforms.",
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

const PILLAR_ICONS = [Factory, ShieldCheck, Layers, Wrench];

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Banner & Quick Part Finder */}
      <section className="relative overflow-hidden bg-[#080D18] text-white">
        {/* Custom Full-Bleed Industrial Hero Background */}
        <img
          src="/images/kmax-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-right"
        />
        {/* Precision readability scrims: protects left typography & bottom Quick Part Finder while keeping the right piston & rings crisp */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080D18] via-[#080D18]/88 to-[#080D18]/15 sm:via-[#080D18]/80 lg:via-[#080D18]/65 lg:to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080D18]/90 via-[#080D18]/45 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              {/* Prominent Korean Origin & Direct Factory Authority Lockup */}
              <div className="flex w-full max-w-xl items-center justify-between gap-3 rounded-2xl border border-white/20 bg-[#0F172A]/85 px-3.5 py-3 shadow-xl shadow-black/40 backdrop-blur-md sm:gap-4 sm:px-5 sm:py-3.5">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  {/* Minimalist Korean Origin Taegeuk Seal */}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-slate-900 shadow-inner sm:h-12 sm:w-12">
                    <svg
                      viewBox="0 0 32 32"
                      className="h-6 w-6 sm:h-8 sm:w-8"
                      aria-hidden="true"
                    >
                      <circle cx="16" cy="16" r="14" fill="#FFFFFF" />
                      <g transform="rotate(22 16 16)">
                        <path d="M4 16a12 12 0 0 1 24 0Z" fill="#CD2E3A" />
                        <path d="M28 16a12 12 0 0 1-24 0Z" fill="#0047A0" />
                        <circle cx="10" cy="16" r="6" fill="#CD2E3A" />
                        <circle cx="22" cy="16" r="6" fill="#0047A0" />
                      </g>
                      <circle
                        cx="16"
                        cy="16"
                        r="13.5"
                        fill="none"
                        stroke="#0F172A"
                        strokeWidth="1"
                      />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-[15px] font-black leading-snug tracking-[0.04em] text-white sm:text-2xl">
                      100% MADE IN KOREA
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-bold uppercase tracking-[0.1em] text-red-400 sm:text-xs sm:tracking-[0.14em]">
                      <span>DIRECT FROM OWN FACTORY</span>
                      <Link
                        href="/manufacturing"
                        className="inline-flex items-center gap-0.5 text-slate-200 underline decoration-slate-500 underline-offset-2 sm:hidden"
                      >
                        <span>View Plant</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>

                <Link
                  href="/manufacturing"
                  className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/20 sm:inline-flex"
                >
                  <span>View Plant</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <h1 className="mt-7 font-display text-[28px] font-extrabold leading-[1.28] tracking-tight text-white drop-shadow-sm sm:mt-6 sm:text-5xl sm:leading-[1.15] lg:text-[52px]">
                Precision Engine Pistons &amp; Piston Rings for Korean Vehicles
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-[1.7] text-slate-200 sm:mt-4 sm:text-lg sm:leading-relaxed">
                Machined at K-MAX’s own production facility in South Korea —
                factory-direct pistons and rings for Hyundai, Kia, and GM
                Daewoo worldwide.
              </p>

              {/* Unified 3-Action Hero CTA Row */}
              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-900/30 transition-colors hover:bg-[#B91C1C] sm:px-6 sm:py-3.5"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="grid grid-cols-2 gap-3 sm:contents">
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-500/80 bg-[#0F172A]/75 px-4 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-slate-300 hover:bg-slate-800/90 sm:px-6 sm:py-3.5"
                  >
                    <span>Explore Products</span>
                  </Link>
                  <Link
                    href="/catalogs"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-400/50 bg-[#2563EB]/90 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 backdrop-blur-sm transition-colors hover:bg-[#1D4ED8] sm:px-6 sm:py-3.5"
                  >
                    <PartFinderIcon className="h-4 w-4 shrink-0" />
                    <span>Find Parts</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right open visual stage keeping the machined piston & rings 100% unobstructed */}
            <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 2. Flagship Brands Showcase */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-2xl sm:mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Flagship Product Lines
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Flagship Brands
            </h2>
          </div>

          {/* Unified K-MAX Brand Architecture Strip — anchors K-MAX, APC, and KPR cohesively */}
          <div className="mb-6 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0F172A] bg-industrial-grid px-5 py-5 text-white shadow-md sm:px-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/kmax-logo-mark.png"
                alt="K-MAX Co., Ltd."
                className="h-9 w-auto rounded-[4px] object-contain ring-1 ring-white/15 sm:h-11"
              />
              <div className="border-l border-slate-700 pl-3.5">
                <div className="font-display text-sm font-extrabold uppercase tracking-wider text-white sm:text-base">
                  Direct Korean Supply
                </div>
                <div className="text-xs text-slate-300 sm:text-sm">
                  APC Pistons &amp; KPR Rings by K-MAX
                </div>
              </div>
            </div>

            <div className="grid w-full grid-cols-1 gap-2.5 border-t border-slate-800 pt-3 sm:grid-cols-2 sm:gap-3 lg:flex lg:w-auto lg:items-center lg:gap-3.5 lg:border-t-0 lg:pt-0">
              <Link
                href="/products/apc-pistons"
                className="group flex w-full items-center gap-3 rounded-xl border border-red-500/35 bg-slate-900/90 px-3.5 py-3 transition-colors hover:border-red-400 sm:px-4 lg:w-auto"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1C1017] to-[#DC2626] text-white shadow-sm ring-1 ring-red-400/40 sm:h-11 sm:w-11">
                  <PistonIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-2">
                    <img
                      src="/images/apc-logo.png"
                      alt="APC"
                      className="h-5 w-auto shrink-0 object-contain sm:h-6"
                    />
                    <span className="truncate font-display text-sm font-extrabold text-white group-hover:text-red-300 sm:text-base">
                      Own Factory
                    </span>
                  </div>
                  <div className="mt-1 truncate text-xs font-medium text-slate-300 sm:text-[13px]">
                    Made in Korea Pistons
                  </div>
                </div>
              </Link>

              <Link
                href="/products/kpr-rings"
                className="group flex w-full items-center gap-3 rounded-xl border border-blue-500/35 bg-slate-900/90 px-3.5 py-3 transition-colors hover:border-blue-400 sm:px-4 lg:w-auto"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F172A] to-[#2563EB] text-white shadow-sm ring-1 ring-blue-400/40 sm:h-11 sm:w-11">
                  <PistonRingIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded border border-blue-400/45 bg-blue-500/20 px-2 py-0.5 font-display text-xs font-black leading-none tracking-tight text-blue-200 sm:text-sm">
                      KPR
                    </span>
                    <span className="truncate font-display text-sm font-extrabold text-white group-hover:text-blue-300 sm:text-base">
                      Ring Sets
                    </span>
                  </div>
                  <div className="mt-1 truncate text-xs font-medium text-slate-300 sm:text-[13px]">
                    OEM Sealing Rings
                  </div>
                </div>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
            {/* Left Card: APC Engine Pistons & Pins */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#DC2626] bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="p-5 sm:p-8">
                <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] bg-industrial-grid sm:mb-5 sm:h-60">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.10)_0%,transparent_72%)]" />
                  <img
                    src="/images/apc-piston-050-cutout.png"
                    alt="APC Engine Piston Made in Korea"
                    className="relative h-full w-full object-contain px-6 pb-3 pt-10 sm:px-8 sm:pb-4 sm:pt-10"
                  />
                  <img
                    src="/images/apc-logo.png"
                    alt="APC Official Brand Mark"
                    className="absolute left-3 top-3 h-8 w-auto object-contain drop-shadow-md sm:left-3.5 sm:top-3.5 sm:h-9"
                  />
                </div>
                <span className="inline-flex rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-red-700 sm:px-3 sm:py-1 sm:text-[11px]">
                  Own Korean Factory Production
                </span>
                <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:mt-3 sm:text-2xl">
                  APC Engine Pistons &amp; Pins
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-sm">
                  Gasoline, Diesel &amp; LPI pistons for Korean passenger cars,
                  SUVs, and commercial vehicles.
                </p>

                <ul className="mt-3.5 space-y-1.5 sm:mt-5 sm:space-y-2.5">
                  {[
                    "High-grade aluminum alloy",
                    "Precision CNC machining",
                    "Strict dimensional tolerance",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-800 sm:gap-2.5 sm:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#DC2626]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-3 sm:px-8 sm:py-4">
                <Link
                  href="/products/apc-pistons"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#DC2626] transition-colors hover:text-[#B91C1C]"
                >
                  <span>View APC Pistons</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="tabular-nums text-[11px] font-semibold text-slate-500">
                  {apcCount} catalog models
                </span>
              </div>
            </div>

            {/* Right Card: KPR Piston Ring Sets */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#2563EB] bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="p-5 sm:p-8">
                <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] bg-industrial-grid sm:mb-5 sm:h-60">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12)_0%,transparent_72%)]" />
                  <img
                    src="/images/kpr-ring-set-cutout.png"
                    alt="KPR Piston Ring Set with Official Box"
                    className="relative h-full w-full object-contain px-6 pb-3 pt-10 sm:px-8 sm:pb-4 sm:pt-10"
                  />
                  <span className="absolute left-3 top-3 inline-flex h-8 items-center rounded-lg border border-slate-500/70 bg-slate-900/90 px-2.5 font-display text-xs font-black tracking-tight text-white shadow-md backdrop-blur-sm sm:left-3.5 sm:top-3.5 sm:h-9 sm:px-3 sm:text-sm">
                    KPR
                  </span>
                </div>
                <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-700 sm:px-3 sm:py-1 sm:text-[11px]">
                  High-Performance Sealing
                </span>
                <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:mt-3 sm:text-2xl">
                  KPR Piston Ring Sets
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-sm">
                  OEM-spec ring sets for tight compression sealing, oil control,
                  and low cylinder-wall friction.
                </p>

                <ul className="mt-3.5 space-y-1.5 sm:mt-5 sm:space-y-2.5">
                  {[
                    "Consistent thermal stability",
                    "Wear-resistant coating",
                    "Full OEM-spec compatibility",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-800 sm:gap-2.5 sm:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-3 sm:px-8 sm:py-4">
                <Link
                  href="/products/kpr-rings"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                >
                  <span>View KPR Rings</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="tabular-nums text-[11px] font-semibold text-slate-500">
                  {kprCount} catalog models
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Browse by Korean Car Makers */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col items-start justify-between gap-2.5 sm:mb-10 sm:flex-row sm:items-end sm:gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                Vehicle Coverage
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Browse by Korean Car Makers
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>View all engine models</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            {CAR_MAKER_CARDS.map((card) => (
              <div
                key={card.slug}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 border-t-4 ${card.borderAccent} bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg`}
              >
                <div>
                  {/* Distinct Dark-Studio Header Band per Korean Car Maker */}
                  <div
                    className={`relative flex min-h-[116px] items-center justify-between gap-2.5 ${card.headerBg} px-5 py-4 text-white`}
                  >
                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${card.badgeBg}`}
                      >
                        {card.segment}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-extrabold leading-tight tracking-tight text-white md:text-[17px] lg:text-[18px] md:whitespace-nowrap">
                        {card.maker}
                      </h3>
                      <p className="tabular-nums mt-1 text-[11px] font-medium text-slate-300">
                        {card.subtitle} • {makerCounts[card.slug]} SKUs
                      </p>
                    </div>
                    <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl border border-white/25 bg-[radial-gradient(circle_at_center,#334155_0%,#0f172a_78%)] p-1 shadow-lg">
                      <img
                        src={card.image}
                        alt={`${card.maker} engine piston`}
                        className="h-full w-full object-contain brightness-125 contrast-110 transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    {/* Maker-specific Bore & Core Model Strip */}
                    <div
                      className={`mb-3.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-lg border px-3 py-2 text-[11px] font-semibold ${card.statAccent}`}
                    >
                      <span>{card.coreModels}</span>
                      <span className="tabular-nums shrink-0 font-bold">
                        Ø {card.boreRange}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600">
                      {card.specialty}
                    </p>

                    {/* Clickable Key Engine Codes */}
                    <div className="mt-4">
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Key Engine Codes
                      </p>
                      <div className="flex flex-wrap gap-1.5">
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

                    {/* Interactive Fuel Filter Chips */}
                    <div className="mt-4 border-t border-slate-100 pt-4">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Filter by Fuel Type
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {card.fuels.map((fuel) => (
                          <Link
                            key={fuel}
                            href={`/products?maker=${card.slug}&fuel=${fuel.toLowerCase()}`}
                            className={`rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors ${card.chipHover}`}
                          >
                            {fuel}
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
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why K-MAX — Direct Korean Manufacturing & QC */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Mobile-first section header (above photos on <1024px; desktop keeps clean top-aligned 2-column split) */}
          <div className="mb-6 lg:hidden">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
              WHY PARTNER WITH K-MAX
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Designed &amp; Manufactured in Korea. Built for Global Markets.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Left Visual Showcase Block */}
            <div className="flex flex-col gap-3 sm:gap-4 lg:col-span-5">
              <div className="relative h-52 w-full overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] shadow-md sm:h-72 lg:h-auto lg:min-h-[300px] lg:flex-1">
                <img
                  src="/images/apc-factory-cnc-pistons.jpg"
                  alt="K-MAX APC South Korea CNC lathe line and freshly machined engine pistons"
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
                <span className="absolute bottom-3 left-3 rounded-md bg-[#0F172A]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  Own CNC Machining Line • South Korea
                </span>
              </div>
              <div className="grid shrink-0 grid-cols-2 gap-3">
                <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm sm:h-44 sm:p-3">
                  <img
                    src="/images/apc-crown-engraving.jpg"
                    alt="APC 0.50 MADE IN KOREA piston crown laser engraving"
                    className="h-full w-full scale-105 object-contain"
                  />
                  <span className="absolute bottom-2 left-2 rounded bg-[#0F172A]/85 px-2 py-0.5 text-[10px] font-semibold text-white">
                    Crown Etching • APC 0.50
                  </span>
                </div>
                <div className="flex h-36 flex-col justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 sm:h-44 sm:p-5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626] sm:text-[11px]">
                    Production Focus
                  </div>
                  <p className="mt-1 text-[11px] font-semibold leading-relaxed text-slate-800 sm:mt-1.5 sm:text-xs">
                    Dedicated to Hyundai, Kia &amp; GM Daewoo with traceable
                    Korean origin.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Trust Pillars */}
            <div className="flex flex-col lg:col-span-7">
              <div className="hidden lg:block">
                <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
                  WHY PARTNER WITH K-MAX
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Designed &amp; Manufactured in Korea. Built for Global Markets.
                </h2>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-7">
                {TRUST_PILLARS.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
                  return (
                    <div
                      key={pillar.title}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5"
                    >
                      <div>
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] text-white sm:h-10 sm:w-10">
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </span>
                        <h3 className="mt-2.5 font-display text-sm font-bold text-slate-900 sm:mt-3.5 sm:text-base">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:mt-1.5">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-4">
            <p className="text-xs font-medium text-slate-700 sm:text-sm">
              Inside K-MAX’s Korean CNC piston factory &amp; QC line.
            </p>
            <Link
              href="/manufacturing"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 sm:w-auto sm:py-3"
            >
              <span>Explore Our Factory &amp; QC Process</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Global Export Reach & PDF Catalog Download */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-2xl sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Worldwide Supply &amp; Documentation
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Trusted by Distributors Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <WorldExportMap />
            </div>
            <div className="lg:col-span-5">
              <CatalogDownloadCard />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom RFQ CTA Banner */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#0F172A] bg-industrial-grid px-6 py-10 text-center text-white shadow-xl sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-red-600/15 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-blue-600/15 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-4xl">
                Looking for a Reliable Korean Piston &amp; Ring Supplier?
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
                Send your OEM list or target models — we reply within 24
                business hours.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-3">
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#B91C1C]"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/catalogs"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/70 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-slate-400"
                >
                  <span>Search OEM Catalog</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
