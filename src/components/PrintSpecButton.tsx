"use client";

import React from "react";
import { Printer } from "lucide-react";
import { useLang } from "@/components/Providers";

export function PrintSpecButton() {
  const { t } = useLang();

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 print:hidden"
    >
      <Printer className="h-4 w-4 text-slate-500" />
      <span>{t("Print Spec Sheet", "Печать листа", "طباعة المواصفات")}</span>
    </button>
  );
}
