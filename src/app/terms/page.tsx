import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for the K-MAX Co., Ltd. corporate B2B website.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#F8FAFC] py-14">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Terms of Use
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          Effective Date: January 1, 2026 • {COMPANY_INFO.name}
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="font-display text-base font-bold text-slate-900">
              1. Informational Purpose
            </h2>
            <p className="mt-1.5">
              Product specifications, engine codes, and OEM cross-references on
              this website are provided for B2B reference. Final dimensions,
              pricing, availability, and MOQ are confirmed in formal written
              quotations issued by {COMPANY_INFO.name}
            </p>
          </section>
          <section>
            <h2 className="font-display text-base font-bold text-slate-900">
              2. Vehicle Trademarks &amp; OEM Numbers
            </h2>
            <p className="mt-1.5">
              Vehicle maker names (Hyundai, Kia, GM Daewoo, Chevrolet) and OEM
              part numbers appear solely for identification and application
              reference purposes.
            </p>
          </section>
          <section>
            <h2 className="font-display text-base font-bold text-slate-900">
              3. Contact
            </h2>
            <p className="mt-1.5">
              Questions regarding these terms may be directed to{" "}
              <a
                href={COMPANY_INFO.emailHref}
                className="font-semibold text-blue-600 hover:underline"
              >
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
