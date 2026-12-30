"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";

interface PartFinderProps {
  initialQuery?: string;
  placeholder?: string;
  buttonLabel?: string;
  theme?: "dark" | "light";
  onSearchSubmit?: (query: string) => void;
}

export function PartFinder({
  initialQuery = "",
  placeholder = "Search OEM No., Engine Code (D4CB, G4KD), or Car Model...",
  buttonLabel = "Find Parts",
  theme = "dark",
  onSearchSubmit,
}: PartFinderProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (onSearchSubmit) {
      onSearchSubmit(trimmed);
      return;
    }
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  const quickTerms = ["D4CB", "G4KD", "23410-2F000", "Z20S1", "L4KA"];

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className={`flex flex-col gap-2 rounded-xl border p-2 transition-all sm:flex-row sm:items-center ${
          theme === "dark"
            ? "border-white/90 bg-white shadow-2xl shadow-black/30 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/30"
            : "border-slate-300 bg-white shadow-lg focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20"
        }`}
      >
        <div className="flex flex-1 items-center gap-3 px-3 py-2">
          <Search className="h-5 w-5 shrink-0 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label="Search by OEM Part Number, Engine Code, or Car Model"
            className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-500 sm:text-[15px]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <span>{buttonLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className={theme === "dark" ? "text-slate-300" : "text-slate-500"}>
          Quick search:
        </span>
        {quickTerms.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => {
              setQuery(term);
              if (onSearchSubmit) {
                onSearchSubmit(term);
              } else {
                router.push(`/products?q=${encodeURIComponent(term)}`);
              }
            }}
            className={`tabular-nums rounded-md border px-2 py-0.5 font-medium transition-colors ${
              theme === "dark"
                ? "border-slate-700 bg-slate-800/70 text-slate-300 hover:border-blue-500 hover:text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-500 hover:text-blue-700"
            }`}
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
