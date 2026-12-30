import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Factory,
  Microscope,
  PackageCheck,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "APC Brand & Piston Manufacturing",
  description:
    "Discover APC — K-MAX Co., Ltd.’s own South Korean automotive engine piston brand — including our CNC piston factory, 4-stage production workflow, quality inspection, and OEM / Private Brand (PB) capability.",
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Alloy Melting & Gravity Casting",
    desc: "High-grade silicon aluminum alloy prepared under controlled temperature profiles for dense grain structure, strength, and thermal stability.",
    icon: Factory,
  },
  {
    step: "02",
    title: "Heat Treatment & Stabilization",
    desc: "Controlled thermal aging cycles relieve internal casting stress so every APC piston preserves exact geometry under severe combustion loads.",
    icon: Cog,
  },
  {
    step: "03",
    title: "Precision CNC Turning & Groove Cutting",
    desc: "Dedicated CNC lathes machine crown bowls, valve reliefs, pin bores, oval skirt profiles, and tight-tolerance compression/oil ring grooves.",
    icon: Wrench,
  },
  {
    step: "04",
    title: "Surface Finishing, Etching & Inspection",
    desc: "Anti-friction skirt treatments, permanent crown laser marking (APC / Size / MADE IN KOREA), dimensional gauging, and cylinder weight matching.",
    icon: Microscope,
  },
];

const MOBILE_APC_SPECS = [
  { label: "Brand Name", value: "APC — K-MAX’s Own Engine Piston Brand (100% Made in Korea)" },
  { label: "Material Standard", value: "High-grade eutectic & high-silicon aluminum alloys for thermal durability" },
  { label: "Vehicle Coverage", value: "Hyundai, Kia & GM Daewoo / Chevrolet (passenger, SUV & light commercial)" },
  { label: "Fuel Platforms", value: "Gasoline, Diesel (CRDi / VCDi) & LPI liquid-phase injection engines" },
  { label: "Available Sizes", value: "STD, +0.25 mm & +0.50 mm oversize repair specifications (by engine code)" },
  { label: "Crown Identification", value: "Laser-etched APC mark, size spec & MADE IN KOREA origin on every crown" },
  { label: "Included Hardware", value: "Precision-ground wrist pins (with snap rings where applicable by OEM spec)" },
  { label: "Skirt Finishing", value: "Anti-scuff / graphite skirt coating on applicable modern engine models" },
];

export default function ManufacturingPage() {
  return (
    <div className="bg-white">
      {/* Dark Brand Hero */}
      <section className="bg-[#0F172A] bg-industrial-grid py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Manufacturing & QC (APC)" },
            ]}
          />

          <div className="mt-3 max-w-4xl">
            <div className="inline-flex items-center gap-3 rounded-full border border-red-500/40 bg-red-500/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-red-400">
              <span>100% Made in Korea • Own Piston Production Facility</span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <img
                src="/images/apc-logo.png"
                alt="APC Official Brand Logo"
                className="h-14 w-auto shrink-0 object-contain drop-shadow-md sm:h-16"
              />
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                APC Piston Manufacturing &amp; QC
              </h1>
            </div>

            {/* Highlighted Flagship Brand Statement */}
            <div className="mt-6 rounded-xl border border-red-500/30 border-l-4 border-l-[#DC2626] bg-slate-900/75 px-5 py-4 backdrop-blur-sm sm:px-6 sm:py-5">
              <p className="font-display text-lg font-extrabold leading-snug tracking-tight text-white sm:text-2xl">
                <span className="text-red-400">APC</span> is K-MAX’s{" "}
                <span className="underline decoration-[#DC2626] decoration-2 underline-offset-4">
                  Flagship Korean Engine Piston Brand
                </span>
                .
              </p>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Cast, CNC-machined, crown-etched, and inspected directly at
                K-MAX’s own production facility in South Korea for Hyundai, Kia,
                and GM Daewoo distributors worldwide.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products/apc-pistons"
                className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C]"
              >
                <span>Browse APC Pistons</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/quote?interest=APC+Pistons"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800"
              >
                <span>Request APC Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About APC Brand & Korea Piston Factory */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="space-y-3">
              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] shadow-md">
                <img
                  src="/images/apc-factory-cnc-pistons.jpg"
                  alt="APC piston CNC lathe line and freshly machined aluminum pistons in South Korea"
                  className="h-72 w-full object-cover object-center"
                />
                <img
                  src="/images/apc-logo.png"
                  alt="APC"
                  className="absolute left-3 top-3 h-8 w-auto object-contain drop-shadow-md"
                />
                <span className="absolute bottom-3 left-3 rounded-md bg-[#0F172A]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  APC Piston CNC Line • South Korea
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-[#F8FAFC] p-2.5 shadow-sm">
                  <img
                    src="/images/apc-pistons-boxes-banner.png"
                    alt="APC engine pistons and packaging lineup"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute bottom-1.5 left-1.5 rounded bg-[#0F172A]/85 px-2 py-0.5 text-[10px] font-medium text-white">
                    APC Piston Lineup
                  </span>
                </div>
                <div className="relative h-36 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-sm">
                  <img
                    src="/images/apc-box-top.jpg"
                    alt="APC Pride In Excellence Made in Korea piston box"
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute bottom-1.5 left-1.5 rounded bg-[#0F172A]/80 px-2 py-0.5 text-[10px] font-medium text-white">
                    Official APC Box
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2">
              <img
                src="/images/apc-logo.png"
                alt="APC"
                className="h-7 w-auto object-contain"
              />
              <span className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
                About the APC Piston Brand
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Precision Engine Pistons Built Exclusively for Korean Platforms
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              <strong className="text-slate-900">APC</strong> is K-MAX’s
              dedicated South Korean piston brand, built inside the CNC
              production facility pictured on the left. By concentrating tooling
              and metallurgical expertise strictly on Korean automotive engines
              — <strong className="text-slate-900">Hyundai, Kia, and GM Daewoo</strong>{" "}
              — APC delivers repeatable OEM-grade fitment across both legacy
              models and modern high-pressure CRDi and GDi powerplants.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Every finished piston is permanently laser-marked on the crown
              with the <strong className="text-slate-900">APC</strong> logo,
              dimension grade (such as{" "}
              <span className="tabular-nums font-semibold">STD</span> or{" "}
              <span className="tabular-nums font-semibold">0.50</span>), and{" "}
              <strong className="text-slate-900">MADE IN KOREA</strong> origin
              for reliable field verification and distributor confidence.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Direct in-house Korean piston manufacturing — zero anonymous sub-sourcing",
                "Dedicated tooling for Gasoline, Diesel (CRDi / VCDi) & LPI engines",
                "Consistent STD, +0.25 mm, and +0.50 mm oversize repair production",
                "Traceable APC crown laser marking and protective export packaging",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* APC Technical Capabilities Summary Table */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Brand Profile &amp; Specs
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
                APC Engineering &amp; Supply Summary
              </h2>
            </div>
            <Link
              href="/products/apc-pistons"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#DC2626] hover:text-[#B91C1C]"
            >
              <span>View APC Piston Catalog</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Desktop: High-res 16:9 APC Blueprint Infographic */}
          <div className="hidden overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] shadow-xl sm:block">
            <img
              src="/images/apc-engineering-summary.jpg"
              alt="APC Engineering & Supply Summary — Brand Name: APC K-MAX's Own Engine Piston Brand (100% Made in Korea); Material Standard: High-grade eutectic and high-silicon aluminum alloys; Vehicle Coverage: Hyundai, Kia and GM Daewoo / Chevrolet; Fuel Platforms: Gasoline, Diesel (CRDi/VCDi) and LPI; Available Sizes: STD, +0.25 mm and +0.50 mm; Crown Identification: Laser-etched APC mark, size spec and MADE IN KOREA; Included Hardware: Precision-ground wrist pins; Skirt Finishing: Anti-scuff / graphite skirt coating."
              className="block h-auto w-full"
            />
          </div>

          {/* Mobile (<640px): Crisp legible dark-blueprint cards matching the desktop infographic */}
          <div className="rounded-2xl border border-slate-800 bg-[#0F172A] bg-industrial-grid p-4 text-white shadow-xl sm:hidden">
            <div className="mb-3 flex items-center gap-2.5 border-b border-slate-800 pb-3">
              <img
                src="/images/apc-logo.png"
                alt="APC"
                className="h-7 w-auto object-contain"
              />
              <div className="font-display text-sm font-extrabold uppercase tracking-wide text-white">
                APC Engineering &amp; Supply Summary
              </div>
            </div>
            <dl className="space-y-2.5">
              {MOBILE_APC_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-slate-700/80 border-l-2 border-l-[#DC2626] bg-slate-900/90 px-3.5 py-2.5"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-blue-300">
                    {spec.label}
                  </dt>
                  <dd className="mt-0.5 text-xs leading-relaxed text-slate-200">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 4-Stage APC Production Process */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
              APC Production Workflow
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Four-Stage Precision Control
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="tabular-nums font-display text-xl font-black text-slate-300">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality Control & OEM/PB */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* QC Card */}
            <div className="rounded-2xl border border-slate-200 border-t-4 border-t-[#DC2626] bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
                  <img
                    src="/images/apc-crown-engraving.jpg"
                    alt="APC 0.50 MADE IN KOREA laser-etched piston crown"
                    className="h-40 w-full object-contain"
                  />
                  <span className="mt-1 block text-center text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    APC Crown Laser Etching
                  </span>
                </div>
                <div className="flex flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <img
                    src="/images/apc-pistons-lineup-studio.jpg"
                    alt="APC Pistons, Wrist Pins, and Snap Rings inspection lineup"
                    className="h-40 w-full rounded-lg object-cover object-center"
                  />
                  <span className="mt-1 block text-center text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    Finished APC Assemblies
                  </span>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                <ShieldCheck className="h-4 w-4" />
                <span>APC Quality Control &amp; Standards</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                Multi-Point Dimensional Verification
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Every APC piston lot undergoes structured in-house inspection
                aligned with OEM reference drawings prior to final packing. We
                prioritize transparent documentation and measurable part
                consistency over exaggerated claims.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {[
                  "Compression height and skirt diameter tolerance checks",
                  "Ring groove flatness and side-clearance inspection",
                  "Pin bore concentricity and ovality verification",
                  "Cylinder set weight-matching & surface finish release checks",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* OEM & PB Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0F172A] bg-industrial-grid p-6 text-white sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-400">
                    <PackageCheck className="h-4 w-4" />
                    <span>OEM &amp; Private Brand (PB)</span>
                  </div>
                  <img
                    src="/images/apc-logo.png"
                    alt="APC"
                    className="h-7 w-auto object-contain"
                  />
                </div>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                  Custom Branding &amp; Export Packaging Programs
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  In addition to supplying official{" "}
                  <strong className="text-white">APC</strong> branded pistons,
                  K-MAX partners with regional wholesalers and engine-part
                  importers seeking Private Brand (PB) piston programs backed by
                  our Korean manufacturing line.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    {
                      title: "Official APC Branded Cartons",
                      desc: "Recognizable maroon-and-white APC export cartons marked Made by APC & MADE IN KOREA for distributor shelves.",
                    },
                    {
                      title: "Custom Box & Label Printing (PB)",
                      desc: "Tailored distributor branding, barcodes, and OEM cross-reference labels for market-ready Private Brand programs.",
                    },
                    {
                      title: "Separate APC & KPR Wholesale Supply",
                      desc: "APC engine pistons and KPR piston ring sets are ordered, packed, and invoiced separately for clean inventory management.",
                    },
                  ].map((opt) => (
                    <div
                      key={opt.title}
                      className="rounded-xl border border-slate-700/80 bg-slate-900/80 p-4"
                    >
                      <h3 className="text-sm font-bold text-white">
                        {opt.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {opt.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/quote?interest=APC+Pistons"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-6 py-3 text-sm font-bold text-white hover:bg-[#B91C1C]"
                >
                  <span>Discuss APC / Private Brand Supply</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
