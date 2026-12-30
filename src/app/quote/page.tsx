import React, { Suspense } from "react";
import type { Metadata } from "next";
import { QuoteFormClient } from "@/components/QuoteFormClient";

export const metadata: Metadata = {
  title: "Get a Quote (RFQ)",
  description:
    "Request a direct factory quotation from K-MAX Co., Ltd. for APC engine pistons and KPR piston ring sets.",
};

export default function QuotePage() {
  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0F172A] bg-industrial-grid py-12 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-red-400">
            Factory-Direct Quotation
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Get a Free Quote
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            Send us your OEM part list, selected catalog items, or target
            vehicle models. Our export sales team responds within 24 business
            hours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Loading quote form...
            </div>
          }
        >
          <QuoteFormClient />
        </Suspense>
      </section>
    </div>
  );
}
