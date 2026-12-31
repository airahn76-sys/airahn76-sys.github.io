"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import { EXPORT_REGIONS } from "@/data/site";
import { useLang } from "@/components/Providers";

export function WorldExportMap() {
  const { lang, t } = useLang();
  const [activeId, setActiveId] = useState<string>("middle-east");
  const activeRegion =
    EXPORT_REGIONS.find((r) => r.id === activeId) ?? EXPORT_REGIONS[0];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0F172A] bg-industrial-grid p-5 text-white sm:p-6">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <Globe2 className="h-4 w-4 shrink-0" />
            <span className="whitespace-nowrap">
              {t(
                "Export Markets by Demand",
                "Экспортные рынки по спросу",
                "أسواق التصدير حسب الطلب"
              )}
            </span>
          </div>
          <span className="whitespace-nowrap rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
            {t("From Seoul, Korea", "Из Сеула, Корея", "من سيول، كوريا")}
          </span>
        </div>

        <div
          className="relative mx-auto my-2 w-full rounded-lg border border-slate-700/70 bg-[#080E1C] p-2 sm:p-3"
          dir="ltr"
        >
          <svg
            viewBox="305 28 455 298"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-full"
            role="img"
            aria-label="Export corridor map focused on Middle East, Central Asia, Africa, and Southeast Asia from South Korea"
          >
            <defs>
              <radialGradient id="koreaGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="activeBlueGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="activeRedGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
              </radialGradient>
            </defs>

            <line x1="305" y1="120" x2="760" y2="120" stroke="#1E293B" strokeWidth="0.7" strokeDasharray="2 5" />
            <line x1="305" y1="220" x2="760" y2="220" stroke="#1E293B" strokeWidth="0.7" strokeDasharray="2 5" />
            <line x1="470" y1="28" x2="470" y2="326" stroke="#1E293B" strokeWidth="0.6" strokeDasharray="2 5" />
            <line x1="620" y1="28" x2="620" y2="326" stroke="#1E293B" strokeWidth="0.6" strokeDasharray="2 5" />

            <g opacity="0.48">
              <path d="M342 64L384 48L434 52L456 76L448 106L418 122L384 126L354 114L336 92L342 64Z" fill="#162235" stroke="#25344D" strokeWidth="0.8" />
              <path d="M456 54L568 46L676 58L702 96L672 138L632 156L582 148L562 114L542 78L456 54Z" fill="#162235" stroke="#25344D" strokeWidth="0.8" />
              <path d="M642 248L694 238L736 258L738 294L696 308L652 292L642 248Z" fill="#162235" stroke="#25344D" strokeWidth="0.8" />
            </g>

            <circle cx="512" cy="104" r={activeId === "central-asia" ? "58" : "36"} fill="url(#activeBlueGlow)" />
            <circle cx="476" cy="162" r={activeId === "middle-east" ? "58" : "38"} fill="url(#activeRedGlow)" />
            <circle cx="404" cy="214" r={activeId === "africa" ? "76" : "46"} fill="url(#activeBlueGlow)" />
            <circle cx="612" cy="194" r={activeId === "southeast-asia" ? "58" : "36"} fill="url(#activeRedGlow)" />

            <path d="M456 78L522 72L560 94L552 126L504 132L464 118L456 78Z" fill={activeId === "central-asia" ? "#2563EB" : "#1D4ED8"} fillOpacity={activeId === "central-asia" ? "0.92" : "0.62"} stroke={activeId === "central-asia" ? "#93C5FD" : "#60A5FA"} strokeWidth={activeId === "central-asia" ? "2.4" : "1.4"} className="cursor-pointer transition-all" onClick={() => setActiveId("central-asia")} />
            <path d="M432 132L484 130L514 156L502 188L468 196L438 176L432 132Z" fill={activeId === "middle-east" ? "#DC2626" : "#B91C1C"} fillOpacity={activeId === "middle-east" ? "0.94" : "0.64"} stroke={activeId === "middle-east" ? "#FCA5A5" : "#F87171"} strokeWidth={activeId === "middle-east" ? "2.4" : "1.4"} className="cursor-pointer transition-all" onClick={() => setActiveId("middle-east")} />
            <path d="M348 136L408 134L430 162L458 206L448 256L416 312L388 310L370 258L356 206L334 170L348 136Z" fill={activeId === "africa" ? "#2563EB" : "#1D4ED8"} fillOpacity={activeId === "africa" ? "0.88" : "0.58"} stroke={activeId === "africa" ? "#93C5FD" : "#60A5FA"} strokeWidth={activeId === "africa" ? "2.4" : "1.4"} className="cursor-pointer transition-all" onClick={() => setActiveId("africa")} />
            <path d="M570 158L624 162L654 196L642 226L598 228L572 198L570 158Z" fill={activeId === "southeast-asia" ? "#DC2626" : "#B91C1C"} fillOpacity={activeId === "southeast-asia" ? "0.94" : "0.64"} stroke={activeId === "southeast-asia" ? "#FCA5A5" : "#F87171"} strokeWidth={activeId === "southeast-asia" ? "2.4" : "1.4"} className="cursor-pointer transition-all" onClick={() => setActiveId("southeast-asia")} />

            <path d="M664 122Q590 80 512 104" stroke="#93C5FD" strokeWidth={activeId === "central-asia" ? "2.6" : "1.5"} strokeDasharray="4 3" opacity={activeId === "central-asia" ? "1" : "0.72"} />
            <path d="M664 122Q568 102 476 162" stroke="#FCA5A5" strokeWidth={activeId === "middle-east" ? "2.6" : "1.5"} strokeDasharray="4 3" opacity={activeId === "middle-east" ? "1" : "0.72"} />
            <path d="M664 122Q542 158 404 214" stroke="#93C5FD" strokeWidth={activeId === "africa" ? "2.6" : "1.5"} strokeDasharray="4 3" opacity={activeId === "africa" ? "1" : "0.72"} />
            <path d="M664 122Q646 164 612 194" stroke="#FCA5A5" strokeWidth={activeId === "southeast-asia" ? "2.6" : "1.5"} strokeDasharray="4 3" opacity={activeId === "southeast-asia" ? "1" : "0.72"} />

            <circle cx="664" cy="122" r="18" fill="url(#koreaGlow)" />
            <circle cx="664" cy="122" r="5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.8" />

            <g>
              <rect x="674" y="110" width="74" height="22" rx="4" fill="#0F172A" stroke="#EF4444" strokeWidth="1.3" />
              <text x="711" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">{t("KOREA HQ", "КОРЕЯ HQ", "كوريا HQ")}</text>

              <g className="cursor-pointer" onClick={() => setActiveId("central-asia")}>
                <rect x="460" y="42" width="104" height="21" rx="4" fill={activeId === "central-asia" ? "#1D4ED8" : "#0F172A"} fillOpacity="0.95" stroke="#60A5FA" strokeWidth={activeId === "central-asia" ? "1.5" : "1"} />
                <text x="512" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="700">{t("Central Asia", "Центр. Азия", "آسيا الوسطى")}</text>
              </g>
              <g className="cursor-pointer" onClick={() => setActiveId("middle-east")}>
                <rect x="465" y="200" width="100" height="21" rx="4" fill={activeId === "middle-east" ? "#DC2626" : "#0F172A"} fillOpacity="0.95" stroke="#F87171" strokeWidth={activeId === "middle-east" ? "1.5" : "1"} />
                <text x="515" y="214" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="700">{t("Middle East", "Ближний Восток", "الشرق الأوسط")}</text>
              </g>
              <g className="cursor-pointer" onClick={() => setActiveId("africa")}>
                <rect x="358" y="234" width="76" height="21" rx="4" fill={activeId === "africa" ? "#1D4ED8" : "#0F172A"} fillOpacity="0.95" stroke="#60A5FA" strokeWidth={activeId === "africa" ? "1.5" : "1"} />
                <text x="396" y="248" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="700">{t("Africa", "Африка", "أفريقيا")}</text>
              </g>
              <g className="cursor-pointer" onClick={() => setActiveId("southeast-asia")}>
                <rect x="562" y="236" width="116" height="21" rx="4" fill={activeId === "southeast-asia" ? "#DC2626" : "#0F172A"} fillOpacity="0.95" stroke="#F87171" strokeWidth={activeId === "southeast-asia" ? "1.5" : "1"} />
                <text x="620" y="250" textAnchor="middle" fill="#FFFFFF" fontSize="9.2" fontWeight="700">{t("Southeast Asia", "Юго-Вост. Азия", "جنوب شرق آسيا")}</text>
              </g>
            </g>
          </svg>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {EXPORT_REGIONS.map((region) => {
            const isActive = region.id === activeId;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => setActiveId(region.id)}
                onMouseEnter={() => setActiveId(region.id)}
                className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-start text-xs font-semibold transition-colors ${
                  isActive
                    ? "border-blue-400 bg-blue-600/25 text-white"
                    : "border-slate-700/80 bg-slate-800/60 text-slate-300 hover:border-slate-500 hover:text-white"
                }`}
              >
                <MapPin
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? "text-red-400" : "text-slate-400"
                  }`}
                />
                <span className="truncate">{region.name[lang]}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span className="font-bold text-white">
              {activeRegion.name[lang]}
            </span>
            <span className="text-[11px] font-medium text-blue-300">
              {activeRegion.markets[lang]}
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
            {activeRegion.focus[lang]}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-slate-800 pt-2.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {t("Common Engines:", "Популярные двигатели:", "المحركات الأكثر طلباً:")}
            </span>
            <div className="flex flex-wrap gap-1.5" dir="ltr">
              {activeRegion.engineCodes.map((code) => (
                <Link
                  key={code}
                  href={`/products?q=${encodeURIComponent(code)}`}
                  className="tabular-nums rounded border border-slate-700 bg-slate-800 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-200 transition-colors hover:border-red-400 hover:bg-red-600/25 hover:text-white"
                >
                  {code}
                </Link>
              ))}
            </div>
            <Link
              href="/catalogs"
              className="ms-auto inline-flex items-center gap-1 text-[11px] font-semibold text-blue-300 hover:text-white"
            >
              <span>{t("OEM Finder", "Поиск OEM", "بحث OEM")}</span>
              <ArrowRight className="h-3 w-3 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
