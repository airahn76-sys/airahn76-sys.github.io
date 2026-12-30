import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Calendar, Globe2, MapPin } from "lucide-react";
import { COMPANY_INFO, EXPORT_REGIONS } from "@/data/site";
import { WorldExportMap } from "@/components/WorldExportMap";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about K-MAX Co., Ltd., a South Korean specialist manufacturer and global exporter of APC engine pistons and KPR piston ring sets.",
};

const UPDATES = [
  {
    category: "Product Coverage",
    title: "Expanded APC Piston & KPR Ring Coverage for Hyundai & Kia CRDi",
    summary:
      "Additional APC engine pistons and KPR piston ring sets for D4CB, D4HA, and D4HB commercial and SUV applications are now available for separate direct inquiry.",
  },
  {
    category: "Catalog Release",
    title: "Updated APC Piston & KPR Ring Reference Sheets",
    summary:
      "Refined OEM cross-references and oversize repair tables across gasoline, diesel, and LPI engines for Hyundai, Kia, and GM Daewoo models.",
  },
  {
    category: "Global Exhibitions",
    title: "Connecting with International Aftermarket Distributors",
    summary:
      "Our export sales team welcomes distributor meetings and scheduled factory consultations in Seoul. Contact trade@k-max.kr to arrange a technical briefing.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0F172A] bg-industrial-grid py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
            Company Overview
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            About K-MAX Co., Ltd.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            A dedicated South Korean manufacturer and global exporter focused on
            precision engine pistons (APC) and piston ring sets (KPR) for
            Hyundai, Kia, and GM Daewoo vehicles.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
              <Building2 className="h-4 w-4" />
              <span>Focused Specialist</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Factory-Direct Precision for Korean Engines
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Rather than spreading across unrelated automotive categories,
              K-MAX concentrates its engineering, manufacturing, and quality
              control strictly on internal engine combustion components —{" "}
              <strong className="text-slate-900">
                APC Engine Pistons &amp; Pins
              </strong>{" "}
              and{" "}
              <strong className="text-slate-900">KPR Piston Ring Sets</strong>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              From our Seoul headquarters and Korean production facility, we
              support aftermarket wholesalers, engine rebuilders, and regional
              brand owners with consistent dimensional quality, competitive
              direct pricing, and responsive B2B communication.
            </p>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                <div>
                  <div className="font-bold text-slate-900">
                    {COMPANY_INFO.name} — Seoul Headquarters
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">
                    {COMPANY_INFO.address}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[5/6] w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-[#0B0F17] shadow-lg">
              <img
                src="/images/apc-100-korea-poster.jpg"
                alt="APC 100% Made in Korea Engine Pistons promotional visual with crown etching detail"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Global Export Markets */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
              <Globe2 className="h-4 w-4" />
              <span>Global Export Markets</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Trusted by Distributors Worldwide
            </h2>
          </div>

          <WorldExportMap />

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPORT_REGIONS.map((region) => (
              <div
                key={region.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-display text-base font-bold text-slate-900">
                  {region.name}
                </h3>
                <p className="mt-1.5 text-xs font-semibold text-blue-700">
                  {region.markets}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {region.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Exhibitions */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Calendar className="h-4 w-4" />
              <span>News &amp; Exhibitions</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Recent Company Updates
            </h2>
          </div>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C]"
          >
            <span>Partner With K-MAX</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {UPDATES.map((update) => (
            <article
              key={update.title}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
            >
              <span className="inline-flex rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                {update.category}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
                {update.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {update.summary}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
