"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, ChevronDown, ArrowRight, Globe } from "lucide-react";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const [productsExpanded, setProductsExpanded] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-[#0F172A] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div>
            <div className="font-display text-lg font-extrabold tracking-tight text-white">
              K-MAX
            </div>
            <div className="text-[11px] text-slate-400">
              Korean Engine Piston &amp; Ring Specialist
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-5">
          <div className="space-y-1">
            {/* Products Accordion */}
            <div className="border-b border-slate-800/80 pb-3">
              <button
                type="button"
                onClick={() => setProductsExpanded((prev) => !prev)}
                className="flex w-full items-center justify-between py-2.5 text-sm font-semibold text-white"
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform ${
                    productsExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {productsExpanded && (
                <div className="mt-1 space-y-4 pl-3">
                  <div>
                    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      By Product Line
                    </p>
                    <ul className="space-y-1.5">
                      <li>
                        <Link
                          href="/products/apc-pistons"
                          onClick={onClose}
                          className="block rounded-md py-1 text-sm text-slate-300 hover:text-white"
                        >
                          APC Engine Pistons &amp; Pins
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/products/kpr-rings"
                          onClick={onClose}
                          className="block rounded-md py-1 text-sm text-slate-300 hover:text-white"
                        >
                          KPR Piston Ring Sets
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      By Korean Car Maker
                    </p>
                    <ul className="space-y-1.5">
                      <li>
                        <Link
                          href="/products?maker=hyundai"
                          onClick={onClose}
                          className="block rounded-md py-1 text-sm text-slate-300 hover:text-white"
                        >
                          HYUNDAI
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/products?maker=kia"
                          onClick={onClose}
                          className="block rounded-md py-1 text-sm text-slate-300 hover:text-white"
                        >
                          KIA
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/products?maker=gm-daewoo"
                          onClick={onClose}
                          className="block rounded-md py-1 text-sm text-slate-300 hover:text-white"
                        >
                          GM DAEWOO / CHEVROLET
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/manufacturing"
              onClick={onClose}
              className="block border-b border-slate-800/80 py-3.5 text-sm font-semibold text-slate-200 hover:text-white"
            >
              Manufacturing &amp; QC
            </Link>
            <Link
              href="/catalogs"
              onClick={onClose}
              className="block border-b border-slate-800/80 py-3.5 text-sm font-semibold text-slate-200 hover:text-white"
            >
              Catalogs
            </Link>
            <Link
              href="/about"
              onClick={onClose}
              className="block border-b border-slate-800/80 py-3.5 text-sm font-semibold text-slate-200 hover:text-white"
            >
              About Us
            </Link>
            <Link
              href="/support"
              onClick={onClose}
              className="block border-b border-slate-800/80 py-3.5 text-sm font-semibold text-slate-200 hover:text-white"
            >
              Support
            </Link>
          </div>
        </nav>

        <div className="space-y-3 border-t border-slate-800 p-5">
          <div className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-slate-400" />
              Language
            </span>
            <span className="font-semibold text-white">EN (Global)</span>
          </div>
          <Link
            href="/quote"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
