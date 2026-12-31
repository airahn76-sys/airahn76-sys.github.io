"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import { ORDERING_FAQ } from "@/data/site";
import { useLang } from "@/components/Providers";

export function FaqAccordion() {
  const { lang } = useLang();

  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {ORDERING_FAQ.map((item, idx) => (
        <details
          key={item.question.en}
          open={idx === 0}
          className="group open:border-s-2 open:border-s-[#2563EB] open:bg-blue-50/15"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-sm font-bold text-slate-900 group-open:text-blue-700 sm:text-base">
              {item.question[lang]}
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180 group-open:text-blue-600" />
          </summary>
          <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-sm leading-relaxed text-slate-600">
            {item.answer[lang]}
          </div>
        </details>
      ))}
    </div>
  );
}
