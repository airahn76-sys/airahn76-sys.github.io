"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Menu } from "lucide-react";
import { MegaMenu } from "@/components/MegaMenu";
import { MobileDrawer } from "@/components/MobileDrawer";

const LANGUAGES = [
  { code: "EN", label: "English (Global)" },
];

const MOBILE_QUICK_LINKS = [
  { label: "Products", href: "/products" },
  { label: "APC Pistons", href: "/products/apc-pistons" },
  { label: "KPR Rings", href: "/products/kpr-rings" },
  { label: "Factory & QC", href: "/manufacturing" },
  { label: "Catalogs", href: "/catalogs" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
];

export function Navbar() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoveredAt = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(event.target as Node)) {
        setMegaOpen(false);
      }
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setLangOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const handleMouseEnter = () => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
    if (!megaOpen) {
      hoveredAt.current = Date.now();
      setMegaOpen(true);
    }
  };

  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => {
      setMegaOpen(false);
    }, 150);
  };

  const isActive = (href: string) => {
    if (href === "/products") return pathname.startsWith("/products");
    return pathname === href;
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors ${
          scrolled
            ? "border-slate-800 bg-[#0F172A]/95 shadow-lg backdrop-blur-md"
            : "border-slate-800/80 bg-[#0F172A]"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-[78px] sm:gap-4 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <Link href="/" className="group flex min-w-0 shrink items-center gap-2.5 sm:shrink-0 sm:gap-3.5">
            <img
              src="/images/kmax-logo-mark.png"
              alt="K-MAX logo"
              className="h-9 w-auto shrink-0 rounded-[5px] object-contain shadow-md shadow-black/30 ring-1 ring-white/15 transition-transform group-hover:scale-[1.02] sm:h-12"
            />
            <div className="min-w-0 border-l border-slate-700 pl-2.5 sm:pl-3.5">
              <div className="truncate font-display text-[11px] font-extrabold uppercase tracking-wider text-white sm:text-xs">
                K-MAX Co., Ltd.
              </div>
              <div className="truncate text-[10px] font-medium leading-tight tracking-wide text-slate-400 sm:text-[11px]">
                Korean Piston &amp; Ring Specialist
              </div>
            </div>
          </Link>

          {/* Center: 5 Top-Level Desktop Nav Items */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary Navigation"
          >
            {/* 1. Products Mega Menu */}
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => {
                  if (Date.now() - hoveredAt.current < 350) {
                    setMegaOpen(true);
                    return;
                  }
                  setMegaOpen((prev) => !prev);
                }}
                aria-expanded={megaOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive("/products") || megaOpen
                    ? "bg-slate-800 text-white"
                    : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {megaOpen && (
                <div className="absolute left-0 top-full pt-2">
                  <MegaMenu onClose={() => setMegaOpen(false)} />
                </div>
              )}
            </div>

            {/* 2. Manufacturing & QC */}
            <Link
              href="/manufacturing"
              className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive("/manufacturing")
                  ? "bg-slate-800 text-white"
                  : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
              }`}
            >
              Manufacturing &amp; QC
            </Link>

            {/* 3. Catalogs */}
            <Link
              href="/catalogs"
              className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive("/catalogs")
                  ? "bg-slate-800 text-white"
                  : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
              }`}
            >
              Catalogs
            </Link>

            {/* 4. About Us */}
            <Link
              href="/about"
              className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive("/about")
                  ? "bg-slate-800 text-white"
                  : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
              }`}
            >
              About Us
            </Link>

            {/* 5. Support */}
            <Link
              href="/support"
              className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive("/support")
                  ? "bg-slate-800 text-white"
                  : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
              }`}
            >
              Support
            </Link>
          </nav>

          {/* Right: Language, Primary CTA & Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language Dropdown (EN default) */}
            <div ref={langRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-expanded={langOpen}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                <Globe className="h-3.5 w-3.5 text-slate-400" />
                <span>EN</span>
                <ChevronDown className="h-3 w-3 text-slate-400" />
              </button>

              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-44 rounded-lg border border-slate-200 bg-white p-1.5 shadow-xl">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => setLangOpen(false)}
                      className="flex w-full items-center justify-between rounded-md bg-slate-50 px-3 py-2 text-left text-xs font-semibold text-slate-900"
                    >
                      <span>{lang.label}</span>
                      <span className="text-[10px] font-bold uppercase text-blue-600">
                        Active
                      </span>
                    </button>
                  ))}
                  <p className="px-3 pb-1 pt-2 text-[10px] leading-snug text-slate-500">
                    Global English B2B edition for international distributors.
                  </p>
                </div>
              )}
            </div>

            {/* Primary CTA — visible on mobile too for instant B2B RFQ access */}
            <Link
              href="/quote"
              className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg bg-[#DC2626] px-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C] sm:h-9 sm:px-4 sm:text-sm sm:font-semibold"
            >
              <span className="sm:hidden">Quote</span>
              <span className="hidden sm:inline">Get a Quote</span>
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white sm:h-9 sm:w-9 lg:hidden"
            >
              <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Quick Navigation Ribbon */}
        <nav
          aria-label="Mobile Quick Navigation"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-slate-800/80 bg-[#0B1222] px-3.5 py-2 lg:hidden"
        >
          {MOBILE_QUICK_LINKS.map((item) => {
            const active =
              item.href === "/products"
                ? pathname === "/products"
                : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                  active
                    ? "bg-white text-slate-900 shadow-sm"
                    : "border border-slate-700/80 bg-slate-900/70 text-slate-200 hover:border-slate-500 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
