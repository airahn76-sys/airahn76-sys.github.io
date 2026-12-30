"use client";

import React, { useEffect, useState } from "react";
import { Maximize2, X } from "lucide-react";

const BROCHURES = [
  {
    src: "/images/apc-100-korea-poster.jpg",
    alt: "APC 100% Made in Korea Engine Pistons visual brochure",
    title: "APC — 100% Made in Korea Engine Pistons",
    subtitle: "Crown laser etching detail, alloy durability & lineup overview",
  },
  {
    src: "/images/apc-complete-kit-poster.jpg",
    alt: "APC Piston and KPR Ring visual overview brochure",
    title: "APC Pistons & KPR Rings — Component Overview",
    subtitle: "Exploded internal engine assembly showing piston, rings & pin",
  },
];

export function BrochureGallery() {
  const [active, setActive] = useState<(typeof BROCHURES)[number] | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <div className="mt-12">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Visual Overview
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900">
            Featured Product Sheets
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Click either sheet to view enlarged preview.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {BROCHURES.map((b) => (
            <button
              key={b.src}
              type="button"
              onClick={() => setActive(b)}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-[#0B0F17] text-left shadow-sm transition-all hover:border-blue-400 hover:shadow-lg"
            >
              <div className="relative aspect-[5/6] w-full overflow-hidden">
                <img
                  src={b.src}
                  alt={b.alt}
                  className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-[#0F172A]/85 px-2 py-1 text-[11px] font-semibold text-white opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" />
                  <span>Preview</span>
                </span>
              </div>
              <div className="border-t border-slate-800 bg-[#0F172A] px-5 py-3.5">
                <div className="text-sm font-semibold text-white">
                  {b.title}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">
                  {b.subtitle}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0B0F17] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-[#0F172A] px-5 py-3 text-white">
              <span className="text-sm font-bold">{active.title}</span>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close brochure preview"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-hidden p-3">
              <div className="aspect-[5/6] max-h-[78vh] w-auto overflow-hidden rounded-lg">
                <img
                  src={active.src}
                  alt={active.alt}
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
