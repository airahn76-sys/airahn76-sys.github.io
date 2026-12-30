export const COMPANY_INFO = {
  name: "K-MAX Co., Ltd.",
  tagline: "Korean Engine Piston & Ring Specialist",
  address: "2, Hwangmul-ro 15da-gil, Dongdaemun-gu, Seoul, Republic of Korea",
  tel: "+82-2-2214-9398",
  telHref: "tel:+82222149398",
  fax: "+82-2-2215-9398",
  email: "trade@k-max.kr",
  emailHref: "mailto:trade@k-max.kr",
  whatsappNumber: "+82222149398",
  whatsappHref: "https://wa.me/82222149398?text=Hello%20K-MAX%20Export%20Sales%20Team%2C%20I%20would%20like%20to%20inquire%20about%20APC%20Pistons%20and%20KPR%20Piston%20Rings.",
  copyright: "© 2026 K-MAX Co., Ltd. All Rights Reserved.",
  responseSla: "24 business hours",
} as const;

export const EXPORT_REGIONS = [
  {
    id: "middle-east",
    name: "Middle East",
    markets: "UAE, Saudi Arabia, Iraq, Jordan, Kuwait, Egypt",
    focus: "High-ambient diesel SUVs, commercial vans, and fleet sedans",
  },
  {
    id: "central-asia",
    name: "Central Asia",
    markets: "Kazakhstan, Uzbekistan, Kyrgyzstan, Azerbaijan",
    focus: "Passenger gasoline, LPI sedans, and cold-climate CRDi engines",
  },
  {
    id: "africa",
    name: "Africa",
    markets: "Nigeria, Ghana, Kenya, Algeria, South Africa, Morocco",
    focus: "Durable commercial diesel light trucks and compact sedans",
  },
  {
    id: "southeast-asia",
    name: "Southeast Asia",
    markets: "Vietnam, Philippines, Thailand, Indonesia, Malaysia",
    focus: "Compact passenger cars, MPVs, and urban commercial vehicles",
  },
] as const;

export const TRUST_PILLARS = [
  {
    title: "Direct Factory Supply",
    description:
      "Made in K-MAX’s own Korean plant with reliable stock and factory-direct pricing.",
  },
  {
    title: "Strict Quality Control",
    description:
      "Multi-stage dimensional, alloy, and surface checks before every production lot.",
  },
  {
    title: "Broad Model Coverage",
    description:
      "Old and new Hyundai, Kia, and GM Daewoo Gasoline, Diesel, and LPI engines.",
  },
  {
    title: "OEM & Private Brand Ready",
    description:
      "Custom Private Brand (PB) packaging and APC/KPR wholesale carton supply.",
  },
] as const;

export const ORDERING_FAQ = [
  {
    question: "What is your Minimum Order Quantity (MOQ)?",
    answer:
      "MOQ depends on the engine model and whether items are stocked or scheduled for production. Standard distributor orders typically start from small multi-SKU trial assortments up to bulk wholesale lots per part number. Send us your target OEM list and we will confirm exact quantities per SKU.",
  },
  {
    question: "What is the standard production lead time?",
    answer:
      "Stocked APC piston and KPR ring items can generally be prepared promptly after order confirmation. Made-to-order runs, oversize specifications, and private brand packaging orders are scheduled directly on our Korean production line with confirmed lead times stated in our formal quotation.",
  },
  {
    question: "What payment terms do you accept?",
    answer:
      "For international B2B trade accounts, we commonly work with Telegraphic Transfer (T/T) and Irrevocable Letter of Credit (L/C) at sight, depending on order value and ongoing account agreement. Specific payment terms are detailed inside every quotation.",
  },
  {
    question: "How are APC pistons and KPR ring sets packaged?",
    answer:
      "Each component is protected with anti-corrosion treatment and packed individually inside durable branded cartons or neutral export-grade boxes. Pistons include matched wrist pins (and snap rings where applicable), while KPR sets are organized cleanly by cylinder ring order (Top, 2nd, and Oil).",
  },
  {
    question: "Can we request evaluation samples before placing a bulk order?",
    answer:
      "Yes. Qualified distributors, engine rebuilders, and aftermarket importers may request technical evaluation samples to verify dimensional tolerances, ring coating quality, and fitment. Contact our export sales team via the RFQ form with the OEM part numbers you wish to inspect.",
  },
  {
    question: "Do you offer Private Brand (PB) or neutral packaging?",
    answer:
      "Yes. Alongside our flagship APC and KPR branded lines, we support OEM-equivalent neutral packaging and customized Private Brand (PB) box design for regional distribution partners.",
  },
] as const;
