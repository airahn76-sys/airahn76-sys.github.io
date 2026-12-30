import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { COMPANY_INFO } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Official Contact */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src="/images/kmax-logo-mark.png"
                alt="K-MAX logo"
                className="h-12 w-auto rounded-[5px] object-contain shadow-md ring-1 ring-white/15"
              />
              <div className="border-l border-slate-700 pl-4">
                <div className="font-display text-base font-extrabold tracking-tight text-white">
                  {COMPANY_INFO.name}
                </div>
                <div className="text-xs text-slate-400">
                  {COMPANY_INFO.tagline}
                </div>
              </div>
            </div>

            <div className="mt-4 inline-flex flex-wrap items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Brands
              </span>
              <span className="h-4 w-px bg-slate-700" />
              <img
                src="/images/apc-logo.png"
                alt="APC Pistons"
                className="h-6 w-auto object-contain"
              />
              <span className="text-[11px] font-semibold text-slate-300">
                Pistons
              </span>
              <span className="h-4 w-px bg-slate-700" />
              <span className="rounded bg-[#2563EB]/25 px-1.5 py-0.5 font-display text-[11px] font-extrabold text-blue-300">
                KPR
              </span>
              <span className="text-[11px] font-semibold text-slate-300">
                Rings
              </span>
            </div>

            <div className="mt-5 space-y-2.5 text-sm text-slate-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>{COMPANY_INFO.address}</span>
              </p>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                  <a
                    href={COMPANY_INFO.telHref}
                    className="tabular-nums hover:text-white"
                  >
                    Tel: {COMPANY_INFO.tel}
                  </a>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Printer className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="tabular-nums">Fax: {COMPANY_INFO.fax}</span>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-white"
                >
                  Email: {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Product Lines */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products/apc-pistons" className="hover:text-white">
                  APC Engine Pistons
                </Link>
              </li>
              <li>
                <Link href="/products/kpr-rings" className="hover:text-white">
                  KPR Piston Ring Sets
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white">
                  All Engine Parts
                </Link>
              </li>
            </ul>
          </div>

          {/* By Car Maker */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Car Makers
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/products?maker=hyundai"
                  className="hover:text-white"
                >
                  HYUNDAI
                </Link>
              </li>
              <li>
                <Link href="/products?maker=kia" className="hover:text-white">
                  KIA
                </Link>
              </li>
              <li>
                <Link
                  href="/products?maker=gm-daewoo"
                  className="hover:text-white"
                >
                  GM DAEWOO / CHEVROLET
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Company &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/manufacturing" className="hover:text-white">
                  Manufacturing &amp; QC
                </Link>
              </li>
              <li>
                <Link href="/catalogs" className="hover:text-white">
                  Catalogs &amp; OEM Finder
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us &amp; Export Markets
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white">
                  Ordering Guide &amp; FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/quote"
                  className="font-semibold text-red-400 hover:text-red-300"
                >
                  Get a Free Quote
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p className="leading-relaxed">
            <span className="block sm:inline">{COMPANY_INFO.copyright}</span>
            <span className="mx-1.5 hidden text-slate-600 sm:inline">|</span>
            <span className="mt-1 inline-flex items-center gap-2 sm:mt-0">
              <Link href="/terms" className="hover:text-white">
                Terms of Use
              </Link>
              <span className="text-slate-600">|</span>
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </span>
          </p>
          <p className="text-slate-500">
            100% Made in Korea • Factory-Direct Global Export
          </p>
        </div>
      </div>
    </footer>
  );
}
