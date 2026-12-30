import React from "react";
import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";
import { PartFinder } from "@/components/PartFinder";

export default function NotFound() {
  return (
    <div className="bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="tabular-nums inline-flex rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold tracking-widest text-[#DC2626]">
          ERROR 404
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Page or Part Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          The page you requested may have moved or been updated. Search directly
          by OEM part number or engine code below, or return to our active APC
          Piston and KPR Piston Ring catalogs.
        </p>

        <div className="mx-auto mt-8 max-w-2xl text-left">
          <PartFinder theme="light" />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products/apc-pistons"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <span>APC Pistons</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/products/kpr-rings"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <span>KPR Rings</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/quote"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#DC2626] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C]"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Request OEM Check</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
