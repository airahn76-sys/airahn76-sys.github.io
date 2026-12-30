import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
} from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { COMPANY_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Support — Ordering Guide, FAQ & Contact",
  description:
    "B2B ordering guide covering MOQ, lead time, payment terms, packaging, and samples, plus K-MAX Co., Ltd. Seoul headquarters contact details.",
};

export default function SupportPage() {
  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0F172A] bg-industrial-grid py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
            B2B Customer Support
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Ordering Guide &amp; Contact
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Clear answers regarding Minimum Order Quantities (MOQ), production
            lead times, payment terms, protective packaging, and evaluation
            samples for international wholesale partners.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Ordering Guide & FAQ */}
          <div className="lg:col-span-7">
            <h2 className="mb-4 font-display text-2xl font-extrabold text-slate-900">
              Ordering Guide &amp; FAQ
            </h2>
            <FaqAccordion />

            {/* How to Order 4 Steps */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Direct B2B Order Workflow
              </h3>
              <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    step: "1",
                    title: "Send OEM List or Inquiry",
                    desc: "Submit part numbers, engine codes, or target models via our RFQ form or email.",
                  },
                  {
                    step: "2",
                    title: "Receive Formal Quotation",
                    desc: "Our export sales team confirms availability, MOQ, pricing, and lead time within 24 business hours.",
                  },
                  {
                    step: "3",
                    title: "Approve Packaging & Terms",
                    desc: "Confirm APC/KPR branded, neutral, or Private Brand (PB) packaging and payment terms (T/T or L/C).",
                  },
                  {
                    step: "4",
                    title: "Production, QC & Handover",
                    desc: "Final dimensional inspection is completed prior to order release under the agreed commercial terms.",
                  },
                ].map((s) => (
                  <li
                    key={s.step}
                    className="rounded-lg border border-slate-100 bg-slate-50 p-4"
                  >
                    <div className="tabular-nums inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0F172A] text-xs font-bold text-white">
                      {s.step}
                    </div>
                    <h4 className="mt-2.5 text-sm font-bold text-slate-900">
                      {s.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {s.desc}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: Contact & Location */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                Contact &amp; Headquarters
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Reach our export sales desk directly in Seoul.
              </p>

              <div className="mt-5 space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
                  <div>
                    <div className="font-bold text-slate-900">
                      {COMPANY_INFO.name}
                    </div>
                    <div className="text-slate-600">{COMPANY_INFO.address}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-blue-600" />
                  <a
                    href={COMPANY_INFO.telHref}
                    className="tabular-nums font-medium hover:text-blue-700"
                  >
                    Tel: {COMPANY_INFO.tel}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Printer className="h-5 w-5 shrink-0 text-slate-400" />
                  <span className="tabular-nums">Fax: {COMPANY_INFO.fax}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-blue-600" />
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="font-medium hover:text-blue-700"
                  >
                    Email: {COMPANY_INFO.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-slate-400" />
                  <span className="text-xs text-slate-600">
                    Export Sales Response SLA: within{" "}
                    {COMPANY_INFO.responseSla}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Chat</span>
                </a>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#B91C1C]"
                >
                  <span>Open RFQ Form</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Clean Architectural Location Card */}
            <div className="rounded-xl border border-slate-700 bg-[#0F172A] bg-industrial-grid p-6 text-white">
              <div className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                Seoul, Republic of Korea
              </div>
              <p className="mt-2 font-display text-lg font-bold">
                Dongdaemun-gu Automotive Parts District
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {COMPANY_INFO.address}
              </p>
              <div className="mt-4 space-y-2 rounded-lg border border-slate-700/90 bg-slate-900/80 p-3.5 text-xs text-slate-300">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Business Hours</span>
                  <span className="tabular-nums font-semibold text-white">
                    Mon – Fri, 09:00 – 18:00 KST
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-slate-800 pt-2">
                  <span className="text-slate-400">Client Consultations</span>
                  <span className="font-semibold text-white">
                    By Prior Appointment
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
