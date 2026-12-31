"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Cog,
  Microscope,
  PackageCheck,
  Ruler,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SeoulShowroomCard } from "@/components/SeoulShowroomCard";
import { useLang } from "@/components/Providers";

export function ManufacturingPageClient() {
  const { lang, t } = useLang();

  const supplyWorkflow = [
    {
      step: "01",
      title: t(
        "OEM & Engine Verification",
        "Проверка OEM и двигателя",
        "التحقق من رقم OEM والمحرك"
      ),
      desc: t(
        "Match vehicle model, engine code, bore diameter, and OEM cross-references prior to quoting to minimize mis-orders.",
        "Сверяем модель, код двигателя, диаметр цилиндра и кросс-номера OEM до выставления счета, чтобы исключить ошибки.",
        "مطابقة طراز السيارة ورمز المحرك وقطر الأسطوانة وأرقام OEM قبل التسعير لتفادي أخطاء الطلب."
      ),
      icon: ClipboardCheck,
    },
    {
      step: "02",
      title: t(
        "Korean Machining & Sizing (APC)",
        "Обработка и размеры в Корее (APC)",
        "التصنيع الكوري والمقاسات (APC)"
      ),
      desc: t(
        "APC pistons are precision-turned for Gasoline, Diesel, and LPI applications across STD, +0.25 mm, and +0.50 mm repair grades.",
        "Поршни APC проходят точную ЧПУ-обработку для бензиновых, дизельных и LPI двигателей в размерах STD, +0.25 и +0.50 мм.",
        "تُصنّع مكابس APC بدقة CNC لمحركات البنزين والديزل وLPI بمقاسات STD و+0.25 و+0.50 مم."
      ),
      icon: Cog,
    },
    {
      step: "03",
      title: t(
        "Dimensional Check & Crown Etching",
        "Контроль геометрии и гравировка",
        "فحص الأبعاد والنقش بالليزر"
      ),
      desc: t(
        "Verify ring-groove width, pin bore alignment, skirt finish, and laser-marked crown identification (APC / Size / MADE IN KOREA).",
        "Проверяем ширину канавок, соосность отверстия под палец, юбку и лазерную метку (APC / Размер / MADE IN KOREA).",
        "التحقق من عرض مجاري الحلقات ومحاذاة المسمار والتشطيب والنقش بالليزر (APC / المقاس / MADE IN KOREA)."
      ),
      icon: Microscope,
    },
    {
      step: "04",
      title: t(
        "Size Sorting, Packing & Dispatch",
        "Сортировка, упаковка и отгрузка",
        "فرز المقاسات والتغليف والشحن"
      ),
      desc: t(
        "Separate APC pistons and KPR/HDR ring sets cleanly, label cartons by part/size, and prepare for export or local forwarder handover.",
        "Раздельно комплектуем поршни APC и кольца KPR/HDR, маркируем коробки по размерам и готовим к экспорту или передаче экспедитору.",
        "فصل مكابس APC عن حلقات KPR/HDR بدقة، ووضع ملصقات المقاس على الكراتين تمهيداً للشحن أو التسليم لوكيل الشحن."
      ),
      icon: PackageCheck,
    },
  ];

  const sizeSpecs = [
    {
      label: t("Company & Brands", "Компания и бренды", "الشركة والعلامات"),
      value: t(
        "K-MAX Co., Ltd. operates APC Pistons (Made in Korea), supplies KPR rings (Korea), and backs its own HDR ring brand (Origin: Taiwan) for models/sizes unavailable in KPR",
        "K-MAX Co., Ltd. развивает APC Pistons (Корея), поставляет кольца KPR (Корея) и собственный бренд колец HDR (производство: Тайвань) для моделей/размеров вне KPR",
        "تدير K-MAX علامة مكابس APC (كوريا)، وتورّد حلقات KPR (كوريا)، وتضمن علامتها الخاصة HDR (المنشأ: تايوان) للموديلات والمقاسات غير المتوفرة في KPR"
      ),
    },
    {
      label: t("Vehicle Platforms", "Марки автомобилей", "منصات السيارات"),
      value: t(
        "Hyundai, Kia & GM Daewoo / Chevrolet — legacy & export-volume models",
        "Hyundai, Kia и GM Daewoo / Chevrolet — популярные и экспортные модели",
        "هيونداي وكيا وGM دايو / شيفروليه — الموديلات الأكثر طلباً للتصدير"
      ),
    },
    {
      label: t("Fuel Types", "Типы топлива", "أنواع الوقود"),
      value: t(
        "Gasoline, Diesel (CRDi / VCDi) & LPI engines",
        "Бензиновые, дизельные (CRDi / VCDi) и LPI двигатели",
        "محركات بنزين وديزل (CRDi / VCDi) وLPI"
      ),
    },
    {
      label: t("Featured Sizes", "Основные размеры", "المقاسات المتوفرة"),
      value: t(
        "STD, +0.25 mm & +0.50 mm (availability varies by engine code; confirm on inquiry)",
        "STD, +0.25 мм и +0.50 мм (наличие зависит от кода двигателя; уточняйте в запросе)",
        "STD و+0.25 مم و+0.50 مم (يتفاوت التوفر حسب رمز المحرك ويؤكد عند الاستفسار)"
      ),
    },
    {
      label: t("Crown Marking", "Маркировка днища", "نقش رأس المكبس"),
      value: t(
        "Laser-etched APC mark, size grade & MADE IN KOREA origin",
        "Лазерная гравировка APC, размер и MADE IN KOREA",
        "نقش بالليزر لعلامة APC والمقاس وعبارة MADE IN KOREA"
      ),
    },
    {
      label: t("Packaging Options", "Варианты упаковки", "خيارات التغليف"),
      value: t(
        "APC / KPR / HDR branded cartons, neutral export boxes & PB custom consultation",
        "Фирменные коробки APC / KPR / HDR, нейтральная упаковка и Private Brand (PB)",
        "علب APC / KPR / HDR الرسمية، علب تصدير محايدة، أو علامة خاصة (PB)"
      ),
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
              { label: t("Supply & QC", "Поставки и ОТК", "التوريد والجودة") },
            ]}
          />

          <div className="max-w-4xl">
            <div className="flex min-h-[28px] flex-wrap items-center gap-2">
              <span className="inline-flex h-7 items-center rounded-full border border-red-500/40 bg-red-500/10 px-3 text-[11px] font-bold uppercase tracking-widest text-red-300">
                {t(
                  "APC Pistons (Made in Korea) • Wide Oversize Supply",
                  "Поршни APC (Корея) • Широкий выбор ремонтных размеров",
                  "مكابس APC (صنع في كوريا) • وفرة المقاسات الزائدة"
                )}
              </span>
            </div>

            <div className="mt-3 flex min-h-[52px] flex-wrap items-center gap-3.5">
              <img
                src="/images/apc-logo.png"
                alt="APC Official Brand Logo"
                className="h-11 w-auto shrink-0 object-contain drop-shadow-md"
              />
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {t(
                  "Product Supply, Sizing & QC",
                  "Поставки, подбор размеров и ОТК",
                  "التوريد والمقاسات ومراقبة الجودة"
                )}
              </h1>
            </div>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {lang === "ru" ? (
                <>
                  <strong className="text-white">K-MAX Co., Ltd.</strong> —
                  компания за брендом{" "}
                  <strong className="text-white">APC Pistons</strong>. Вместо
                  преувеличенных обещаний о мегазаводе мы фокусируемся на главном
                  для закупщика: точной сверке номеров, широком выборе размеров
                  (STD, +0.25, +0.50 мм), реальном контроле качества и аккуратной
                  экспортной упаковке.
                </>
              ) : lang === "ar" ? (
                <>
                  تقف <strong className="text-white">K-MAX Co., Ltd.</strong>{" "}
                  وراء علامة <strong className="text-white">APC Pistons</strong>
                  . بدلاً من المبالغة، نركز على ما يعتمد عليه المشتري يومياً:
                  التحقق الدقيق من الأرقام، وتوفّر المقاسات الزائدة (STD، +0.25،
                  +0.50 مم)، والفحص الفعلي، والتغليف المنظّم للتصدير.
                </>
              ) : (
                <>
                  <strong className="text-white">K-MAX Co., Ltd.</strong> is the
                  company behind{" "}
                  <strong className="text-white">APC Pistons</strong>. Rather
                  than portraying exaggerated mega-plant scale, we focus on what
                  buyers rely on daily: accurate part verification, wide oversize
                  coverage (STD, +0.25, +0.50 mm), real inspection, and organized
                  export packing.
                </>
              )}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/apc-factory"
                className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-3 text-sm font-bold text-white hover:bg-[#B91C1C]"
              >
                <span>
                  {t(
                    "Tour APC Factory",
                    "Экскурсия по заводу APC",
                    "جولة في مصنع APC"
                  )}
                </span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/products/apc-pistons"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-white hover:border-slate-400"
              >
                <span>
                  {t(
                    "Browse APC Pistons",
                    "Смотреть поршни APC",
                    "تصفح مكابس APC"
                  )}
                </span>
              </Link>
              <Link
                href="/quote?interest=APC+Pistons"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-white hover:border-slate-400"
              >
                <span>
                  {t(
                    "Request Size Check",
                    "Проверить размер",
                    "اطلب فحص المقاس"
                  )}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Real Product, CNC & Size Comparison Visuals */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="space-y-3">
              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#F1F5F9] shadow-sm">
                <img
                  src="/images/apc-pistons-lineup-studio.jpg"
                  alt="APC Pistons, wrist pins and snap rings actual lineup"
                  className="h-64 w-full object-cover object-center sm:h-72"
                />
                <span className="absolute bottom-3 start-3 rounded-md bg-[#0F172A]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {t(
                    "APC Pistons, Wrist Pins & Snap Rings",
                    "Поршни, пальцы и стопорные кольца APC",
                    "مكابس ومسامير وحلقات تثبيت APC"
                  )}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative h-40 overflow-hidden rounded-lg border border-slate-200 bg-[#0F172A] shadow-sm">
                  <img
                    src="/images/apc-factory-cnc-pistons.jpg"
                    alt="CNC machining line for APC pistons in South Korea"
                    className="h-full w-full object-cover object-center"
                  />
                  <span className="absolute bottom-1.5 start-1.5 rounded bg-[#0F172A]/85 px-2 py-0.5 text-[10px] font-medium text-white">
                    {t("CNC Machining • Korea", "ЧПУ обработка • Корея", "تصنيع CNC • كوريا")}
                  </span>
                </div>
                <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
                  <img
                    src="/images/apc-crown-engraving.jpg"
                    alt="APC 0.50 MADE IN KOREA crown laser etching"
                    className="h-full w-full object-contain"
                  />
                  <span
                    dir="ltr"
                    className="absolute bottom-1.5 start-1.5 rounded bg-[#0F172A]/85 px-2 py-0.5 text-[10px] font-medium text-white"
                  >
                    APC 0.50 Crown Mark
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#DC2626]">
              <Ruler className="h-4 w-4" />
              <span>
                {t(
                  "Real Product & Oversize Focus",
                  "Реальный продукт и фокус на размеры",
                  "تركيز عملي على المنتج والمقاسات"
                )}
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              {t(
                "Built Around Exact Sizes & Reliable Supply",
                "Точные размеры и стабильные поставки",
                "دقة في المقاسات وموثوقية في التوريد"
              )}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {t(
                "Every engine rebuild market needs exact bore clearances. Across high-demand Hyundai, Kia, and GM Daewoo applications, we emphasize practical oversize availability — clearly separating what sizes are available per engine code rather than assuming one spec fits every model.",
                "Для капитального ремонта двигателя важны точные зазоры. Для популярных моделей Hyundai, Kia и GM Daewoo мы четко указываем доступные ремонтные размеры по каждому коду двигателя.",
                "يتطلب تجديد كل محرك خلوصاً دقيقاً للأسطوانة. في محركات هيونداي وكيا وGM دايو، نوضح المقاسات الزائدة المتوفرة فعلياً لكل رمز محرك بدقة."
              )}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {[
                t(
                  "Transparent STD, +0.25 mm & +0.50 mm specification listing per SKU",
                  "Четкое указание STD, +0.25 и +0.50 мм для каждого артикула",
                  "تحديد شفاف لمقاسات STD و+0.25 و+0.50 مم لكل صنف"
                ),
                t(
                  "Permanent APC / Size / MADE IN KOREA laser marking on piston crowns",
                  "Лазерная гравировка APC / Размер / MADE IN KOREA на днище поршня",
                  "نقش ليزر دائم بعبارة APC / المقاس / MADE IN KOREA على رأس المكبس"
                ),
                t(
                  "KPR & HDR piston ring sets supplied cleanly as a separate ring product line",
                  "Комплекты колец KPR и HDR поставляются отдельной позицией",
                  "توريد حلقات KPR وHDR كفئة منفصلة وواضحة عن المكابس"
                ),
                t(
                  "In-person sample inspection available at our Dongdaemun-gu office",
                  "Возможен личный осмотр образцов в нашем офисе в Тондэмуне",
                  "إمكانية معاينة العينات شخصياً في مكتبنا بمنطقة دونغ ديمون"
                ),
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-xs">
              {sizeSpecs.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-3 sm:gap-3"
                >
                  <dt className="font-bold text-slate-800">{row.label}</dt>
                  <dd className="text-slate-600 sm:col-span-2">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 4-Step Supply & QC Workflow */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
              {t("Workflow", "Этапы работы", "آلية العمل")}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              {t(
                "From Part Verification to Export Handover",
                "От сверки номера до экспортной отгрузки",
                "من التحقق من القطعة وحتى التسليم للتصدير"
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {supplyWorkflow.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="tabular-nums font-display text-xl font-black text-slate-300">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QC + PB Packaging + Dongdaemun Showroom */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] bg-industrial-grid p-6 text-white sm:p-8">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-400">
                <ShieldCheck className="h-4 w-4" />
                <span>
                  {t(
                    "Inspection & Packaging Options",
                    "Проверка и варианты упаковки",
                    "خيارات الفحص والتغليف"
                  )}
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                {t(
                  "Clean Packing & Private Brand (PB) Consultation",
                  "Надежная упаковка и консультация по Private Brand (PB)",
                  "تغليف منظّم واستشارة العلامة الخاصة (PB)"
                )}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {t(
                  "Orders are verified for OEM code, size marking, and included hardware (pins/snap rings where applicable) before boxing.",
                  "Перед упаковкой каждый заказ проверяется по OEM-коду, маркировке размера и комплектации (пальцы/стопоры).",
                  "تتم مراجعة كل طلبية للتحقق من رقم OEM ووسم المقاس والملحقات (المسامير/حلقات التثبيت) قبل التعبئة."
                )}
              </p>

              <div className="mt-5 space-y-3">
                {[
                  {
                    icon: Wrench,
                    title: t(
                      "APC, KPR & HDR Branded Supply",
                      "Фирменная упаковка APC, KPR и HDR",
                      "توريد بعلب APC وKPR وHDR الرسمية"
                    ),
                    desc: t(
                      "Labeled separately for straightforward distributor stock management and customs packing lists.",
                      "Раздельная маркировка упрощает учет на складе и подготовку упаковочных листов.",
                      "ملصقات منفصلة تسهل إدارة المخزون وإعداد قوائم التعبئة الجمركية."
                    ),
                  },
                  {
                    icon: PackageCheck,
                    title: t(
                      "Neutral / Export-Grade Cartons",
                      "Нейтральная экспортная упаковка",
                      "كراتين تصدير محايدة"
                    ),
                    desc: t(
                      "Unbranded protective boxes with clear part number, engine code, and size labels.",
                      "Защитные коробки без логотипов с четкими наклейками номера, двигателя и размера.",
                      "علب واقية بدون شعارات مع ملصقات واضحة لرقم القطعة ورمز المحرك والمقاس."
                    ),
                  },
                  {
                    icon: ClipboardCheck,
                    title: t(
                      "Custom Private Brand (PB)",
                      "Частный бренд (Private Brand / PB)",
                      "علامة تجارية خاصة (PB)"
                    ),
                    desc: t(
                      "Custom carton printing and barcode labeling reviewed based on order volume and SKU mix.",
                      "Индивидуальная печать коробок и штрих-кодов согласуется по объему заказа и составу SKU.",
                      "طباعة علب وملصقات باركود خاصة تتم مناقشتها حسب حجم الطلب وتشكيلة الأصناف."
                    ),
                  },
                ].map((opt) => (
                  <div
                    key={opt.title}
                    className="flex items-start gap-3 rounded-xl border border-slate-700/80 bg-slate-900/80 p-4"
                  >
                    <opt.icon className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {opt.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {opt.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/quote?interest=APC+Pistons"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-6 py-3 text-sm font-bold text-white hover:bg-[#B91C1C]"
              >
                <span>
                  {t(
                    "Discuss Supply / PB Order",
                    "Обсудить поставку / PB",
                    "ناقش التوريد أو طلب PB"
                  )}
                </span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>

            <SeoulShowroomCard />
          </div>
        </div>
      </section>
    </div>
  );
}
