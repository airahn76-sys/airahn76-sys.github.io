"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Building2, Calendar, Globe2, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { COMPANY_INFO, EXPORT_REGIONS } from "@/data/site";
import { WorldExportMap } from "@/components/WorldExportMap";
import { SeoulShowroomCard } from "@/components/SeoulShowroomCard";
import { useLang } from "@/components/Providers";

export function AboutPageClient() {
  const { lang, t } = useLang();

  const updates = [
    {
      date: "2026-12-31",
      category: t("Website & Catalog", "Сайт и каталог", "الموقع والكتالوج"),
      title: t(
        "Oversize Size Filtering & Multi-Item RFQ List Added",
        "Добавлены фильтр по размерам и общий список запроса (RFQ)",
        "إضافة تصفية المقاسات الزائدة وقائمة التسعير متعددة الأصناف"
      ),
      summary: t(
        "Search featured references by STD, +0.25 mm, or +0.50 mm oversize specs, pair APC pistons with matching KPR rings, and build multi-SKU inquiries.",
        "Ищите позиции по размерам STD, +0.25 и +0.50 мм, добавляйте пару поршень APC + кольца KPR и формируйте оптовый запрос.",
        "ابحث في الأصناف المرجعية حسب مقاسات STD و+0.25 و+0.50 مم، واجمع مكابس APC مع حلقات KPR في طلب تسعير واحد."
      ),
      href: "/catalogs",
      linkLabel: t("Open OEM Finder →", "Открыть поиск OEM →", "افتح البحث بـ OEM →"),
    },
    {
      date: "2026-12-25",
      category: t("Catalog Coverage", "Каталог", "تغطية الكتالوج"),
      title: t(
        "15 Featured Hyundai, Kia & GM Daewoo Engine References Published",
        "Опубликовано 15 базовых позиций Hyundai, Kia и GM Daewoo",
        "نشر 15 صنفاً مرجعياً لمحركات هيونداي وكيا وGM دايو"
      ),
      summary: t(
        "Online reference index covers D4CB, D4HA, D4HB, G4KD, G4NA, L4KA, D4FA, D4EA, G4FC, G4KJ, L6DB, Z20S1, F16D3, and A18XER with OEM cross-references.",
        "Онлайн-справочник охватывает D4CB, D4HA, D4HB, G4KD, G4NA, L4KA, D4FA, D4EA, G4FC, G4KJ, L6DB, Z20S1, F16D3 и A18XER с номерами OEM.",
        "يشمل الفهرس الرقمي محركات D4CB وD4HA وD4HB وG4KD وG4NA وL4KA وD4FA وD4EA وG4FC وG4KJ وL6DB وZ20S1 وF16D3 وA18XER مع أرقام OEM."
      ),
      href: "/products",
      linkLabel: t("Browse Featured Parts →", "Смотреть позиции →", "تصفح المنتجات →"),
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-[#0F172A] bg-industrial-grid pb-12 pt-10 text-white sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: t("Home", "Главная", "الرئيسية"), href: "/" },
              { label: t("About", "О компании", "عن الشركة") },
            ]}
          />
          <div className="flex min-h-[28px] items-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
              {t(
                "About K-MAX Co., Ltd.",
                "О компании K-MAX Co., Ltd.",
                "عن شركة K-MAX Co., Ltd."
              )}
            </p>
          </div>
          <div className="mt-3 flex min-h-[52px] items-center">
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {t(
                "Company Behind APC Pistons",
                "Компания за брендом APC Pistons",
                "الشركة المالكة لعلامة APC Pistons"
              )}
            </h1>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {lang === "ru" ? (
              <>
                K-MAX Co., Ltd. — поставщик деталей двигателя из Сеула: собственный
                бренд поршней <strong>APC Pistons</strong> (Корея), основная
                корейская линейка колец <strong>KPR</strong> и собственный бренд
                колец <strong>HDR</strong> для моделей и размеров вне каталога KPR.
              </>
            ) : lang === "ar" ? (
              <>
                K-MAX Co., Ltd. هي شركة متخصصة في قطع غيار المحركات مقرها سيول،
                تدير علامة مكابس <strong>APC Pistons</strong> (صنع في كوريا)،
                وتورّد خط حلقات <strong>KPR</strong> الأساسي (كوريا)، وتقدّم
                علامتها الخاصة <strong>HDR</strong> للموديلات والمقاسات غير
                المتوفرة في KPR.
              </>
            ) : (
              <>
                K-MAX Co., Ltd. is a Seoul-based engine parts supplier operating
                the <strong>APC Pistons</strong> brand (Made in Korea), supplying{" "}
                <strong>KPR</strong> as our primary Korean piston ring line, and
                offering our own <strong>HDR</strong> piston ring brand for models
                and sizes not covered by KPR.
              </>
            )}
          </p>
        </div>
      </section>

      {/* Company & Brand Structure */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
              <Building2 className="h-4 w-4" />
              <span>
                {t(
                  "Focused Specialist • EN / RU / AR Support",
                  "Узкая специализация • Поддержка EN / RU / AR",
                  "تخصص دقيق • دعم EN / RU / AR"
                )}
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              {t(
                "Clear Brand Roles. Practical B2B Supply.",
                "Четкие роли брендов. Практичные B2B-поставки.",
                "أدوار واضحة للعلامات. توريد B2B عملي."
              )}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {lang === "ru" ? (
                <>
                  Вместо распыления на случайные автозапчасти,{" "}
                  <strong className="text-slate-900">K-MAX Co., Ltd.</strong>{" "}
                  специализируется исключительно на деталях цилиндро-поршневой
                  группы для популярных и экспортных корейских автомобилей:
                </>
              ) : lang === "ar" ? (
                <>
                  بدلاً من التشتت بين قطع غيار متنوعة، تركز{" "}
                  <strong className="text-slate-900">K-MAX Co., Ltd.</strong>{" "}
                  حصرياً على مكونات الاحتراق الداخلي للمحركات الكورية عالية الطلب
                  للتصدير:
                </>
              ) : (
                <>
                  Instead of spreading across unrelated auto parts,{" "}
                  <strong className="text-slate-900">K-MAX Co., Ltd.</strong>{" "}
                  focuses strictly on internal engine combustion components for
                  legacy and export-volume Korean vehicles:
                </>
              )}
            </p>

            <div className="mt-4 space-y-2.5 text-xs text-slate-700">
              <div className="rounded-lg border border-[#672A24]/25 bg-[#672A24]/5 p-3.5">
                <span className="font-bold text-[#672A24]">APC Pistons</span> —{" "}
                {t(
                  "K-MAX’s own Korean engine piston brand (Made in Korea), stocked in STD, +0.25 mm, and +0.50 mm options by engine code.",
                  "собственный корейский бренд поршней K-MAX (Корея), в размерах STD, +0.25 мм и +0.50 мм по кодам двигателей.",
                  "علامة مكابس K-MAX الكورية الخاصة (صنع في كوريا)، بمقاسات STD و+0.25 مم و+0.50 مم حسب رمز المحرك."
                )}
              </div>
              <div className="rounded-lg border border-red-200 bg-red-50/60 p-3.5">
                <span className="font-bold text-[#DC2626]">KPR Piston Rings</span>{" "}
                —{" "}
                {t(
                  "Primary, widely recognized Korean piston ring line (Korea Piston Ring) for mainstream engines, quoted separately per engine code.",
                  "основная, широко известная корейская линейка поршневых колец (Korea Piston Ring) для популярных двигателей.",
                  "خط حلقات المكبس الكوري الأساسي والأكثر شهرة (Korea Piston Ring) للمحركات الشائعة."
                )}
              </div>
              <div className="rounded-lg border border-[#036EB8]/30 bg-[#036EB8]/5 p-3.5">
                <span className="font-bold text-[#036EB8]">
                  {t(
                    "HDR Piston Rings (K-MAX Own Brand)",
                    "Кольца HDR (собственный бренд K-MAX)",
                    "حلقات HDR (علامة K-MAX الخاصة)"
                  )}
                </span>{" "}
                —{" "}
                {t(
                  "Quality-backed piston ring brand offered by K-MAX to supply models and oversize specs that KPR does not cover (Origin: Taiwan).",
                  "бренд поршневых колец с гарантией качества K-MAX для моделей и ремонтных размеров, которых нет у KPR (производство: Тайвань).",
                  "علامة حلقات مكبس بضمان جودة K-MAX لتغطية الموديلات والمقاسات الزائدة غير المتوفرة في KPR (المنشأ: تايوان)."
                )}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {t(
                "We serve overseas importers, engine rebuilders, and domestic Korean automotive exporters with clear part-number verification, oversize checking, and dependable export packing from Dongdaemun-gu, Seoul.",
                "Мы обслуживаем зарубежных импортеров, моторные мастерские и корейских экспортеров автозапчастей, обеспечивая точную сверку OEM, проверку размеров и надежную упаковку из Тондэмуна (Сеул).",
                "نخدم المستوردين الدوليين وورش تجديد المحركات ومصدّري قطع الغيار داخل كوريا مع تحقق دقيق من الأرقام وفحص المقاسات وتغليف موثوق من دونغ ديمون، سيول."
              )}
            </p>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                <div>
                  <div className="font-bold text-slate-900">
                    <span className="ltr-val">{COMPANY_INFO.name}</span> —{" "}
                    {t("Seoul Office", "Офис в Сеуле", "مكتب سيول")}
                  </div>
                  <div className="ltr-val mt-0.5 text-xs text-slate-600">
                    {COMPANY_INFO.address}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {COMPANY_INFO.addressNote[lang]} •{" "}
                    {COMPANY_INFO.businessHours[lang]}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SeoulShowroomCard />
          </div>
        </div>
      </section>

      {/* Export Demand Corridors */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
              <Globe2 className="h-4 w-4" />
              <span>
                {t(
                  "Export Markets by Engine Demand",
                  "Экспортные рынки по спросу",
                  "أسواق التصدير حسب طلب المحركات"
                )}
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              {t(
                "Key Markets & Popular Engine Codes",
                "Ключевые рынки и популярные коды двигателей",
                "الأسواق الرئيسية ورموز المحركات الشائعة"
              )}
            </h2>
          </div>

          <WorldExportMap />

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPORT_REGIONS.map((region) => (
              <div
                key={region.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-display text-base font-bold text-slate-900">
                  {region.name[lang]}
                </h3>
                <p className="mt-1 text-xs font-semibold text-blue-700">
                  {region.markets[lang]}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {region.focus[lang]}
                </p>
                <div className="mt-3 flex flex-wrap gap-1" dir="ltr">
                  {region.engineCodes.map((code) => (
                    <Link
                      key={code}
                      href={`/products?q=${encodeURIComponent(code)}`}
                      className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-800 hover:bg-[#0F172A] hover:text-white"
                    >
                      {code}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dated Site & Catalog Log */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Calendar className="h-4 w-4" />
              <span>
                {t(
                  "Catalog & Platform Updates",
                  "Обновления каталога и сайта",
                  "تحديثات الكتالوج والمنصة"
                )}
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              {t("Recent Updates", "Последние обновления", "أحدث التحديثات")}
            </h2>
          </div>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C]"
          >
            <span>{t("Request a Quote", "Запросить цену", "اطلب عرض سعر")}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {updates.map((update) => (
            <article
              key={update.date}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="ltr-val tabular-nums rounded bg-[#0F172A] px-2 py-0.5 text-[10px] font-bold text-white">
                  {update.date}
                </span>
                <span className="inline-flex rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                  {update.category}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
                {update.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {update.summary}
              </p>
              <Link
                href={update.href}
                className="mt-4 inline-flex text-xs font-bold text-blue-600 hover:underline"
              >
                {update.linkLabel}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
