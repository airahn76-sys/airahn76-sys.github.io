"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintSpecButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 print:hidden"
    >
      <Printer className="h-4 w-4 text-slate-500" />
      <span>Print Spec Sheet</span>
    </button>
  );
}
