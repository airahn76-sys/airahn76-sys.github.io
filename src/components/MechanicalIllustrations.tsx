import React from "react";
import { Camera, Gauge, Layers, Disc3, Factory, ShieldCheck } from "lucide-react";

export function PistonIllustration({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Technical crosshair */}
      <line x1="80" y1="8" x2="80" y2="152" stroke="#334155" strokeWidth="1" strokeDasharray="3 4" />
      <line x1="16" y1="92" x2="144" y2="92" stroke="#334155" strokeWidth="1" strokeDasharray="3 4" />
      {/* Piston crown */}
      <rect x="42" y="28" width="76" height="10" rx="2" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
      {/* Ring grooves */}
      <rect x="42" y="38" width="76" height="5" fill="#0F172A" stroke="#64748B" strokeWidth="1" />
      <rect x="42" y="43" width="76" height="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.2" />
      <rect x="42" y="49" width="76" height="5" fill="#0F172A" stroke="#DC2626" strokeWidth="1.2" />
      <rect x="42" y="54" width="76" height="6" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.2" />
      <rect x="42" y="60" width="76" height="6" fill="#0F172A" stroke="#64748B" strokeWidth="1" />
      {/* Skirt body */}
      <path
        d="M42 66H118V122C118 125.314 115.314 128 112 128H99V114C99 108 91 104 80 104C69 104 61 108 61 114V128H48C44.6863 128 42 125.314 42 122V66Z"
        fill="#1E293B"
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />
      {/* Wrist pin bore */}
      <circle cx="80" cy="92" r="15" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.5" />
      <circle cx="80" cy="92" r="10" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />
      <circle cx="80" cy="92" r="4" fill="#DC2626" />
      {/* Crown combustion bowl outline */}
      <path d="M58 28L64 34H96L102 28" stroke="#64748B" strokeWidth="1.2" />
      {/* Technical dimension markers */}
      <line x1="42" y1="18" x2="118" y2="18" stroke="#64748B" strokeWidth="1" />
      <line x1="42" y1="14" x2="42" y2="22" stroke="#64748B" strokeWidth="1" />
      <line x1="118" y1="14" x2="118" y2="22" stroke="#64748B" strokeWidth="1" />
      <text x="80" y="14" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
        BORE Ø
      </text>
    </svg>
  );
}

export function RingSetIllustration({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top compression ring */}
      <ellipse cx="80" cy="48" rx="48" ry="16" stroke="#CBD5E1" strokeWidth="5" />
      <ellipse cx="80" cy="48" rx="48" ry="16" stroke="#0F172A" strokeWidth="1.5" strokeDasharray="6 140" strokeDashoffset="-12" />
      {/* End gap indicator */}
      <line x1="112" y1="36" x2="128" y2="26" stroke="#2563EB" strokeWidth="1.2" />
      <text x="130" y="25" fill="#60A5FA" fontSize="7" fontFamily="monospace">
        TOP
      </text>
      {/* 2nd scraper ring */}
      <ellipse cx="80" cy="80" rx="48" ry="16" stroke="#94A3B8" strokeWidth="5" />
      <ellipse cx="80" cy="80" rx="48" ry="16" stroke="#0F172A" strokeWidth="2" strokeDasharray="6 140" strokeDashoffset="-30" />
      <text x="130" y="83" fill="#94A3B8" fontSize="7" fontFamily="monospace">
        2ND
      </text>
      {/* Oil control ring */}
      <ellipse cx="80" cy="112" rx="48" ry="16" stroke="#2563EB" strokeWidth="5.5" />
      <ellipse cx="80" cy="112" rx="48" ry="16" stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="3 4" />
      <text x="130" y="115" fill="#60A5FA" fontSize="7" fontFamily="monospace">
        OIL
      </text>
      {/* Center axis */}
      <line x1="80" y1="20" x2="80" y2="140" stroke="#334155" strokeWidth="1" strokeDasharray="3 4" />
    </svg>
  );
}

export function MatchedSetIllustration({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ring set behind left */}
      <ellipse cx="58" cy="108" rx="34" ry="11" stroke="#2563EB" strokeWidth="4" />
      <ellipse cx="58" cy="94" rx="34" ry="11" stroke="#94A3B8" strokeWidth="3.5" />
      {/* Piston right */}
      <rect x="78" y="28" width="60" height="72" rx="4" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="78" y1="40" x2="138" y2="40" stroke="#DC2626" strokeWidth="2.5" />
      <line x1="78" y1="48" x2="138" y2="48" stroke="#94A3B8" strokeWidth="2.5" />
      <line x1="78" y1="56" x2="138" y2="56" stroke="#2563EB" strokeWidth="2.5" />
      <circle cx="108" cy="78" r="11" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.4" />
      <circle cx="108" cy="78" r="4" fill="#DC2626" />
      {/* Wrist pin */}
      <rect x="86" y="114" width="44" height="14" rx="7" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.4" />
      <circle cx="93" cy="121" r="4" fill="#0F172A" stroke="#64748B" strokeWidth="1" />
    </svg>
  );
}

interface PhotoSlotProps {
  label: string;
  sublabel?: string;
  variant?: "piston" | "ring" | "matched" | "factory" | "qc";
  aspectClass?: string;
  compact?: boolean;
}

export function IndustrialPhotoSlot({
  label,
  sublabel,
  variant = "piston",
  aspectClass = "h-48",
  compact = false,
}: PhotoSlotProps) {
  const Icon =
    variant === "factory"
      ? Factory
      : variant === "qc"
      ? ShieldCheck
      : variant === "ring"
      ? Disc3
      : variant === "matched"
      ? Layers
      : Gauge;

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden rounded-lg border border-slate-700/80 bg-[#0F172A] bg-industrial-grid flex flex-col items-center justify-center p-4 text-center`}
    >
      {/* Corner precision brackets */}
      <span className="pointer-events-none absolute left-2.5 top-2.5 h-3 w-3 border-l-2 border-t-2 border-slate-600" />
      <span className="pointer-events-none absolute right-2.5 top-2.5 h-3 w-3 border-r-2 border-t-2 border-slate-600" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b-2 border-l-2 border-slate-600" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2 border-slate-600" />

      {variant === "piston" && (
        <PistonIllustration className={compact ? "h-20 w-20" : "h-28 w-28"} />
      )}
      {variant === "ring" && (
        <RingSetIllustration className={compact ? "h-20 w-20" : "h-28 w-28"} />
      )}
      {variant === "matched" && (
        <MatchedSetIllustration className={compact ? "h-20 w-24" : "h-28 w-32"} />
      )}
      {(variant === "factory" || variant === "qc") && (
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/80 text-blue-400">
          <Icon className="h-8 w-8" strokeWidth={1.6} />
        </div>
      )}

      <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-[11px] font-medium tracking-wide text-slate-300">
        <Camera className="h-3 w-3 text-slate-400" />
        <span>{label}</span>
      </div>
      {sublabel && !compact && (
        <p className="mt-1.5 max-w-xs text-xs text-slate-400">{sublabel}</p>
      )}
    </div>
  );
}
