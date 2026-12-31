"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, ClipboardList } from "lucide-react";
import { MegaMenu } from "@/components/MegaMenu";
import { MobileDrawer } from "@/components/MobileDrawer";
import { useLang, useQuoteList, type SiteLang } from "@/components/Providers";

const LANG_OPTIONS: { code: SiteLang; label: string; title: string }[] = [
  { code: "en", label: "EN", title: "English" },
  { code: "ru", label: "RU", title: "Русский" },
  { code: "ar", label: "AR", title: "العربية" },
];

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLang();
  const { count } = useQuoteList();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoveredAt = useRef<number>(0);

  const mobileQuickLinks = [
    { label: t("Products", "Каталог", "المنتجات"), href: "/products" },
    { label: t("APC Pistons", "Поршни APC", "مكابس APC"), href: "/products/apc-pistons" },
    { label: t("Piston Rings", "Поршневые кольца", "حلقات المكبس"), href: "/products/kpr-rings" },
    { label: t("Supply & QC", "Поставки и ОТК", "التوريد والجودة"), href: "/manufacturing" },
    { label: t("Catalogs", "Подбор OEM", "الكتالوجات"), href: "/catalogs" },
    { label: t("About", "О компании", "عن الشركة"), href: "/about" },
    { label: t("Support", "Поддержка", "الدعم"), href: "/support" },
  ];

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
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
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
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3.5 sm:h-[76px] sm:gap-4 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="group flex min-w-0 shrink items-center gap-2.5 sm:shrink-0 sm:gap-3"
          >
            <img
              src="/images/kmax-logo-mark.png"
              alt="K-MAX Co., Ltd. logo"
              className="h-9 w-auto shrink-0 rounded-[5px] object-contain shadow-md shadow-black/30 ring-1 ring-white/15 transition-transform group-hover:scale-[1.02] sm:h-11"
            />
            <div className="min-w-0 border-s border-slate-700 ps-2.5 sm:ps-3">
              <div className="ltr-val truncate font-display text-[11px] font-extrabold uppercase tracking-wider text-white sm:text-xs">
                K-MAX Co., Ltd.
              </div>
              <div className="truncate text-[10px] font-medium leading-tight tracking-wide text-slate-400 sm:text-[11px]">
                {t(
                  "APC Pistons & Korean Parts",
                  "Поршни APC · Корейские авто",
                  "مكابس APC وقطع كورية"
                )}
              </div>
            </div>
          </Link>

          {/* Center: 5 Top-Level Desktop Nav Items */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary Navigation"
          >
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
                className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive("/products") || megaOpen
                    ? "bg-slate-800 text-white"
                    : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
                }`}
              >
                <span>{t("Products", "Продукция", "المنتجات")}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {megaOpen && (
                <div className="absolute start-0 top-full pt-2">
                  <MegaMenu onClose={() => setMegaOpen(false)} />
                </div>
              )}
            </div>

            <Link
              href="/manufacturing"
              className={`rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                isActive("/manufacturing")
                  ? "bg-slate-800 text-white"
                  : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
              }`}
            >
              {t("Supply & QC", "Поставки и ОТК", "التوريد والجودة")}
            </Link>

            <Link
              href="/catalogs"
              className={`rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                isActive("/catalogs")
                  ? "bg-slate-800 text-white"
                  : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
              }`}
            >
              {t("Catalogs", "Каталоги", "الكتالوجات")}
            </Link>

            <Link
              href="/about"
              className={`rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                isActive("/about")
                  ? "bg-slate-800 text-white"
                  : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
              }`}
            >
              {t("About", "О компании", "عن الشركة")}
            </Link>

            <Link
              href="/support"
              className={`rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                isActive("/support")
                  ? "bg-slate-800 text-white"
                  : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
              }`}
            >
              {t("Support", "Поддержка", "الدعم")}
            </Link>
          </nav>

          {/* Right: EN / RU / AR Switcher, Quote List Badge, Primary CTA & Mobile Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div
              className="hidden items-center rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-[11px] font-bold sm:inline-flex"
              role="group"
              aria-label="Language switch"
              dir="ltr"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  title={opt.title}
                  aria-label={`Switch language to ${opt.title}`}
                  aria-pressed={lang === opt.code}
                  onClick={() => setLang(opt.code)}
                  className={`rounded-md px-2 py-1 transition-colors ${
                    lang === opt.code
                      ? "bg-white text-slate-900"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {count > 0 && (
              <Link
                href="/quote"
                aria-label={t(
                  `Quote list (${count} items)`,
                  `Список запроса (${count})`,
                  `قائمة عرض السعر (${count})`
                )}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-blue-400/50 bg-blue-600/20 px-2.5 text-xs font-bold text-blue-200 transition-colors hover:bg-blue-600/35 sm:h-9"
              >
                <ClipboardList className="h-3.5 w-3.5" />
                <span className="tabular-nums">{count}</span>
              </Link>
            )}

            <Link
              href="/quote"
              className="inline-flex h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#DC2626] px-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C] sm:h-9 sm:px-4 sm:text-sm sm:font-semibold"
            >
              <span className="sm:hidden">{t("Quote", "Запрос", "تسعير")}</span>
              <span className="hidden sm:inline">
                {t("Request a Quote", "Запросить цену", "اطلب عرض سعر")}
              </span>
            </Link>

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

        {/* Mobile Quick Navigation Ribbon */}
        <nav
          aria-label="Mobile Quick Navigation"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-slate-800/80 bg-[#0B1222] px-3.5 py-2 lg:hidden"
        >
          {mobileQuickLinks.map((item) => {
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
