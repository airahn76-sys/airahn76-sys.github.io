import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for K-MAX Co., Ltd. B2B inquiries and catalogs.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#F8FAFC] py-14">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          Effective Date: January 1, 2026 • {COMPANY_INFO.name}
        </p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600">
          <section>
            <h2 className="font-display text-base font-bold text-slate-900">
              1. Information We Collect
            </h2>
            <p className="mt-1.5">
              When you submit a quotation request (RFQ) or request a PDF
              catalog, we collect the business contact details you voluntarily
              provide, such as name, company name, country, business email,
              WhatsApp number, and target part lists.
            </p>
          </section>
          <section>
            <h2 className="font-display text-base font-bold text-slate-900">
              2. How We Use Information
            </h2>
            <p className="mt-1.5">
              Submitted contact details are used solely to respond to B2B
              inquiries, prepare product quotations, and share requested
              technical catalog documentation.
            </p>
          </section>
          <section>
            <h2 className="font-display text-base font-bold text-slate-900">
              3. Contact
            </h2>
            <p className="mt-1.5">
              For privacy inquiries, please contact {COMPANY_INFO.name} at{" "}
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
