export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://airahn76-sys.github.io";

export const RFQ_ENDPOINT =
  process.env.NEXT_PUBLIC_RFQ_ENDPOINT?.trim() || "";

export const CATALOG_ENDPOINT =
  process.env.NEXT_PUBLIC_CATALOG_ENDPOINT?.trim() || "";

export interface LocalizedText {
  en: string;
  ru: string;
  ar: string;
}

export const COMPANY_INFO = {
  name: "K-MAX Co., Ltd.",
  tagline: {
    en: "APC Pistons • KPR & HDR Piston Rings",
    ru: "Поршни APC • Кольца KPR и HDR",
    ar: "مكابس APC • حلقات KPR و HDR",
  },
  address: "2, Hwangmul-ro 15da-gil, Dongdaemun-gu, Seoul, Republic of Korea",
  addressNote: {
    en: "Dongdaemun-gu Automotive Parts District, Seoul",
    ru: "Район автозапчастей Тондэмун-гу (Janghanpyeong), Сеул",
    ar: "حي قطع غيار السيارات دونغ ديمون-غو، سيول",
  },
  businessHours: {
    en: "Mon – Fri, 09:00 – 18:00 KST",
    ru: "Пн – Пт, 09:00 – 18:00 (KST)",
    ar: "الإثنين – الجمعة، 09:00 – 18:00 بتوقيت كوريا",
  },
  consultationNote: {
    en: "Sample checks & meetings by prior appointment",
    ru: "Осмотр образцов и встречи по предварительной записи",
    ar: "فحص العينات والاجتماعات بموعد مسبق",
  },
  tel: "+82-2-2214-9398",
  telHref: "tel:+82222149398",
  fax: "+82-2-2215-9398",
  email: "trade@k-max.kr",
  emailHref: "mailto:trade@k-max.kr",
  whatsappNumber: "+82222149398",
  whatsappHref:
    "https://wa.me/82222149398?text=Hello%20K-MAX%2C%20I%20would%20like%20to%20inquire%20about%20APC%20Pistons%20and%20KPR%20Piston%20Rings%20(size%20%2F%20OEM%20check).",
  googleMapsHref:
    "https://www.google.com/maps/search/?api=1&query=2+Hwangmul-ro+15da-gil+Dongdaemun-gu+Seoul+South+Korea",
  naverMapHref:
    "https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EB%8F%99%EB%8C%80%EB%AC%B8%EA%B5%AC%20%ED%99%A9%EB%AC%BC%EB%A1%9C15%EB%8B%A4%EA%B8%B8%202",
  kakaoMapHref:
    "https://map.kakao.com/?q=%EC%84%9C%EC%9A%B8%20%EB%8F%99%EB%8C%80%EB%AC%B8%EA%B5%AC%20%ED%99%A9%EB%AC%BC%EB%A1%9C15%EB%8B%A4%EA%B8%B8%202",
  copyright: "© 2026 K-MAX Co., Ltd. All Rights Reserved.",
  responseSla: {
    en: "24 business hours",
    ru: "24 рабочих часа",
    ar: "24 ساعة عمل",
  },
} as const;

export const SHOWROOM_CHECKLIST: LocalizedText[] = [
  {
    en: "OEM part numbers or existing piston/ring box labels",
    ru: "Номера OEM или этикетки коробок от текущих поршней/колец",
    ar: "أرقام OEM أو ملصقات علب المكابس/الحلقات الحالية",
  },
  {
    en: "Engine code, vehicle model, year & fuel type (Gasoline / Diesel / LPI)",
    ru: "Код двигателя, модель авто, год и тип топлива (бензин/дизель/LPI)",
    ar: "رمز المحرك وطراز السيارة والسنة ونوع الوقود (بنزين/ديزل/LPI)",
  },
  {
    en: "Target sizes (STD, +0.25 mm, +0.50 mm) and rough order quantities",
    ru: "Нужные размеры (STD, +0.25 мм, +0.50 мм) и примерное количество",
    ar: "المقاسات المطلوبة (STD، +0.25، +0.50 مم) والكميات التقريبية",
  },
  {
    en: "Clear photo of piston crown engraving or cylinder spec if unsure",
    ru: "Четкое фото маркировки на днище поршня, если номер неизвестен",
    ar: "صورة واضحة لنقش رأس المكبس إذا لم يكن الرقم مؤكداً",
  },
];

export const EXPORT_REGIONS = [
  {
    id: "middle-east",
    name: { en: "Middle East", ru: "Ближний Восток", ar: "الشرق الأوسط" },
    markets: {
      en: "UAE, Saudi Arabia, Iraq, Jordan, Kuwait, Egypt",
      ru: "ОАЭ, Саудовская Аравия, Ирак, Иордания, Кувейт, Египет",
      ar: "الإمارات، السعودية، العراق، الأردن، الكويت، مصر",
    },
    focus: {
      en: "High-ambient diesel SUVs, commercial vans, and fleet sedans",
      ru: "Дизельные внедорожники, коммерческие фургоны и седаны для жаркого климата",
      ar: "سيارات الدفع الرباعي الديزل، الشاحنات الخفيفة وسيارات الأساطيل",
    },
    engineCodes: ["D4CB", "D4HA", "G4KD", "L4KA"],
  },
  {
    id: "central-asia",
    name: { en: "Central Asia", ru: "Центральная Азия", ar: "آسيا الوسطى" },
    markets: {
      en: "Kazakhstan, Uzbekistan, Kyrgyzstan, Azerbaijan",
      ru: "Казахстан, Узбекистан, Кыргызстан, Азербайджан",
      ar: "كازاخستان، أوزبكستان، قيرغيزستان، أذربيجان",
    },
    focus: {
      en: "Passenger gasoline, LPI sedans, and cold-climate CRDi engines",
      ru: "Бензиновые и LPI седаны, а также дизельные двигатели CRDi",
      ar: "سيارات البنزين وLPI ومحركات الديزل CRDi للمناخ البارد",
    },
    engineCodes: ["G4FC", "F16D3", "L4KA", "D4CB"],
  },
  {
    id: "africa",
    name: { en: "Africa", ru: "Африка", ar: "أفريقيا" },
    markets: {
      en: "Nigeria, Ghana, Kenya, Algeria, South Africa, Morocco",
      ru: "Нигерия, Гана, Кения, Алжир, ЮАР, Марокко",
      ar: "نيجيريا، غانا، كينيا، الجزائر، جنوب أفريقيا، المغرب",
    },
    focus: {
      en: "Durable commercial diesel light trucks and compact sedans",
      ru: "Коммерческие дизельные грузовики и компактные седаны",
      ar: "شاحنات الديزل الخفيفة المتينة والسيارات السيدان المدمجة",
    },
    engineCodes: ["D4CB", "D4EA", "D4FA", "F16D3"],
  },
  {
    id: "southeast-asia",
    name: { en: "Southeast Asia", ru: "Юго-Восточная Азия", ar: "جنوب شرق آسيا" },
    markets: {
      en: "Vietnam, Philippines, Thailand, Indonesia, Malaysia",
      ru: "Вьетнам, Филиппины, Таиланд, Индонезия, Малайзия",
      ar: "فيتنام، الفلبين، تايلاند، إندونيسيا، ماليزيا",
    },
    focus: {
      en: "Compact passenger cars, MPVs, and urban commercial vehicles",
      ru: "Компактные легковые авто, минивэны и городской коммерческий транспорт",
      ar: "السيارات الصغيرة والمركبات العائلية والتجارية داخل المدن",
    },
    engineCodes: ["D4FA", "Z20S1", "G4NA", "A18XER"],
  },
] as const;

export const TRUST_PILLARS = [
  {
    title: {
      en: "APC, KPR & HDR Lineup",
      ru: "Бренды APC, KPR и HDR",
      ar: "تشكيلة APC و KPR و HDR",
    },
    description: {
      en: "K-MAX operates APC Pistons (Made in Korea), supplies KPR piston rings (Korea), and backs its own HDR ring brand covering models & sizes unavailable in KPR.",
      ru: "K-MAX развивает бренд поршней APC (Корея), поставляет кольца KPR (Корея) и собственный бренд колец HDR с гарантией качества K-MAX для дополнительных моделей и размеров.",
      ar: "تدير K-MAX علامة مكابس APC (كوريا)، وتورّد حلقات KPR (كوريا)، وتضمن علامتها الخاصة HDR لتغطية الموديلات والمقاسات غير المتوفرة في KPR.",
    },
  },
  {
    title: {
      en: "Wide Oversize Coverage",
      ru: "Широкий выбор ремонтных размеров",
      ar: "توفّر واسع للمقاسات الزائدة (Oversize)",
    },
    description: {
      en: "STD plus +0.25 mm and +0.50 mm repair sizes across high-demand models — verify exact stock per engine code.",
      ru: "STD, а также +0.25 мм и +0.50 мм для популярных двигателей. Наличие подтверждаем по коду двигателя.",
      ar: "مقاسات STD و+0.25 مم و+0.50 مم للموديلات المطلوبة. يتم تأكيد التوفر حسب كل رمز محرك.",
    },
  },
  {
    title: {
      en: "Dimensional QC & Part Verification",
      ru: "Контроль размеров и проверка OEM",
      ar: "فحص الأبعاد والتحقق من أرقام OEM",
    },
    description: {
      en: "OEM cross-reference checks, ring-groove inspection, and crown laser marking (APC / Size / MADE IN KOREA) before dispatch.",
      ru: "Сверка кросс-номеров OEM, проверка канавок и лазерная маркировка APC / Размер / MADE IN KOREA перед отгрузкой.",
      ar: "مطابقة أرقام OEM وفحص مجاري الحلقات والنقش بالليزر (APC / المقاس / MADE IN KOREA) قبل الشحن.",
    },
  },
  {
    title: {
      en: "Export Packing & PB / OEM Ready",
      ru: "Экспортная упаковка и Private Brand (PB)",
      ar: "تغليف للتصدير وخدمة العلامة الخاصة (PB)",
    },
    description: {
      en: "Organized carton labeling, multi-SKU wholesale assortments, and neutral or Private Brand (PB) packaging consultation.",
      ru: "Четкая маркировка по размерам, сборные оптовые заказы и консультация по нейтральной или PB-упаковке.",
      ar: "تغليف وملصقات منظمة حسب المقاس، طلبيات جملة متعددة الأصناف وإمكانية التغليف المحايد أو PB.",
    },
  },
] as const;

export const ORDERING_FAQ = [
  {
    question: {
      en: "What is your Minimum Order Quantity (MOQ)?",
      ru: "Какой минимальный объем заказа (MOQ)?",
      ar: "ما هو الحد الأدنى للطلب (MOQ)؟",
    },
    answer: {
      en: "MOQ depends on the engine model and whether items are stocked or scheduled for production. Mixed multi-SKU trial orders are reviewed case by case for stocked references. Share your OEM list and target sizes so we can confirm exact quantities per SKU.",
      ru: "MOQ зависит от модели двигателя и наличия товара на складе. Для складских позиций возможен пробный заказ с разными SKU. Отправьте список OEM и нужные размеры — мы уточним точное количество.",
      ar: "يعتمد الحد الأدنى للطلب على طراز المحرك وما إذا كان الصنف متوفراً بالمخزون أو تحت الإنتاج. نراجع طلبات التجربة متعددة الأصناف للحالات المتوفرة.",
    },
  },
  {
    question: {
      en: "What is the standard lead time for stocked vs. made-to-order items?",
      ru: "Каковы сроки поставки со склада и под заказ?",
      ar: "ما هي مدة التجهيز للأصناف المتوفرة مقارنة بالتصنيع؟",
    },
    answer: {
      en: "In-stock APC pistons and KPR ring sets are prepared promptly after order confirmation and packing check. Made-to-order runs, less common oversize specs, or custom PB packaging orders depend on production scheduling and peak season; confirmed lead times are stated in every formal quotation.",
      ru: "Складские поршни APC и кольца KPR готовятся оперативно после подтверждения заказа. Изготовление под заказ, редкие ремонтные размеры и упаковка PB зависят от графика производства и указываются в коммерческом предложении.",
      ar: "يتم تجهيز الأصناف المتوفرة بالمخزون سريعاً بعد تأكيد الطلب. أما التصنيع الخاص أو المقاسات النادرة أو تغليف PB فتُحدد مدتها رسمياً في عرض السعر.",
    },
  },
  {
    question: {
      en: "What payment terms do you accept?",
      ru: "Какие условия оплаты вы принимаете?",
      ar: "ما هي شروط وطرق الدفع المقبولة؟",
    },
    answer: {
      en: "For international B2B trade accounts, we commonly work with Telegraphic Transfer (T/T) and Irrevocable Letter of Credit (L/C) at sight depending on order value and account history. Accepted currencies and deposit/balance schedules for new versus repeat buyers are specified in each quotation.",
      ru: "Для международных B2B-клиентов обычно используются банковский перевод (T/T) и безотзывный аккредитив (L/C at sight) в зависимости от суммы заказа. Валюта и график оплаты указываются в счете.",
      ar: "نعمل عادةً بالتحويل البنكي (T/T) أو الاعتماد المستندي (L/C) حسب قيمة الطلب وسجل التعامل. وتُذكر العملات وشروط الدفعة المقدمة داخل كل عرض سعر.",
    },
  },
  {
    question: {
      en: "What is the difference between KPR and HDR piston ring sets?",
      ru: "В чем разница между кольцами KPR и HDR?",
      ar: "ما الفرق بين حلقات المكبس KPR و HDR؟",
    },
    answer: {
      en: "KPR (Korea Piston Ring, Made in Korea) is our primary, widely recognized ring line for mainstream Korean engines. HDR is K-MAX’s own quality-backed piston ring brand, curated specifically to supply models and oversize specifications that KPR does not cover (Origin: Taiwan).",
      ru: "KPR (Korea Piston Ring, Корея) — основная линейка поршневых колец для популярных корейских двигателей. HDR — собственный бренд колец с гарантией качества K-MAX, созданный для моделей и ремонтных размеров, которых нет в каталоге KPR (производство: Тайвань).",
      ar: "تُعد KPR (كوريا) خط الحلقات الأساسي والأكثر شهرة، بينما HDR هي علامة K-MAX الخاصة والمضمونة لتغطية الموديلات والمقاسات الزائدة غير المتوفرة لدى KPR (بلد المنشأ: تايوان).",
    },
  },
  {
    question: {
      en: "How are APC pistons and KPR / HDR ring sets packaged?",
      ru: "Как упаковываются поршни APC и кольца KPR / HDR?",
      ar: "كيف يتم تغليف مكابس APC وحلقات KPR / HDR؟",
    },
    answer: {
      en: "Components receive anti-corrosion protection and are boxed inside branded cartons (APC / KPR / HDR) or neutral export-grade boxes with clear part/size labeling. APC pistons are supplied with matched wrist pins (and snap rings where applicable); ring sets are organized by Top, 2nd, and Oil rings. Pistons and rings are invoiced separately.",
      ru: "Детали защищаются антикоррозийным покрытием и упаковываются в фирменные (APC / KPR / HDR) или нейтральные коробки. Поршни APC идут с пальцами (и стопорными кольцами, где предусмотрено), кольца — в порядке Top / 2nd / Oil. Поршни и кольца выставляются отдельными позициями.",
      ar: "تُحفظ القطع بمعالجة مضادة للصدأ في علب APC / KPR / HDR أو علب محايدة مع ملصقات واضحة. تشمل مكابس APC المسامير (وحلقات التثبيت حسب المحرك)، وتُفوتر المكابس والحلقات بشكل منفصل.",
    },
  },
  {
    question: {
      en: "Can we request evaluation samples or compare multiple oversizes?",
      ru: "Можно ли запросить образцы или сравнить несколько размеров?",
      ar: "هل يمكن طلب عينات للتقييم أو مقارنة أكثر من مقاس؟",
    },
    answer: {
      en: "Yes. Qualified distributors, engine rebuilders, and Korean exporters may request evaluation samples to inspect tolerances, laser marking, and fitment across STD or oversize variants. Sample availability, fees, and courier charges are confirmed based on item and destination.",
      ru: "Да. Дистрибьюторы и ремонтные цеха могут запросить образцы для проверки допусков, маркировки и размеров (STD / ремонтные). Наличие, стоимость образца и доставки подтверждаются отдельно.",
      ar: "نعم، يمكن للموزعين وورش تجديد المحركات طلب عينات فحص للتحقق من المقاسات والنقش والمطابقة (STD أو Oversize). يتم تأكيد التكلفة والشحن حسب الصنف والوجهة.",
    },
  },
  {
    question: {
      en: "What shipping methods and export documents are supported?",
      ru: "Какие способы доставки и экспортные документы доступны?",
      ar: "ما هي طرق الشحن ومستندات التصدير المدعومة؟",
    },
    answer: {
      en: "Shipping arrangements (courier, air freight, LCL/FCL sea freight, or handover to your designated forwarder/warehouse in Korea) are agreed per order under the selected Incoterms. Standard export documentation such as Commercial Invoice, Packing List, and Certificate of Origin (where applicable) can be prepared upon request.",
      ru: "Доставка (курьер, авиа, море LCL/FCL или передача вашему экспедитору в Корее) согласуется по условиям Incoterms. Готовим Commercial Invoice, Packing List и сертификат происхождения (при необходимости).",
      ar: "يتم الاتفاق على الشحن (سريع، جوي، بحري LCL/FCL أو التسليم لوكيل الشحن داخل كوريا) وفق شروط Incoterms، مع تجهيز الفاتورة التجارية وقائمة التعبئة وشهادة المنشأ عند الطلب.",
    },
  },
  {
    question: {
      en: "How do warranty and quality claims work?",
      ru: "Как обрабатываются гарантийные обращения и рекламации?",
      ar: "كيف يتم التعامل مع الضمان ومطالبات الجودة؟",
    },
    answer: {
      en: "If you discover a specification mismatch or visible defect upon receipt, contact trade@k-max.kr promptly with your invoice/lot reference, OEM part number, engine code, and clear photos or measurement readings. Claims are reviewed based on agreed trade terms and inspection evidence.",
      ru: "При обнаружении несоответствия размера или дефекта отправьте на trade@k-max.kr номер инвойса, OEM, код двигателя и фото/замеры. Заявка рассматривается по согласованным условиям сделки.",
      ar: "عند اكتشاف أي اختلاف في المقاسات أو عيب ظاهر، يرجى مراسلتنا عبر trade@k-max.kr مع رقم الفاتورة ورقم OEM ورمز المحرك وصور واضحة أو قراءات القياس للمراجعة وفق شروط التعاقد.",
    },
  },
  {
    question: {
      en: "What information is needed if I am unsure about fitment or oversize?",
      ru: "Что отправить, если я не уверен в номере детали или размере?",
      ar: "ما المعلومات المطلوبة إذا لم أكن متأكداً من رقم القطعة أو المقاس؟",
    },
    answer: {
      en: "Even if you do not know the OEM number, send your vehicle model, year, fuel type, engine code (if known), cylinder bore measurement, or clear photos of the existing piston crown/box label. Our team will help narrow down matching references before quoting.",
      ru: "Даже без номера OEM отправьте модель авто, год, тип топлива, код двигателя, замер цилиндра или фото днища поршня/коробки. Мы поможем подобрать подходящую позицию перед расчетом.",
      ar: "حتى بدون رقم OEM، أرسل طراز السيارة والسنة ونوع الوقود ورمز المحرك أو قياس الأسطوانة أو صورة رأس المكبس/العلبة لنساعدك في تحديد المطابقة الدقيقة قبل التسعير.",
    },
  },
  {
    question: {
      en: "Do you support Private Brand (PB) or neutral packaging?",
      ru: "Возможна ли поставка под частным брендом (PB) или в нейтральной упаковке?",
      ar: "هل تدعمون التغليف بعلامة تجارية خاصة (PB) أو محايدة؟",
    },
    answer: {
      en: "Yes. Beyond APC branded cartons and KPR ring boxes, we can discuss neutral export packaging or custom Private Brand (PB) box printing and barcode labels depending on order volume and SKU mix.",
      ru: "Да. Помимо фирменных коробок APC и KPR возможна нейтральная упаковка или печать коробок и штрих-кодов под ваш бренд (PB) в зависимости от объема заказа.",
      ar: "نعم، بالإضافة إلى علب APC وKPR يمكن مناقشة التغليف المحايد أو تصميم علب وملصقات باركود خاصة بعلامتك التجارية (PB) حسب كمية الطلب.",
    },
  },
] as const;
