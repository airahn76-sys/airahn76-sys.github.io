"use client";

import React, { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Send,
  UploadCloud,
  X,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/site";
import { CopyTextButton } from "@/components/CopyTextButton";

type ProductInterest = "APC Pistons" | "KPR Rings";

export function QuoteFormClient() {
  const searchParams = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const interestParam = searchParams.get("interest");
  const initialInterest: ProductInterest =
    interestParam === "KPR Rings" ? "KPR Rings" : "APC Pistons";

  const oemParam = searchParams.get("oem");
  const engineParam = searchParams.get("engine");
  const makerParam = searchParams.get("maker");
  const fuelParam = searchParams.get("fuel");

  const initialOemList = oemParam
    ? `${oemParam}${
        engineParam
          ? ` | ${engineParam}${
              makerParam ? ` (${makerParam}${fuelParam ? ` ${fuelParam}` : ""})` : ""
            }`
          : ""
      } | ${initialInterest}`
    : "";

  const [companyName, setCompanyName] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [productInterest, setProductInterest] =
    useState<ProductInterest>(initialInterest);
  const [estimatedQty, setEstimatedQty] = useState("");
  const [oemList, setOemList] = useState(initialOemList);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile(file.name);
    }
  };

  const handleDownloadCsvTemplate = () => {
    const csvContent = [
      "OEM Part No,Engine Code,Car Maker,Product Line (APC/KPR),Size (STD/+0.25/+0.50),Quantity (Sets),Notes",
      "23410-4A900,D4CB,Hyundai,APC,STD,50,",
      "23040-2F900,D4HB,Hyundai,KPR,+0.25 mm,100,",
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "K-MAX_RFQ_Template.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
          RFQ Inquiry Submitted
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Thank you, <span className="font-semibold">{companyName}</span>. Our
          export sales team in Seoul has received your inquiry for{" "}
          <span className="font-semibold">{productInterest}</span> and will
          respond to <span className="font-semibold">{email}</span> within{" "}
          {COMPANY_INFO.responseSla}.
        </p>
        {attachedFile && (
          <p className="mt-2 text-xs text-slate-500">
            Attached sheet: <span className="font-semibold">{attachedFile}</span>
          </p>
        )}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setOemList("");
              setEstimatedQty("");
              setAttachedFile(null);
            }}
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Submit Another Inquiry
          </button>
          <Link
            href="/products"
            className="rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Return to Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Main RFQ Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8"
      >
        <div>
          <h2 className="font-display text-xl font-extrabold text-slate-900">
            Request for Quotation (RFQ)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Fields marked with * are required. Export sales responds within{" "}
            {COMPANY_INFO.responseSla}.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="companyName"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Company Name *
            </label>
            <input
              id="companyName"
              name="companyName"
              autoComplete="organization"
              required
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Horizon Auto Parts LLC"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label
              htmlFor="country"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Country *
            </label>
            <input
              id="country"
              name="country"
              autoComplete="country-name"
              required
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g. Saudi Arabia"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Email *
            </label>
            <input
              id="email"
              name="email"
              autoComplete="email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="purchasing@company.com"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label
              htmlFor="whatsapp"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              WhatsApp Number
            </label>
            <input
              id="whatsapp"
              name="whatsapp"
              autoComplete="tel"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+971 50 000 0000"
              className="tabular-nums w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-slate-700">
              Product Interest *
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(["APC Pistons", "KPR Rings"] as const).map(
                (option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={productInterest === option}
                    onClick={() => setProductInterest(option)}
                    className={`rounded-lg border px-2 py-2.5 text-xs font-bold transition-colors ${
                      productInterest === option
                        ? "border-[#0F172A] bg-[#0F172A] text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400"
                    }`}
                  >
                    {option}
                  </button>
                )
              )}
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-slate-500">
              Need both lines? Mention both in the OEM list below — pistons and
              rings are quoted separately.
            </p>
          </div>

          <div>
            <label
              htmlFor="estimatedQty"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Estimated Quantity *
            </label>
            <input
              id="estimatedQty"
              required
              type="text"
              value={estimatedQty}
              onChange={(e) => setEstimatedQty(e.target.value)}
              placeholder="e.g. 50 sets per SKU / trial order"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="oemList"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            OEM Part List / Engine Codes / Target Vehicle Models
          </label>
          <textarea
            id="oemList"
            rows={5}
            value={oemList}
            onChange={(e) => setOemList(e.target.value)}
            placeholder={`Paste your OEM part list here (one per line), e.g.\n23410-4A900 | D4CB | STD | 50 sets\n23040-2F900 | D4HB | +0.25mm | 100 sets`}
            className="tabular-nums w-full rounded-lg border border-slate-300 px-3.5 py-2.5 font-mono text-xs leading-relaxed text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Excel / CSV Upload UI */}
        <div>
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-700">
              Attach Excel / CSV Part List (Optional)
            </span>
            <button
              type="button"
              onClick={handleDownloadCsvTemplate}
              className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              <Download className="h-3 w-3" />
              <span>Download CSV Template</span>
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileChange}
            className="hidden"
          />
          {attachedFile ? (
            <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              <div className="flex items-center gap-2.5">
                <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold">{attachedFile}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAttachedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                aria-label="Remove attached file"
                className="rounded p-1 text-emerald-700 hover:bg-emerald-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center transition-colors hover:border-blue-500 hover:bg-blue-50/40"
            >
              <UploadCloud className="h-7 w-7 text-slate-400" />
              <span className="mt-2 text-xs font-bold text-slate-800">
                Click to upload Excel (.xlsx, .xls) or CSV (.csv)
              </span>
              <span className="mt-0.5 text-[11px] text-slate-500">
                Include OEM number, engine code, oversize spec, and target qty
              </span>
            </button>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C]"
        >
          <Send className="h-4 w-4" />
          <span>Submit Quote Request</span>
        </button>
      </form>

      {/* Right Summary Sidebar */}
      <aside className="space-y-5 lg:col-span-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display text-sm font-bold text-slate-900">
            For Faster Quotation
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
            Including the details below helps our team confirm stock, MOQ, and
            pricing promptly:
          </p>
          <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
            {[
              "OEM part numbers or engine codes (e.g. D4CB, G4KD)",
              "Required size specifications (STD, +0.25 mm, +0.50 mm)",
              "Packaging preference (APC/KPR, Neutral, or Private Brand)",
              "Estimated wholesale order volume per item",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/catalogs"
            className="mt-5 inline-flex text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            Look up OEM numbers in Catalogs →
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-5 text-white">
          <h3 className="font-display text-sm font-bold">
            Direct Export Sales Desk
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Prefer direct contact? Reach K-MAX Co., Ltd. in Seoul with your part
            sheet:
          </p>
          <div className="mt-4 space-y-2 text-xs">
            <div className="tabular-nums text-slate-200">
              Tel: {COMPANY_INFO.tel}
            </div>
            <div className="tabular-nums text-slate-200">
              Fax: {COMPANY_INFO.fax}
            </div>
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <a
                href={COMPANY_INFO.emailHref}
                className="font-semibold text-blue-400 hover:text-blue-300"
              >
                {COMPANY_INFO.email}
              </a>
              <CopyTextButton
                value={COMPANY_INFO.email}
                compact
                className="!border-slate-600 !bg-slate-800 !text-slate-200 hover:!border-slate-400 hover:!text-white"
              />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
