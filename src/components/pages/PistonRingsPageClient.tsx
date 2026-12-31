"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Globe2, Layers } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductCatalogView } from "@/components/ProductCatalogView";
import { PistonRingIcon } from "@/components/ProductIcons";
import { useLang } from "@/components/Providers";

export function PistonRingsPageClient() {
  const { lang, t } = useLang();

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0F172A] bg-industrial-grid pb-12 pt-10 text-white sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: t("Home", "Главная", "الرئيسية"), href: "/" },
              { label: t("Products", "Продукция", "المنتجات"), href: "/products" },
              { label: t("Piston Rings", "Поршневые кольца", "حلقات المكبس") },
            ]}
          />
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex min-h-[28px] flex-wrap items-center gap-2">
                <span className="inline-flex h-7 items-center rounded-full border border-red-400/50 bg-[#DC2626]/20 px-3 text-[11px] font-bold uppercase tracking-wider text-red-200">
                  {t(
                    "Primary Line: KPR (Made in Korea)",
                    "Основная линия: KPR (Корея)",
                    "الخط الأساسي: KPR (صنع في كوريا)"
                  )}
                </span>
                <a
                  href="#hdr-rings"
                  className="inline-flex h-7 items-center rounded-full border border-sky-400/50 bg-[#036EB8]/30 px-3 text-[11px] font-bold uppercase tracking-wider text-sky-100 hover:bg-[#036EB8]/50"
                >
                  {t(
                    "+ HDR (K-MAX Brand)",
                    "+ HDR (бренд K-MAX)",
                    "+ HDR (علامة K-MAX)"
                  )}
                </a>
              </div>
              <div className="mt-3 flex min-h-[52px] flex-wrap items-center gap-3.5">
                <span className="inline-flex h-11 items-center rounded-lg border border-red-400/60 bg-[#DC2626] px-3.5 font-display text-xl font-black tracking-tight text-white shadow-md">
                  KPR
                </span>
                <span className="inline-flex h-11 items-center rounded-lg border border-sky-300/60 bg-[#036EB8] px-3.5 font-display text-xl font-black tracking-tight text-white shadow-md">
                  HDR
                </span>
                <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {t("Piston Rings", "Поршневые кольца", "حلقات المكبس")}
                </h1>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {lang === "ru" ? (
                  <>
                    <strong className="text-red-300">KPR</strong> — наша
                    основная, широко известная корейская линейка поршневых колец
                    для популярных двигателей. Для моделей и ремонтных размеров,
                    которых нет у KPR, K-MAX предлагает{" "}
                    <strong className="text-sky-300">HDR</strong> — собственный
                    бренд колец с гарантией качества K-MAX в одном месте.
                  </>
                ) : lang === "ar" ? (
                  <>
                    تُعد <strong className="text-red-300">KPR</strong> خط
                    حلقات المكبس الكوري الأساسي والأكثر شهرة للمحركات الشائعة.
                    أما الموديلات والمقاسات الزائدة غير المتوفرة في KPR، فتوفّرها
                    K-MAX تحت علامتها الخاصة{" "}
                    <strong className="text-sky-300">HDR</strong> بضمان جودة
                    K-MAX في مكان واحد.
                  </>
                ) : (
                  <>
                    <strong className="text-red-300">KPR</strong> is our primary,
                    widely recognized Korean piston ring line for mainstream
                    engines. For models and oversize specifications that KPR does
                    not produce, K-MAX offers{" "}
                    <strong className="text-sky-300">HDR</strong> — our own
                    quality-backed piston ring brand covering hard-to-find specs
                    in one place.
                  </>
                )}
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  t(
                    "KPR: Mainstream popular SKUs",
                    "KPR: ходовые позиции",
                    "KPR: الأصناف الشائعة"
                  ),
                  t(
                    "HDR: Fills KPR model/size gaps",
                    "HDR: доп. модели и размеры",
                    "HDR: يغطي نواقص KPR"
                  ),
                  t(
                    "Matched pairing with APC pistons",
                    "Подбор в пару к поршням APC",
                    "إقران مع مكابس APC"
                  ),
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-red-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/quote?interest=KPR+Rings"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C]"
                >
                  <span>
                    {t(
                      "Quote KPR Rings",
                      "Запросить KPR",
                      "اطلب سعر KPR"
                    )}
                  </span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link
                  href="/quote?interest=HDR+Rings"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#036EB8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#025A96]"
                >
                  <span>
                    {t(
                      "Quote HDR Rings",
                      "Запросить HDR",
                      "اطلب سعر HDR"
                    )}
                  </span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link
                  href="/products/apc-pistons"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-400 hover:text-white"
                >
                  <span>
                    {t(
                      "View APC Pistons",
                      "Поршни APC",
                      "عرض مكابس APC"
                    )}
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-xl border border-slate-700 bg-[#0F172A] bg-industrial-grid shadow-xl lg:mx-0">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.18)_0%,transparent_72%)]" />
                <img
                  src="/images/kpr-ring-set-cutout.png"
                  alt="KPR Piston Ring Set (Korea Piston Ring) with box"
                  className="relative h-full w-full object-contain px-6 pb-6 pt-12"
                />
                <span className="absolute start-3.5 top-3.5 inline-flex h-9 items-center rounded-lg border border-red-400/60 bg-[#DC2626] px-3 font-display text-sm font-black tracking-tight text-white shadow-md">
                  KPR
                </span>
                <span
                  className="absolute bottom-3 start-3 rounded-md bg-[#0F172A]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-200 backdrop-blur-sm"
                >
                  {t(
                    "Top • 2nd • Oil Ring Sets",
                    "Top • 2nd • Маслосъемные кольца",
                    "حلقات Top • 2nd • Oil"
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPR Featured Catalog */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
            {t(
              "Primary Ring Brand",
              "Основной бренд колец",
              "العلامة الأساسية للحلقات"
            )}
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900">
            {t(
              "KPR Featured References",
              "Базовые позиции KPR",
              "الأصناف المرجعية لحلقات KPR"
            )}
          </h2>
        </div>
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              {t(
                "Loading KPR Ring Sets catalog...",
                "Загрузка каталога колец KPR...",
                "جارٍ تحميل كتالوج حلقات KPR..."
              )}
            </div>
          }
        >
          <ProductCatalogView lockedBrand="kpr" showBrandFilter={false} />
        </Suspense>
      </section>

      {/* Dedicated HDR K-MAX Own Ring Brand Section */}
      <section
        id="hdr-rings"
        className="border-t border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#036EB8]/25 bg-gradient-to-br from-[#F0F7FC] via-white to-slate-50 p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-800 bg-[#051F35] bg-industrial-grid px-6 py-12 text-center text-white shadow-lg">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(3,110,184,0.45)_0%,transparent_72%)]" />
                <div className="relative flex items-center gap-3">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/50 bg-[#036EB8]/45 text-sky-100">
                    <PistonRingIcon className="h-8 w-8" />
                  </span>
                  <span className="ltr-val font-display text-5xl font-black tracking-tight text-white">
                    HDR
                  </span>
                </div>
                <div className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-sky-300/50 bg-[#036EB8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  <Globe2 className="h-3.5 w-3.5" />
                  <span>
                    {t(
                      "Quality Backed by K-MAX",
                      "Гарантия качества K-MAX",
                      "جودة مضمونة من K-MAX"
                    )}
                  </span>
                </div>
                <p className="relative mt-3 max-w-xs text-xs leading-relaxed text-sky-100/90">
                  {t(
                    "K-MAX’s own piston ring brand — curated for models and oversize specs not produced by KPR.",
                    "Собственный бренд поршневых колец K-MAX — для моделей и ремонтных размеров, которых нет у KPR.",
                    "علامة K-MAX الخاصة لحلقات المكبس — مخصصة للموديلات والمقاسات الزائدة غير المنتجة لدى KPR."
                  )}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#036EB8]/30 bg-[#036EB8]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#036EB8]">
                <Layers className="h-3.5 w-3.5" />
                <span>
                  {t(
                    "Why K-MAX Also Carries HDR",
                    "Зачем K-MAX выпускает HDR",
                    "لماذا توفر K-MAX علامة HDR أيضاً"
                  )}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t(
                  "HDR Piston Ring Sets — Covering What KPR Does Not Make",
                  "Кольца HDR — позиции, которых нет в линейке KPR",
                  "حلقات HDR — تغطي الموديلات غير المتوفرة في KPR"
                )}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {lang === "ru" ? (
                  <>
                    Хотя <strong className="text-[#DC2626]">KPR</strong> (Корея)
                    — проверенный основной бренд, некоторые коды двигателей и
                    ремонтные размеры не входят в каталог KPR. Чтобы вам не
                    приходилось искать другого поставщика,{" "}
                    <strong className="text-slate-900">K-MAX</strong> предлагает
                    такие позиции под собственным брендом{" "}
                    <strong className="text-[#036EB8]">HDR</strong> со
                    стандартом качества K-MAX.
                  </>
                ) : lang === "ar" ? (
                  <>
                    رغم أن <strong className="text-[#DC2626]">KPR</strong>{" "}
                    (كوريا) علامة أساسية موثوقة، إلا أن بعض رموز المحركات
                    والمقاسات الزائدة غير متوفرة في كتالوجها. ولتوفير عناء
                    البحث لدى موردين آخرين، تقدم{" "}
                    <strong className="text-slate-900">K-MAX</strong> هذه
                    الأصناف تحت علامتها الخاصة{" "}
                    <strong className="text-[#036EB8]">HDR</strong> وفق معايير
                    جودة K-MAX.
                  </>
                ) : (
                  <>
                    While <strong className="text-[#DC2626]">KPR</strong> (Made
                    in Korea) is a widely trusted primary brand, certain engine
                    codes and specific oversize dimensions are not available
                    inside the KPR catalog. To save buyers from splitting orders
                    across extra suppliers,{" "}
                    <strong className="text-slate-900">K-MAX</strong> offers
                    those gap models under our own{" "}
                    <strong className="text-[#036EB8]">HDR</strong> brand,
                    backed by K-MAX’s quality standard.
                  </>
                )}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    title: t(
                      "Quality Backed by K-MAX",
                      "Гарантия качества K-MAX",
                      "جودة مضمونة من K-MAX"
                    ),
                    desc: t(
                      "Selected and inspected to K-MAX B2B standards. Origin reference: KPR (Korea) · HDR (Taiwan).",
                      "Отбор и проверка по B2B-стандартам K-MAX. Происхождение: KPR (Корея) · HDR (Тайвань).",
                      "اختيار وفحص وفق معايير K-MAX التجارية. بلد المنشأ: KPR (كوريا) · HDR (تايوان)."
                    ),
                  },
                  {
                    title: t(
                      "Gap Models & Oversizes",
                      "Недостающие модели и размеры",
                      "الموديلات والمقاسات المكمّلة"
                    ),
                    desc: t(
                      "Selected strictly for vehicle applications and repair sizes unavailable from KPR.",
                      "Подобраны именно для моделей и ремонтных размеров, которых нет у KPR.",
                      "منتقاة خصيصاً للتطبيقات والمقاسات الزائدة غير المتوفرة لدى KPR."
                    ),
                  },
                  {
                    title: t(
                      "Consolidated B2B Quotation",
                      "Единый оптовый запрос",
                      "عرض سعر موحّد"
                    ),
                    desc: t(
                      "Combine APC pistons, KPR rings, and HDR gap-fill rings in a single RFQ inquiry.",
                      "Объедините поршни APC, кольца KPR и HDR в одном запросе цены (RFQ).",
                      "ادمج مكابس APC وحلقات KPR وحلقات HDR في طلب عرض سعر واحد."
                    ),
                  },
                  {
                    title: t(
                      "Sample & Spec Verification",
                      "Проверка размеров и образцов",
                      "التحقق من المقاسات والعينات"
                    ),
                    desc: t(
                      "Send your OEM number, engine code, or ring thickness (Top/2nd/Oil) to verify HDR coverage.",
                      "Отправьте номер OEM, код двигателя или толщину колец (Top/2nd/Oil) для проверки наличия HDR.",
                      "أرسل رقم OEM أو رمز المحرك أو سماكة الحلقات (Top/2nd/Oil) للتحقق من توفر HDR."
                    ),
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#036EB8]" />
                      <div>
                        <h3 className="text-xs font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/quote?interest=HDR+Rings"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#036EB8] px-5 py-3 text-sm font-bold text-white hover:bg-[#025A96]"
                >
                  <span>
                    {t(
                      "Check HDR Availability by OEM / Size",
                      "Проверить наличие HDR по OEM / размеру",
                      "تحقق من توفر HDR برقم OEM / المقاس"
                    )}
                  </span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <Link
                  href="/catalogs"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <span>
                    {t(
                      "Search KPR First",
                      "Сначала поиск по KPR",
                      "ابحث في KPR أولاً"
                    )}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
