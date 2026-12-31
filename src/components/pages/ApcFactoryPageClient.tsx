"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Flame,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useLang } from "@/components/Providers";
import type { LocalizedText } from "@/data/site";

type GalleryZone = "all" | "foundry" | "casting" | "machining";

interface FactoryPhoto {
  id: string;
  src: string;
  zone: Exclude<GalleryZone, "all">;
  step: string;
  orientation: "landscape" | "portrait";
  title: LocalizedText;
  caption: LocalizedText;
  alt: string;
}

const FACTORY_PHOTOS: FactoryPhoto[] = [
  {
    id: "molten-crucible",
    src: "/images/factory/01-molten-alloy-crucible.jpg?v=2",
    zone: "foundry",
    step: "01",
    orientation: "landscape",
    title: {
      en: "Molten Aluminum Alloy Crucible",
      ru: "Тигель с расплавом алюминиевого сплава",
      ar: "بوتقة سبيكة الألمنيوم المصهور",
    },
    caption: {
      en: "Close-up of the circular crucible furnace holding molten aluminum alloy ready for casting ladles.",
      ru: "Крупный план тигельной печи с расплавленным алюминиевым сплавом перед разливкой.",
      ar: "لقطة مقربة للفرن الدائري الذي يحتوي على سبيكة الألمنيوم المصهور الجاهزة للصب.",
    },
    alt: "Cleaned close-up view of molten aluminum alloy inside crucible furnace",
  },
  {
    id: "dual-furnaces",
    src: "/images/factory/02-dual-melting-furnaces.jpg?v=2",
    zone: "foundry",
    step: "01",
    orientation: "portrait",
    title: {
      en: "Dual Holding Furnaces & Ladle Rack",
      ru: "Две печи выдержки и стойка для ковшей",
      ar: "فرنا صهر واحتفاظ بالحرارة مع حامل المغارف",
    },
    caption: {
      en: "Two circular crucible holding furnaces paired with vertical temperature-control cabinets and pouring ladles.",
      ru: "Две круглой формы тигельные печи со шкафами контроля температуры и заливочными ковшами.",
      ar: "فرنان دائريان للاحتفاظ بدرجة الحرارة مع خزائن تحكم ومغارف صب مرتبة.",
    },
    alt: "Two cleaned green crucible holding furnaces with vertical temperature control cabinets",
  },
  {
    id: "furnace-pid",
    src: "/images/factory/03-furnace-pid-control.jpg?v=2",
    zone: "foundry",
    step: "01",
    orientation: "portrait",
    title: {
      en: "Crucible Furnace & Digital PID Cabinet",
      ru: "Тигельная печь и шкаф PID-контроля",
      ar: "فرن البوتقة وخزانة التحكم الرقمي PID",
    },
    caption: {
      en: "Dedicated green control cabinet with analog gauges and digital temperature readouts regulating melt heat.",
      ru: "Шкаф управления с приборами и цифровыми контроллерами температуры для стабильного режима плавки.",
      ar: "لوحة تحكم رقمية PID ومؤشرات قياس لضبط حرارة المصهور بدقة وثبات.",
    },
    alt: "Cleaned circular furnace with digital PID temperature control cabinet and piston samples",
  },
  {
    id: "casting-mold",
    src: "/images/factory/04-gravity-casting-mold.jpg?v=2",
    zone: "casting",
    step: "02",
    orientation: "landscape",
    title: {
      en: "Split Gravity Die Casting Mold",
      ru: "Разъемная форма гравитационного литья",
      ar: "قالب صب بالجاذبية منقسم",
    },
    caption: {
      en: "Refractory-coated split steel die mold with central core assembly and freshly cast raw piston blank.",
      ru: "Стальная форма с огнеупорным покрытием, стержневой сборкой и отлитой заготовкой поршня.",
      ar: "قالب فولاذي مطلي بمادة حرارية مع قلب مركزي ومكبس خام مصبوب حديثاً.",
    },
    alt: "Cleaned split gravity die casting mold coated in white ceramic wash with raw aluminum piston",
  },
  {
    id: "kt15-prep",
    src: "/images/factory/05-blank-prep-kt15-line.jpg?v=2",
    zone: "machining",
    step: "03",
    orientation: "portrait",
    title: {
      en: "Blank Prep Station & KT15 CNC Line",
      ru: "Участок подготовки и линия ЧПУ KT15",
      ar: "محطة تجهيز القوالب وخط CNC KT15",
    },
    caption: {
      en: "Vertical hydraulic piston fixture paired with KT15 CNC lathe and aligned raw cast piston blanks.",
      ru: "Вертикальная оснастка для заготовок рядом с токарным станком ЧПУ KT15 и партией отливок.",
      ar: "ماكينة تثبيت هيدروليكية عمودية بجانب مخرطة CNC KT15 ومكابس خام مصفوفة بانتظام.",
    },
    alt: "Cleaned green vertical processing machine beside KT15 CNC lathe and raw piston blanks",
  },
  {
    id: "cnc-turning",
    src: "/images/factory/06-cnc-turning-finishing.jpg?v=2",
    zone: "machining",
    step: "04",
    orientation: "portrait",
    title: {
      en: "CNC Turning & Ring-Groove Finishing",
      ru: "Токарная обработка ЧПУ и проточка канавок",
      ar: "خراطة CNC وتجهيز مجاري الحلقات",
    },
    caption: {
      en: "KIA CNC turning lathe surrounded by freshly machined aluminum pistons showing ring grooves and pin bores.",
      ru: "Токарный станок ЧПУ с готовыми алюминиевыми поршнями: канавки под кольца и отверстия под палец.",
      ar: "مخرطة CNC مع مكابس ألمنيوم مصنّعة بدقة تظهر مجاري الحلقات وثقوب المسمار.",
    },
    alt: "Cleaned KIA CNC lathe with freshly machined aluminum pistons and ring grooves",
  },
  {
    id: "wrist-pin-aisle",
    src: "/images/factory/07-cnc-aisle-wrist-pins.jpg?v=2",
    zone: "machining",
    step: "05",
    orientation: "landscape",
    title: {
      en: "CNC Corridor & Wrist Pin Finishing",
      ru: "Проход станков ЧПУ и участок пальцев",
      ar: "ممر مخارط CNC وتجهيز مسامير المكبس",
    },
    caption: {
      en: "Multi-machine CNC aisle with bench fixture station and organized tote of precision steel wrist pins.",
      ru: "Линия нескольких станков ЧПУ, верстак с тисками и лоток с готовыми поршневыми пальцами.",
      ar: "ممر يضم عدة مخارط CNC مع طاولة تثبيت وصندوق منظم لمسامير المكبس الفولاذية.",
    },
    alt: "Cleaned CNC lathe corridor with steel wrist pins in unbranded dark tote",
  },
  {
    id: "machining-bay",
    src: "/images/factory/08-machining-bay-quality-motto.jpg?v=2",
    zone: "machining",
    step: "06",
    orientation: "portrait",
    title: {
      en: "Machining Bay & Quality Motto",
      ru: "Участок обработки и девиз качества",
      ar: "صالة التشغيل وشعار الجودة",
    },
    caption: {
      en: "Side-by-side CNC machining stations with rolling carts of machined pistons beneath the plant’s quality banner.",
      ru: "Спаренные станки ЧПУ и тележки с готовыми поршнями под фирменным баннером качества завода.",
      ar: "محطتا تشغيل CNC متجاورتان وعربات مكابس جاهزة أسفل لافتة التزام الجودة.",
    },
    alt: "Cleaned straight-on view of machining bay under Korean quality motto banner",
  },
  {
    id: "secondary-cnc",
    src: "/images/factory/09-secondary-cnc-corridor.jpg?v=2",
    zone: "machining",
    step: "05",
    orientation: "portrait",
    title: {
      en: "Parallel CNC Line & Fixture Bench",
      ru: "Параллельная линия ЧПУ и верстак",
      ar: "خط CNC الموازي وطاولة التجهيز",
    },
    caption: {
      en: "Secondary machining corridor equipped with KT-series lathes, tool benches, and anti-fatigue floor mats.",
      ru: "Второй проход цеха со станками серии KT, инструментальными столами и защитными ковриками.",
      ar: "الممر الثاني المجهّز بمخارط KT وطاولات الأدوات وأرضيات عمل منظمة.",
    },
    alt: "Cleaned secondary CNC machining corridor with bench vise and KT15 lathe",
  },
];

interface ProcessStage {
  step: string;
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  equipment: LocalizedText[];
  checkpoints: LocalizedText[];
  photoIds: string[];
  accentBg: string;
  accentText: string;
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    id: "step-01",
    icon: Flame,
    badge: { en: "Foundry", ru: "Плавление", ar: "الصهر" },
    title: {
      en: "Aluminum Alloy Melting & Thermal Control",
      ru: "Плавка алюминиевого сплава и контроль температуры",
      ar: "صهر سبائك الألمنيوم والتحكم الحراري",
    },
    summary: {
      en: "Two circular crucible holding furnaces maintain piston-grade aluminum alloy in liquid state, regulated by dedicated digital PID temperature-control cabinets and handled with steel ladles.",
      ru: "Две круглой формы тигельные печи поддерживают расплавленный алюминиевый сплав при нужной температуре с помощью цифровых шкафов PID-управления и заливочных ковшей.",
      ar: "يحافظ فرنان دائريان على سبيكة الألمنيوم في الحالة السائلة بدرجة حرارة مضبوطة عبر خزائن تحكم رقمية PID ومغارف صب مخصصة.",
    },
    equipment: [
      {
        en: "2× circular crucible holding furnaces with swing lids",
        ru: "2 тигельные печи выдержки с откидными крышками",
        ar: "فرنان دائريان للاحتفاظ بالحرارة بأغطية مفصلية",
      },
      {
        en: "Digital PID temperature-control cabinets & gauges",
        ru: "Цифровые шкафы PID-контроля и приборы",
        ar: "خزائن تحكم رقمي PID ومؤشرات قياس",
      },
      {
        en: "Dedicated ladle rack for controlled alloy transfer",
        ru: "Стойка заливочных ковшей для подачи расплава",
        ar: "حامل مغارف صب لنقل المعدن السائل",
      },
    ],
    checkpoints: [
      {
        en: "Stable molten holding temperature before each pour",
        ru: "Стабильная температура расплава перед каждой заливкой",
        ar: "استقرار درجة حرارة المصهور قبل كل عملية صب",
      },
      {
        en: "Clean surface skimming to reduce oxide inclusions",
        ru: "Снятие шлака для снижения оксидных включений",
        ar: "تنظيف سطح المصهور لتقليل الشوائب المؤكسدة",
      },
    ],
    photoIds: ["molten-crucible", "dual-furnaces", "furnace-pid"],
    accentBg: "bg-orange-50 border-orange-200",
    accentText: "text-orange-700",
  },
  {
    step: "02",
    id: "step-02",
    icon: Layers,
    badge: { en: "Casting", ru: "Литье", ar: "الصب" },
    title: {
      en: "Gravity Die Casting & Core Forming",
      ru: "Гравитационное литье в кокиль и стержни",
      ar: "الصب بالجاذبية وتشكيل القالب الداخلي",
    },
    summary: {
      en: "Molten alloy is poured into split metallic gravity molds coated with white refractory ceramic wash. Multi-piece steel cores form the internal piston skirt geometry and wrist-pin bosses cleanly.",
      ru: "Расплав заливается в разъемную металлическую форму с белым огнеупорным покрытием. Сборные стальные стержни формируют внутреннюю полость юбки и бобышки под палец.",
      ar: "يُصبّ المعدن داخل قالب فولاذي منقسم مطلي بطبقة حرارية بيضاء، حيث تشكّل النوى الفولاذية التجويف الداخلي وقاعدة مسمار المكبس.",
    },
    equipment: [
      {
        en: "Refractory-coated split permanent steel die mold",
        ru: "Разъемная стальная форма с огнеупорным покрытием",
        ar: "قالب فولاذي دائم مطلي بمادة حرارية",
      },
      {
        en: "Side-ram horizontal clamping frame & center core pin",
        ru: "Боковые зажимные штоки и центральный стержень",
        ar: "إطار تثبيت جانبي ودبوس قالب مركزي",
      },
    ],
    checkpoints: [
      {
        en: "Uniform ceramic mold wash for clean surface release",
        ru: "Равномерное покрытие формы для чистого извлечения отливки",
        ar: "طلاء حراري متجانس لخروج قطعة مصبوبة نظيفة",
      },
      {
        en: "Visual check of raw cast blanks prior to machining",
        ru: "Визуальный осмотр заготовок до механической обработки",
        ar: "فحص بصري للمكبس الخام قبل بدء التشغيل الآلي",
      },
    ],
    photoIds: ["casting-mold"],
    accentBg: "bg-[#672A24]/10 border-[#672A24]/25",
    accentText: "text-[#672A24]",
  },
  {
    step: "03",
    id: "step-03",
    icon: Wrench,
    badge: { en: "Blank Prep", ru: "Подготовка", ar: "التجهيز" },
    title: {
      en: "Raw Blank Clamping, Trimming & First-Stage Machining",
      ru: "Подготовка заготовок и черновая обработка",
      ar: "تجهيز المكابس الخام والتشغيل الأولي",
    },
    summary: {
      en: "Freshly cast piston blanks move from the foundry into the machining hall, where vertical hydraulic fixtures and KT15 CNC lathes prepare reference datum surfaces and remove casting risers.",
      ru: "Отлитые заготовки поступают в цех обработки: вертикальные гидравлические приспособления и станки ЧПУ KT15 снимают литники и формируют базовые поверхности.",
      ar: "تنتقل المكابس الخام إلى صالة التشغيل، حيث تقوم ماكينات التثبيت الهيدروليكية ومخارط CNC KT15 بإزالة الزوائد وتأسيس أسطح القياس.",
    },
    equipment: [
      {
        en: "Vertical hydraulic piston clamping/boring fixture",
        ru: "Вертикальная гидравлическая оснастка",
        ar: "ماكينة تثبيت وتشغيل هيدروليكية عمودية",
      },
      {
        en: "KT15 CNC lathe line fed with aligned blank lots",
        ru: "Токарный станок ЧПУ KT15 с партиями заготовок",
        ar: "مخرطة CNC KT15 المغذّاة بدفعات المكابس الخام",
      },
    ],
    checkpoints: [
      {
        en: "Clean datum seating before outer-diameter turning",
        ru: "Точная база установки перед чистовой обточкой",
        ar: "تثبيت مرجعي دقيق قبل خراطة القطر الخارجي",
      },
      {
        en: "Lot separation by engine code inside clean totes",
        ru: "Разделение партий по коду двигателя в лотках",
        ar: "فصل الدفعات حسب رمز المحرك داخل صناديق منظمة",
      },
    ],
    photoIds: ["kt15-prep"],
    accentBg: "bg-emerald-50 border-emerald-200",
    accentText: "text-emerald-700",
  },
  {
    step: "04",
    id: "step-04",
    icon: Cog,
    badge: { en: "CNC Turning", ru: "ЧПУ обработка", ar: "خراطة CNC" },
    title: {
      en: "Precision CNC Turning, Crown & Ring-Groove Finishing",
      ru: "Точная токарная ЧПУ-обработка, днище и канавки колец",
      ar: "خراطة CNC الدقيقة للرأس ومجاري الحلقات",
    },
    summary: {
      en: "KIA CNC turning centers finish the piston crown face, outer diameter across STD / +0.25 / +0.50 mm repair sizes, skirt contour, and precision Top / 2nd / Oil ring grooves.",
      ru: "Станки ЧПУ KIA формируют днище поршня, наружный диаметр (STD, +0.25 и +0.50 мм), профиль юбки и точные канавки под верхнее, среднее и маслосъемное кольца.",
      ar: "تقوم مخارط KIA CNC بتشطيب رأس المكبس والقطر الخارجي بمقاسات STD و+0.25 و+0.50 مم مع فتح مجاري الحلقات بدقة.",
    },
    equipment: [
      {
        en: "KIA CNC turning lathe with digital operator console",
        ru: "Токарный станок ЧПУ KIA с консолью управления",
        ar: "مخرطة KIA CNC بوحدة تحكم رقمية",
      },
      {
        en: "Air-blow cleaning, dial-gauge stand & hand micrometers",
        ru: "Обдув воздухом, стойка индикатора и инструмент контроля",
        ar: "مسدس هواء للتنظيف وحامل مؤشر قياس وأدوات فحص",
      },
    ],
    checkpoints: [
      {
        en: "Ring-groove width and surface smoothness checked in-process",
        ru: "Проверка ширины и чистоты канавок в процессе работы",
        ar: "فحص عرض ونعومة مجاري الحلقات أثناء التشغيل",
      },
      {
        en: "Controlled oversize increments (STD / +0.25 / +0.50 mm)",
        ru: "Точное соблюдение ремонтных размеров (STD / +0.25 / +0.50 мм)",
        ar: "ضبط المقاسات الزائدة بدقة (STD / +0.25 / +0.50 مم)",
      },
    ],
    photoIds: ["cnc-turning"],
    accentBg: "bg-blue-50 border-blue-200",
    accentText: "text-blue-700",
  },
  {
    step: "05",
    id: "step-05",
    icon: SlidersHorizontal,
    badge: { en: "Line & Pins", ru: "Пальцы и линия", ar: "المسامير والخط" },
    title: {
      en: "Multi-Station Machining & Wrist Pin Pairing",
      ru: "Многооперационная обработка и комплектация пальцами",
      ar: "التشغيل متعدد المحطات وتجهيز مسامير المكبس",
    },
    summary: {
      en: "Parallel CNC corridors handle sequential pin-bore, oil-drain, and secondary finishing tasks while matched precision-ground steel wrist pins are staged alongside each piston batch.",
      ru: "Параллельные линии ЧПУ выполняют последовательную расточку отверстий под палец и финишную доводку; рядом комплектуются шлифованные стальные поршневые пальцы.",
      ar: "تنفّذ خطوط CNC المتوازية عمليات ثقب المسمار والتشطيب الثانوي بالتزامن مع تجهيز مسامير المكبس الفولاذية المطابقة لكل دفعة.",
    },
    equipment: [
      {
        en: "Parallel KT-series CNC lathes & auxiliary workstations",
        ru: "Параллельные станки серии KT и вспомогательные посты",
        ar: "مخارط KT متوازية ومحطات عمل مساعدة",
      },
      {
        en: "Bench vise fixtures & organized steel wrist pin totes",
        ru: "Тиски для оснастки и лотки с поршневыми пальцами",
        ar: "ملازم تثبيت وصناديق منظمة لمسامير المكبس",
      },
    ],
    checkpoints: [
      {
        en: "Pin-bore alignment and smooth sliding clearance fit",
        ru: "Соосность отверстия и плавная посадка пальца",
        ar: "محاذاة ثقب المسمار وخلوص تركيب سلس ودقيق",
      },
      {
        en: "Matched hardware staging prior to final sorting",
        ru: "Подготовка комплекта пальцев перед финальной сортировкой",
        ar: "تجهيز المسامير المطابقة قبل الفرز والتعبئة",
      },
    ],
    photoIds: ["wrist-pin-aisle", "secondary-cnc"],
    accentBg: "bg-slate-100 border-slate-300",
    accentText: "text-slate-800",
  },
  {
    step: "06",
    id: "step-06",
    icon: ShieldCheck,
    badge: { en: "Quality Culture", ru: "Качество", ar: "الجودة" },
    title: {
      en: "Organized Production Floor & Delivery Discipline",
      ru: "Организация цеха и дисциплина сроков",
      ar: "تنظيم صالة الإنتاج والالتزام بالتسليم",
    },
    summary: {
      en: "Finished piston batches are rolled out on wheeled carts directly from machining bays for final checks, crown marking verification, and size-sorted export packing under the plant’s core motto.",
      ru: "Готовые партии поршней вывозятся на тележках для финального контроля, проверки маркировки на днище и сортировки по размерам под единым девизом качества завода.",
      ar: "تُنقل دفعات المكابس الجاهزة بعربات منظمة للفحص النهائي والتأكد من النقش على الرأس والفرز حسب المقاس للتصدير.",
    },
    equipment: [
      {
        en: "Paired CNC machining bays with clear aisle markings",
        ru: "Спаренные посты ЧПУ и четкая разметка проходов",
        ar: "محطات CNC متجاورة مع خطوط أمان أرضية واضحة",
      },
      {
        en: "Dedicated rolling carts sorting parts by SKU & size",
        ru: "Тележки для раздельной сортировки по SKU и размеру",
        ar: "عربات مخصصة لفرز القطع حسب الصنف والمقاس",
      },
    ],
    checkpoints: [
      {
        en: "Final visual check and crown origin etching confirmation",
        ru: "Финальный осмотр и сверка лазерной гравировки",
        ar: "الفحص البصري النهائي وتأكيد نقش المنشأ",
      },
      {
        en: "Clear part-number & oversize carton labeling before dispatch",
        ru: "Четкая маркировка коробок по OEM и размеру перед отгрузкой",
        ar: "ملصقات واضحة لرقم القطعة والمقاس قبل الشحن",
      },
    ],
    photoIds: ["machining-bay"],
    accentBg: "bg-amber-50 border-amber-200",
    accentText: "text-amber-800",
  },
];

export function ApcFactoryPageClient() {
  const { lang, t } = useLang();
  const [zoneFilter, setZoneFilter] = useState<GalleryZone>("all");

  const visibleGallery =
    zoneFilter === "all"
      ? FACTORY_PHOTOS
      : FACTORY_PHOTOS.filter((p) => p.zone === zoneFilter);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Uniform Subpage Hero (matches all other 8 pages pixel-for-pixel) */}
      <section className="bg-[#0F172A] bg-industrial-grid pb-12 pt-10 text-white sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: t("Home", "Главная", "الرئيسية"), href: "/" },
              {
                label: t("Supply & QC", "Поставки и ОТК", "التوريد والجودة"),
                href: "/manufacturing",
              },
              {
                label: t("APC Factory", "Завод APC", "مصنع APC"),
              },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex min-h-[28px] flex-wrap items-center gap-2">
                <span className="inline-flex h-7 items-center rounded-full border border-[#B8574E]/50 bg-[#672A24]/30 px-3 text-[11px] font-bold uppercase tracking-wider text-amber-100">
                  {t(
                    "Inside the APC Piston Plant • Made in Korea",
                    "Внутри завода поршней APC • Корея",
                    "داخل مصنع مكابس APC • صنع في كوريا"
                  )}
                </span>
              </div>

              <div className="mt-3 flex min-h-[52px] flex-wrap items-center gap-3.5">
                <img
                  src="/images/apc-logo.png"
                  alt="APC Official Logo"
                  className="h-11 w-auto shrink-0 object-contain drop-shadow-md"
                />
                <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {t(
                    "APC Piston Factory",
                    "Завод поршней APC",
                    "مصنع مكابس APC"
                  )}
                </h1>
              </div>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {t(
                  "A transparent look inside the South Korean facility producing APC Pistons — tracing real on-site equipment from aluminum alloy melting and gravity die casting through CNC turning, wrist-pin pairing, and final inspection.",
                  "Прозрачный обзор корейского производства поршней APC — реальное оборудование по этапам: от плавки алюминиевого сплава и гравитационного литья до обработки на ЧПУ, комплектации пальцами и контроля качества.",
                  "نظرة شفافة داخل المصنع الكوري لإنتاج مكابس APC — استعراض المعدات الفعلية من صهر سبائك الألمنيوم والصب بالجاذبية وحتى خراطة CNC وتجهيز المسامير والفحص النهائي."
                )}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  t(
                    "6 inferred production stages",
                    "6 реальных этапов выпуска",
                    "6 مراحل إنتاج فعلية"
                  ),
                  t(
                    "9 cleaned real-site photos",
                    "9 реальных фото цеха",
                    "9 صور فعلية منقّاة للمصنع"
                  ),
                  t(
                    "Made in Korea • STD / O/S",
                    "Корея • STD / +0.25 / +0.50",
                    "كوريا • مقاسات STD وO/S"
                  ),
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#process-flow"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B91C1C]"
                >
                  <span>
                    {t(
                      "Explore 6-Step Process",
                      "Смотреть 6 этапов",
                      "استعرض المراحل الست"
                    )}
                  </span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </a>
                <Link
                  href="/products/apc-pistons"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-400 hover:text-white"
                >
                  <span>
                    {t("Browse APC SKUs", "Каталог APC", "تصفح أصناف APC")}
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="relative mx-auto aspect-square w-full max-w-[340px] overflow-hidden rounded-xl border border-slate-700 bg-[#0F172A] shadow-xl lg:mx-0">
                <img
                  src="/images/factory/08-machining-bay-quality-motto.jpg?v=2"
                  alt="APC Piston factory machining bay and quality motto"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-3 bottom-3 text-start">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    {t("Real Plant Motto", "Девиз завода", "شعار المصنع")}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-white">
                    {t(
                      "“Product is our face · On-time delivery is our trust.”",
                      "«Продукция — наше лицо · Сроки — наше доверие.»",
                      "«منتجنا هو وجهنا · والالتزام بالتسليم هو ثقتنا.»"
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 6-Step Process Map */}
      <section
        id="process-flow"
        className="border-b border-slate-200 bg-white py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#672A24]">
                {t(
                  "Production Workflow",
                  "Производственный цикл",
                  "مسار التصنيع"
                )}
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900">
                {t(
                  "From Molten Alloy to Finished APC Piston",
                  "От расплавленного сплава до готового поршня APC",
                  "من المعدن المصهور إلى مكبس APC النهائي"
                )}
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              {t(
                "Click any stage to jump to equipment details & photos",
                "Нажмите на этап, чтобы перейти к фото и описанию",
                "اضغط على أي مرحلة للانتقال إلى تفاصيل المعدات والصور"
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PROCESS_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <a
                  key={stage.id}
                  href={`#${stage.id}`}
                  className="group flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition-all hover:-translate-y-0.5 hover:border-[#672A24]/50 hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${stage.accentBg} ${stage.accentText}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="tabular-nums font-display text-sm font-black text-slate-300 group-hover:text-[#672A24]">
                      {stage.step}
                    </span>
                  </div>
                  <span className="mt-2.5 text-xs font-bold text-slate-900">
                    {stage.badge[lang]}
                  </span>
                  <span className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">
                    {stage.title[lang]}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Stage-by-Stage Walkthrough */}
      <section className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        {PROCESS_STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const stagePhotos = stage.photoIds
            .map((id) => FACTORY_PHOTOS.find((p) => p.id === id))
            .filter((p): p is FactoryPhoto => Boolean(p));
          const flip = idx % 2 === 1;

          return (
            <article
              key={stage.id}
              id={stage.id}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                {/* Text Column */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 ${
                    flip ? "lg:order-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`tabular-nums inline-flex h-8 w-8 items-center justify-center rounded-lg border font-display text-xs font-black ${stage.accentBg} ${stage.accentText}`}
                      >
                        {stage.step}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                        <Icon className="h-3.5 w-3.5" />
                        {stage.badge[lang]}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-slate-900">
                      {stage.title[lang]}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {stage.summary[lang]}
                    </p>

                    <div className="mt-5">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {t(
                          "Observed Equipment & Tooling",
                          "Оборудование на фото",
                          "المعدات والأدوات الظاهرة"
                        )}
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                        {stage.equipment.map((eq) => (
                          <li key={eq.en} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#672A24]" />
                            <span>{eq[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {t(
                        "Quality Checkpoints",
                        "Контроль на этапе",
                        "نقاط فحص الجودة"
                      )}
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                      {stage.checkpoints.map((cp) => (
                        <li key={cp.en} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{cp[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Photos Column */}
                <div
                  className={`flex items-center justify-center bg-[#0F172A]/5 p-4 sm:p-6 lg:col-span-7 ${
                    flip
                      ? "border-b border-slate-200 lg:order-1 lg:border-b-0 lg:border-e"
                      : "border-t border-slate-200 lg:border-s lg:border-t-0"
                  }`}
                >
                  {stagePhotos.length === 1 ? (
                    <figure
                      className={`relative mx-auto w-full overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] shadow-sm ${
                        stagePhotos[0].orientation === "portrait"
                          ? "max-w-[380px] aspect-[3/4]"
                          : "aspect-[16/10]"
                      }`}
                    >
                      <img
                        src={stagePhotos[0].src}
                        alt={stagePhotos[0].alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center"
                      />
                      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/35 to-transparent p-4 text-start">
                        <div className="text-xs font-bold text-white">
                          {stagePhotos[0].title[lang]}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-200">
                          {stagePhotos[0].caption[lang]}
                        </div>
                      </figcaption>
                    </figure>
                  ) : stagePhotos.length === 2 ? (
                    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                      {stagePhotos.map((ph) => (
                        <figure
                          key={ph.id}
                          className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] shadow-sm sm:aspect-[3/4]"
                        >
                          <img
                            src={ph.src}
                            alt={ph.alt}
                            loading="lazy"
                            className="h-full w-full object-cover object-center"
                          />
                          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/35 to-transparent p-3 text-start">
                            <div className="text-xs font-bold text-white">
                              {ph.title[lang]}
                            </div>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : (
                    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                      <figure className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] shadow-sm sm:col-span-2">
                        <img
                          src={stagePhotos[0].src}
                          alt={stagePhotos[0].alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-center"
                        />
                        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/30 to-transparent p-3.5 text-start">
                          <div className="text-xs font-bold text-white">
                            {stagePhotos[0].title[lang]}
                          </div>
                        </figcaption>
                      </figure>
                      {stagePhotos.slice(1).map((ph) => (
                        <figure
                          key={ph.id}
                          className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] shadow-sm"
                        >
                          <img
                            src={ph.src}
                            alt={ph.alt}
                            loading="lazy"
                            className="h-full w-full object-cover object-center"
                          />
                          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/35 to-transparent p-3 text-start">
                            <div className="text-xs font-bold text-white">
                              {ph.title[lang]}
                            </div>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Real Korean Quality Motto Callout */}
      <section className="border-y border-amber-200/80 bg-gradient-to-r from-[#FFFBEB] via-amber-50 to-[#FFFBEB] py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex rounded-full border border-amber-300 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-800">
            {t(
              "Factory Floor Commitment",
              "Принцип производства",
              "مبدأ المصنع"
            )}
          </span>
          <p
            lang="ko"
            className="mt-4 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
          >
            &ldquo;제품은 우리의 얼굴 · 납기는 우리의 신뢰&rdquo;
          </p>
          <p className="mt-2 text-sm font-medium text-slate-700 sm:text-base">
            {t(
              "Our product is our face. On-time delivery is our trust.",
              "Наша продукция — наше лицо. Точные сроки — наше доверие.",
              "منتجنا هو وجهنا، والالتزام بموعد التسليم هو ثقتنا."
            )}
          </p>
        </div>
      </section>

      {/* Full Restored Facility Photo Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              {t(
                "Facility Photo Gallery",
                "Фотогалерея цехов",
                "معرض صور المصنع"
              )}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t(
                "All 9 Cleaned Equipment & Line Photos",
                "Все 9 очищенных фото оборудования",
                "جميع صور المعدات وخطوط الإنتاج (9 صور)"
              )}
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["all", t("All (9)", "Все (9)", "الكل (9)")],
                ["foundry", t("Melting (3)", "Плавка (3)", "الصهر (3)")],
                ["casting", t("Casting (1)", "Литье (1)", "الصب (1)")],
                ["machining", t("CNC & Pins (5)", "ЧПУ и пальцы (5)", "CNC والمسامير (5)")],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setZoneFilter(val)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  zoneFilter === val
                    ? "bg-[#0F172A] text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGallery.map((ph) => (
            <figure
              key={ph.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white text-start shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F172A]">
                <img
                  src={ph.src}
                  alt={ph.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <span className="tabular-nums absolute start-2.5 top-2.5 rounded bg-[#0F172A]/85 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                  {t(`Step ${ph.step}`, `Этап ${ph.step}`, `المرحلة ${ph.step}`)}
                </span>
              </div>
              <figcaption className="p-4">
                <h3 className="text-sm font-bold text-slate-900">
                  {ph.title[lang]}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                  {ph.caption[lang]}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-5 text-center text-[11px] text-slate-500">
          {t(
            "Photos depict authentic Korean production machinery visually cleaned for dust, oil residue, and unrelated crate labels; no equipment layout has been fabricated.",
            "На фото представлено реальное корейское оборудование; убраны пыль, следы масла и сторонние надписи на таре без изменения реальной планировки.",
            "تُظهر الصور معدات الإنتاج الكورية الفعلية بعد تنظيف الغبار وبقايا الزيت وملصقات الصناديق غير المرتبطة دون تعديل تخطيط المعدات."
          )}
        </p>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0F172A] bg-industrial-grid px-6 py-10 text-white shadow-xl sm:flex-row sm:items-center sm:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
              {t("Direct From Korea", "Прямые поставки из Кореи", "مباشرة من كوريا")}
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {t(
                "Need APC Pistons in STD, +0.25 or +0.50 mm?",
                "Нужны поршни APC в размерах STD, +0.25 или +0.50 мм?",
                "هل تحتاج مكابس APC بمقاسات STD أو +0.25 أو +0.50 مم؟"
              )}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {t(
                "Share your engine code, OEM number, or size breakdown for stock and quotation confirmation within 24 business hours.",
                "Отправьте код двигателя, OEM или список размеров — подтвердим наличие и цену за 24 рабочих часа.",
                "أرسل رمز المحرك أو رقم OEM أو قائمة المقاسات لتأكيد التوفر وعرض السعر خلال 24 ساعة عمل."
              )}
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-wrap gap-3 sm:w-auto">
            <Link
              href="/quote?interest=APC+Pistons"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-5 py-3 text-sm font-bold text-white hover:bg-[#B91C1C] sm:flex-none"
            >
              <span>
                {t("Request APC Quote", "Запросить цену APC", "اطلب سعر APC")}
              </span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
            <Link
              href="/manufacturing"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-600 bg-slate-800/70 px-5 py-3 text-sm font-semibold text-white hover:border-slate-400 sm:flex-none"
            >
              <span>
                {t("Supply & QC", "Поставки и ОТК", "التوريد والجودة")}
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
