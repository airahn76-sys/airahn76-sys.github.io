"use client";

import React, { useState } from "react";
import { FileDown, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";
import { CatalogDownloadModal } from "@/components/CatalogDownloadModal";

export function CatalogDownloadCard({
  footerHref = "/catalogs",
  footerLabel = "Open OEM Finder →",
}: {
  footerHref?: string;
  footerLabel?: string;
} = {}) {
  const [selectedCatalog, setSelectedCatalog] = useState<string | null>(null);

  return (
    <>
      <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <FileText className="h-3.5 w-3.5" />
            <span>Technical Reference PDFs</span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900">
            Download Product Catalogs
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Access structured OEM cross-references, engine codes, bore sizes,
            ring dimensions, and oversize repair specifications for Hyundai,
            Kia, and GM Daewoo applications.
          </p>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => setSelectedCatalog("APC Piston Catalog (PDF)")}
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-all hover:border-red-300 hover:bg-red-50/50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DC2626] text-white">
                  <FileDown className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    Download APC Piston Catalog (PDF)
                  </div>
                  <div className="text-xs text-slate-500">
                    Engine pistons, wrist pins &amp; compression specifications
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-red-600" />
            </button>

            <button
              type="button"
              onClick={() => setSelectedCatalog("KPR Ring Catalog (PDF)")}
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-all hover:border-blue-300 hover:bg-blue-50/50"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                  <FileDown className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    Download KPR Ring Catalog (PDF)
                  </div>
                  <div className="text-xs text-slate-500">
                    Top, 2nd &amp; oil control ring dimensions by engine code
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>Looking for a specific OEM part number?</span>
          <Link
            href={footerHref}
            className="whitespace-nowrap font-semibold text-blue-600 hover:text-blue-700"
          >
            {footerLabel}
          </Link>
        </div>
      </div>

      <CatalogDownloadModal
        catalogTitle={selectedCatalog}
        onClose={() => setSelectedCatalog(null)}
      />
    </>
  );
}
