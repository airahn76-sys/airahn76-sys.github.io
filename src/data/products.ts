export type ProductBrand = "APC" | "KPR" | "HDR";
export type CarMaker = "Hyundai" | "Kia" | "GM Daewoo";
export type FuelType = "Diesel" | "Gasoline" | "LPI";

export const SIZE_FILTER_OPTIONS = [
  { value: "all", label: "All Sizes" },
  { value: "STD", label: "STD" },
  { value: "+0.25", label: "+0.25 mm" },
  { value: "+0.50", label: "+0.50 mm" },
] as const;

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  brand: ProductBrand;
  maker: CarMaker;
  makerSlug: "hyundai" | "kia" | "gm-daewoo";
  engineCode: string;
  fuelType: FuelType;
  displacement: string;
  cylinders: string;
  boreSizeMm: string;
  ringSpec: string;
  pinDiameterMm?: string;
  oemNumber: string;
  altOemNumbers: string[];
  applications: string[];
  oversizeOptions: string[];
  slotLabel: string;
  image: string;
  imageFit?: "cover" | "contain";
  imageBg?: "dark" | "light";
  summary: string;
  highlights: string[];
  setContents?: string;
  coatingNote?: string;
  availabilityNote?: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "d4cb-apc-hyundai",
    sku: "APC-P-D4CB",
    name: "D4CB 2.5 CRDi APC Engine Piston & Pin",
    brand: "APC",
    maker: "Hyundai",
    makerSlug: "hyundai",
    engineCode: "D4CB",
    fuelType: "Diesel",
    displacement: "2.5L",
    cylinders: "Inline-4",
    boreSizeMm: "91.00 mm",
    ringSpec: "2.50 × 2.00 × 3.00 mm",
    pinDiameterMm: "30.00 mm",
    oemNumber: "23410-4A900",
    altOemNumbers: ["23410-4A910"],
    applications: ["Hyundai Porter II", "Hyundai Starex", "Hyundai H-1 / i800"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "APC Engine Piston Photo Slot",
    image: "/images/apc-piston-hero.png",
    imageFit: "cover",
    imageBg: "dark",
    summary:
      "Heavy-duty APC engine piston assembly with wrist pin engineered in South Korea for Hyundai D4CB 2.5 CRDi commercial diesel engines. KPR piston ring sets are ordered separately.",
    highlights: [
      "Alfin ring carrier groove for diesel durability",
      "Precision CNC crown bowl for CRDi combustion",
      "Supplied with precision-ground wrist pins",
    ],
    setContents: "Piston + matched wrist pin (snap rings per OEM spec); KPR ring set sold separately",
    coatingNote: "Skirt finish & crown laser mark (APC / Size / MADE IN KOREA)",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "d4ha-apc-hyundai",
    sku: "APC-P-D4HA",
    name: "D4HA 2.0 CRDi APC Engine Piston & Pin",
    brand: "APC",
    maker: "Hyundai",
    makerSlug: "hyundai",
    engineCode: "D4HA",
    fuelType: "Diesel",
    displacement: "2.0L",
    cylinders: "Inline-4",
    boreSizeMm: "84.00 mm",
    ringSpec: "2.00 × 1.75 × 2.00 mm",
    pinDiameterMm: "28.00 mm",
    oemNumber: "23410-2F000",
    altOemNumbers: ["23410-2F010", "23410-2F050"],
    applications: ["Hyundai Tucson ix", "Hyundai Santa Fe CM / DM", "Hyundai ix35"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "APC Engine Piston Photo Slot",
    image: "/images/piston-dark-hyundai-d4.jpg",
    imageFit: "cover",
    imageBg: "dark",
    summary:
      "High-silicon aluminum alloy diesel piston machined in South Korea for Hyundai R-Engine D4HA SUVs requiring consistent thermal stability.",
    highlights: [
      "High-grade eutectic aluminum alloy casting",
      "Internal cooling gallery architecture",
      "Tight weight-matched tolerances per cylinder set",
    ],
    setContents: "Piston + matched wrist pin (snap rings per OEM spec); ring set separate",
    coatingNote: "Laser-etched crown identification (APC / Size / MADE IN KOREA)",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "d4hb-kpr-hyundai",
    sku: "KPR-R-D4HB",
    name: "D4HB 2.2 CRDi KPR Piston Ring Set",
    brand: "KPR",
    maker: "Hyundai",
    makerSlug: "hyundai",
    engineCode: "D4HB",
    fuelType: "Diesel",
    displacement: "2.2L",
    cylinders: "Inline-4",
    boreSizeMm: "85.40 mm",
    ringSpec: "2.00 × 1.75 × 2.00 mm",
    oemNumber: "23040-2F900",
    altOemNumbers: ["23040-2F000", "23040-2F920"],
    applications: ["Hyundai Santa Fe DM / TM", "Hyundai Palisade", "Hyundai Grandeur CRDi"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "KPR Piston Ring Set Photo Slot",
    image: "/images/kpr-ring-set-cutout.png",
    imageFit: "contain",
    imageBg: "light",
    summary:
      "Wear-resistant KPR piston ring set engineered for high-pressure Hyundai 2.2 CRDi turbo-diesel applications with balanced oil control.",
    highlights: [
      "Nitrided steel top compression ring",
      "Stable tension retention under thermal load",
      "Reduced friction profile for clean cylinder sealing",
    ],
    setContents: "Full ring set ordered by Top / 2nd / Oil ring dimensions",
    coatingNote: "Nitrided top compression ring surface treatment",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "g4kd-apc-hyundai",
    sku: "APC-P-G4KD",
    name: "G4KD 2.0 Theta II APC Engine Piston & Pin",
    brand: "APC",
    maker: "Hyundai",
    makerSlug: "hyundai",
    engineCode: "G4KD",
    fuelType: "Gasoline",
    displacement: "2.0L",
    cylinders: "Inline-4",
    boreSizeMm: "86.00 mm",
    ringSpec: "1.20 × 1.20 × 2.00 mm",
    pinDiameterMm: "21.00 mm",
    oemNumber: "23410-2G000",
    altOemNumbers: ["23410-2G010", "23410-25201"],
    applications: ["Hyundai Sonata NF / YF", "Hyundai Tucson ix", "Hyundai ix35"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "APC Engine Piston Photo Slot",
    image: "/images/piston-dark-hyundai-g4.jpg",
    imageFit: "cover",
    imageBg: "dark",
    summary:
      "Precision CNC-machined gasoline piston for Hyundai Theta II G4KD passenger engines, featuring skirt coating for quiet cold starts.",
    highlights: [
      "Graphite-coated skirt reduces break-in wear",
      "CNC-profiled ovality for thermal expansion",
      "Supplied with precision-ground wrist pins",
    ],
    setContents: "Piston + matched wrist pin (ring set ordered separately)",
    coatingNote: "Graphite skirt coating; laser-etched APC origin mark",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "g4na-kpr-hyundai",
    sku: "KPR-R-G4NA",
    name: "G4NA 2.0 Nu KPR Piston Ring Set",
    brand: "KPR",
    maker: "Hyundai",
    makerSlug: "hyundai",
    engineCode: "G4NA",
    fuelType: "Gasoline",
    displacement: "2.0L",
    cylinders: "Inline-4",
    boreSizeMm: "81.00 mm",
    ringSpec: "1.20 × 1.20 × 2.00 mm",
    oemNumber: "23040-2E001",
    altOemNumbers: ["23040-2E200", "23040-2E000"],
    applications: ["Hyundai Elantra / Avante AD", "Hyundai Sonata LF", "Hyundai Tucson TL"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "KPR Piston Ring Set Photo Slot",
    image: "/images/kpr-ring-set-cutout.png",
    imageFit: "contain",
    imageBg: "light",
    summary:
      "Low-tension gasoline ring set built to OEM-spec clearances for modern Hyundai 2.0 Nu engines, minimizing blow-by and oil consumption.",
    highlights: [
      "PVD-treated top ring surface durability",
      "Three-piece oil control ring assembly",
      "Full OEM groove dimensional compatibility",
    ],
    setContents: "Top / 2nd / 3-piece oil control ring set",
    coatingNote: "PVD-treated top compression ring",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "l4ka-apc-hyundai",
    sku: "APC-P-L4KA",
    name: "L4KA 2.0 LPi APC Engine Piston & Pin",
    brand: "APC",
    maker: "Hyundai",
    makerSlug: "hyundai",
    engineCode: "L4KA",
    fuelType: "LPI",
    displacement: "2.0L",
    cylinders: "Inline-4",
    boreSizeMm: "86.00 mm",
    ringSpec: "1.20 × 1.20 × 2.00 mm",
    pinDiameterMm: "21.00 mm",
    oemNumber: "23410-2G800",
    altOemNumbers: ["23410-2G810"],
    applications: ["Hyundai Sonata LPi Taxi / Fleet", "Hyundai Grandeur HG LPi"],
    oversizeOptions: ["STD", "+0.50 mm"],
    slotLabel: "APC Engine Piston Photo Slot",
    image: "/images/piston-dark-hyundai-l4.jpg",
    imageFit: "cover",
    imageBg: "dark",
    summary:
      "Heat-resistant APC engine piston assembly tailored for elevated dry-combustion temperatures in Hyundai 2.0 LPi liquid-phase injection fleet vehicles. Piston ring sets are sold separately.",
    highlights: [
      "Heat-resistant alloy formula for LPI combustion",
      "Precision CNC skirt profile and pin bore alignment",
      "Engineered for high-mileage fleet reliability",
    ],
    setContents: "Piston + matched wrist pin (ring set ordered separately)",
    coatingNote: "Laser-etched APC mark & size grade",
    availabilityNote: "STD & +0.50 mm featured; inquire for other oversize requests",
  },
  {
    id: "d4fa-apc-kia",
    sku: "APC-P-D4FA",
    name: "D4FA 1.5 / 1.6 CRDi APC Engine Piston & Pin",
    brand: "APC",
    maker: "Kia",
    makerSlug: "kia",
    engineCode: "D4FA",
    fuelType: "Diesel",
    displacement: "1.5L",
    cylinders: "Inline-4",
    boreSizeMm: "75.00 mm",
    ringSpec: "1.75 × 1.50 × 2.00 mm",
    pinDiameterMm: "24.00 mm",
    oemNumber: "23410-2A100",
    altOemNumbers: ["23410-2A110", "23410-2A000"],
    applications: ["Kia Rio / Pride JB", "Kia Cerato Diesel", "Kia Soul CRDi"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "APC Engine Piston Photo Slot",
    image: "/images/piston-dark-kia-2.png",
    imageFit: "cover",
    imageBg: "dark",
    summary:
      "Compact CRDi diesel piston crafted for Kia U-Series D4FA engines with precision ring land geometry and consistent dimensional accuracy.",
    highlights: [
      "Hard-anodized combustion edge tolerance",
      "Precision pin bore alignment",
      "Direct dimensional inspection on every batch",
    ],
    setContents: "Piston + matched wrist pin (ring set ordered separately)",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "d4ea-kpr-kia",
    sku: "KPR-R-D4EA",
    name: "D4EA 2.0 CRDi KPR Piston Ring Set",
    brand: "KPR",
    maker: "Kia",
    makerSlug: "kia",
    engineCode: "D4EA",
    fuelType: "Diesel",
    displacement: "2.0L",
    cylinders: "Inline-4",
    boreSizeMm: "83.00 mm",
    ringSpec: "2.00 × 1.75 × 2.50 mm",
    oemNumber: "23040-27910",
    altOemNumbers: ["23040-27900", "23040-27400"],
    applications: ["Kia Sportage KM", "Kia Sorento BL", "Kia Carens UN"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "KPR Piston Ring Set Photo Slot",
    image: "/images/kpr-ring-set-cutout.png",
    imageFit: "contain",
    imageBg: "light",
    summary:
      "Durable diesel sealing ring set engineered for legacy Kia D-Engine D4EA SUVs and MPVs operating across harsh global climates.",
    highlights: [
      "Consistent radial tension for high compression",
      "Scraper second ring reduces oil carryover",
      "Chrome-moly wear coating on top ring",
    ],
    setContents: "Top / 2nd scraper / Oil control ring set",
    coatingNote: "Chrome-moly wear coating on top ring",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "g4fc-apc-kia",
    sku: "APC-P-G4FC",
    name: "G4FC 1.6 Gamma APC Engine Piston & Pin",
    brand: "APC",
    maker: "Kia",
    makerSlug: "kia",
    engineCode: "G4FC",
    fuelType: "Gasoline",
    displacement: "1.6L",
    cylinders: "Inline-4",
    boreSizeMm: "77.00 mm",
    ringSpec: "1.20 × 1.20 × 2.00 mm",
    pinDiameterMm: "18.00 mm",
    oemNumber: "23410-2B000",
    altOemNumbers: ["23410-2B001"],
    applications: ["Kia Forte / Cerato TD", "Kia Rio UB", "Kia Soul AM"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "APC Engine Piston Photo Slot",
    image: "/images/piston-dark-kia-2.png",
    imageFit: "cover",
    imageBg: "dark",
    summary:
      "Precision CNC-machined APC engine piston and pin assembly for Kia Gamma 1.6 gasoline engines built to OEM dimensional specifications. Ring sets are ordered separately.",
    highlights: [
      "Lightweight skirt design lowers reciprocating mass",
      "Strict dimensional tolerance across ring grooves",
      "Supplied with precision-ground wrist pins",
    ],
    setContents: "Piston + matched wrist pin (ring set ordered separately)",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "g4kj-apc-kia",
    sku: "APC-P-G4KJ",
    name: "G4KJ 2.4 GDi APC Engine Piston & Pin",
    brand: "APC",
    maker: "Kia",
    makerSlug: "kia",
    engineCode: "G4KJ",
    fuelType: "Gasoline",
    displacement: "2.4L",
    cylinders: "Inline-4",
    boreSizeMm: "88.00 mm",
    ringSpec: "1.20 × 1.20 × 2.00 mm",
    pinDiameterMm: "22.00 mm",
    oemNumber: "23410-2G500",
    altOemNumbers: ["23410-2G510", "23410-2G511"],
    applications: ["Kia Optima / K5 TF / JF", "Kia Sorento UM", "Kia Sportage QL"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "APC Engine Piston Photo Slot",
    image: "/images/piston-dark-kia-1.jpg",
    imageFit: "cover",
    imageBg: "dark",
    summary:
      "Direct-injection GDi piston engineered for Kia 2.4 Theta II powerplants, machined with exact valve relief and crown geometry.",
    highlights: [
      "Precision GDi bowl contour and valve pockets",
      "Anti-scuff coating on skirt thrust faces",
      "Strict roundness and ring-groove flatness checks",
    ],
    setContents: "Piston + matched wrist pin (ring set ordered separately)",
    coatingNote: "Anti-scuff skirt coating",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "l6db-apc-kia",
    sku: "APC-P-L6DB",
    name: "L6DB 2.7 V6 LPi APC Engine Piston & Pin",
    brand: "APC",
    maker: "Kia",
    makerSlug: "kia",
    engineCode: "L6DB",
    fuelType: "LPI",
    displacement: "2.7L",
    cylinders: "V6",
    boreSizeMm: "86.70 mm",
    ringSpec: "1.20 × 1.20 × 2.50 mm",
    pinDiameterMm: "21.00 mm",
    oemNumber: "23410-3E000",
    altOemNumbers: ["23410-3E010", "23410-3E050"],
    applications: ["Kia Opirus LPi", "Kia Carnival VQ LPi", "Kia Lotze V6 LPi"],
    oversizeOptions: ["STD", "+0.50 mm"],
    slotLabel: "APC Engine Piston Photo Slot",
    image: "/images/piston-dark-kia-3.png",
    imageFit: "cover",
    imageBg: "dark",
    summary:
      "Thermal-stabilized V6 LPi piston manufactured specifically for Kia Mu-Series liquid-propane passenger and commercial fleet engines.",
    highlights: [
      "Optimized alloy for elevated LPI crown heat",
      "Balanced V6 bank weight-matching standard",
      "Direct OEM wrist pin & snap ring fitment",
    ],
    setContents: "Piston + matched wrist pin (snap rings per OEM spec)",
    availabilityNote: "STD & +0.50 mm featured; inquire for other oversize requests",
  },
  {
    id: "d4cb-kpr-kia",
    sku: "KPR-R-D4CB",
    name: "D4CB 2.5 CRDi KPR Piston Ring Set",
    brand: "KPR",
    maker: "Kia",
    makerSlug: "kia",
    engineCode: "D4CB",
    fuelType: "Diesel",
    displacement: "2.5L",
    cylinders: "Inline-4",
    boreSizeMm: "91.00 mm",
    ringSpec: "2.50 × 2.00 × 3.00 mm",
    oemNumber: "23040-4A900",
    altOemNumbers: ["23040-4A910", "23040-4A000"],
    applications: ["Kia Bongo III", "Kia Sorento BL 2.5 CRDi"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "KPR Piston Ring Set Photo Slot",
    image: "/images/kpr-ring-set-cutout.png",
    imageFit: "contain",
    imageBg: "light",
    summary:
      "Heavy-duty KPR diesel ring set supporting commercial Kia Bongo III and Sorento 2.5 CRDi engines with sustained load sealing.",
    highlights: [
      "Keystone top ring profile prevents carbon sticking",
      "High wear resistance for commercial duty cycles",
      "Precision end-gap control across full set",
    ],
    setContents: "Top keystone / 2nd / Oil control ring set",
    coatingNote: "Commercial-duty wear-resistant top ring",
    availabilityNote: "Matched ring set for D4CB engines; sold separately from APC piston",
  },
  {
    id: "z20s1-apc-gm",
    sku: "APC-P-Z20S1",
    name: "Z20S1 2.0 VCDi APC Engine Piston & Pin",
    brand: "APC",
    maker: "GM Daewoo",
    makerSlug: "gm-daewoo",
    engineCode: "Z20S1",
    fuelType: "Diesel",
    displacement: "2.0L",
    cylinders: "Inline-4",
    boreSizeMm: "83.00 mm",
    ringSpec: "2.00 × 1.75 × 2.50 mm",
    pinDiameterMm: "29.00 mm",
    oemNumber: "96440120",
    altOemNumbers: ["96440121", "93744943"],
    applications: ["GM Daewoo Winstorm", "Chevrolet Captiva 2.0 VCDi", "Chevrolet Epica VCDi"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "APC Engine Piston Photo Slot",
    image: "/images/piston-dark-gm-2.png",
    imageFit: "cover",
    imageBg: "dark",
    summary:
      "Durable diesel APC engine piston assembly built for GM Daewoo / Chevrolet 2.0 VCDi platforms exported across global aftermarket channels. Ring sets are ordered separately.",
    highlights: [
      "Reinforced diesel combustion crown & pin boss",
      "CNC-machined ring groove flatness tolerance",
      "Full OEM dimensional interchangeability",
    ],
    setContents: "Piston + matched wrist pin (ring set ordered separately)",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "f16d3-apc-gm",
    sku: "APC-P-F16D3",
    name: "F16D3 1.6 DOHC APC Engine Piston & Pin",
    brand: "APC",
    maker: "GM Daewoo",
    makerSlug: "gm-daewoo",
    engineCode: "F16D3",
    fuelType: "Gasoline",
    displacement: "1.6L",
    cylinders: "Inline-4",
    boreSizeMm: "79.00 mm",
    ringSpec: "1.20 × 1.50 × 2.50 mm",
    pinDiameterMm: "18.00 mm",
    oemNumber: "93742293",
    altOemNumbers: ["96389036", "93742294"],
    applications: ["GM Daewoo Lacetti", "Chevrolet Optra / Cruze", "Chevrolet Aveo 1.6"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "APC Engine Piston Photo Slot",
    image: "/images/piston-dark-gm-1.png",
    imageFit: "cover",
    imageBg: "dark",
    summary:
      "Precision aluminum piston set for high-volume GM Daewoo / Chevrolet F16D3 compact gasoline sedans worldwide.",
    highlights: [
      "CNC-turned crown height & compression ratio",
      "Low-friction skirt surface finish",
      "Available in STD and oversize repair specs",
    ],
    setContents: "Piston + matched wrist pin (ring set ordered separately)",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
  {
    id: "a18xer-kpr-gm",
    sku: "KPR-R-A18XER",
    name: "A18XER 1.8 Ecotec KPR Piston Ring Set",
    brand: "KPR",
    maker: "GM Daewoo",
    makerSlug: "gm-daewoo",
    engineCode: "A18XER",
    fuelType: "Gasoline",
    displacement: "1.8L",
    cylinders: "Inline-4",
    boreSizeMm: "80.50 mm",
    ringSpec: "1.20 × 1.20 × 2.00 mm",
    oemNumber: "55568531",
    altOemNumbers: ["93744940", "55568532"],
    applications: ["Chevrolet Cruze 1.8", "Chevrolet Orlando 1.8", "Chevrolet Trax / Sonic"],
    oversizeOptions: ["STD", "+0.25 mm", "+0.50 mm"],
    slotLabel: "KPR Piston Ring Set Photo Slot",
    image: "/images/kpr-ring-set-cutout.png",
    imageFit: "contain",
    imageBg: "light",
    summary:
      "OEM-compatible KPR piston ring set for Chevrolet Ecotec A18XER engines, ensuring clean cylinder sealing and reliable oil metering.",
    highlights: [
      "Uniform wall thickness for round bore conformability",
      "Thermal-resistant steel top compression ring",
      "Consistent oil scrape profile under high RPM",
    ],
    setContents: "Top / 2nd / Oil control ring set",
    coatingNote: "Thermal-resistant steel top compression ring",
    availabilityNote: "Check current stock per size (STD / +0.25 / +0.50 mm)",
  },
];

export function matchesSizeFilter(
  oversizeOptions: string[],
  size?: string
): boolean {
  if (!size || size.toLowerCase() === "all") return true;
  const target = size.toLowerCase().replace(/\s+/g, "").replace("mm", "");
  return oversizeOptions.some((opt) => {
    const normalized = opt.toLowerCase().replace(/\s+/g, "").replace("mm", "");
    return normalized === target || normalized.includes(target);
  });
}

export function filterProducts(options: {
  q?: string;
  maker?: string;
  fuel?: string;
  brand?: string;
  size?: string;
}): ProductItem[] {
  const rawQuery = options.q?.trim().toLowerCase() ?? "";
  const tokens = rawQuery
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);
  const maker = options.maker?.trim().toLowerCase() ?? "";
  const fuel = options.fuel?.trim().toLowerCase() ?? "";
  const brand = options.brand?.trim().toLowerCase() ?? "";
  const size = options.size?.trim() ?? "";

  return PRODUCTS.filter((product) => {
    if (maker && maker !== "all") {
      if (product.makerSlug !== maker && product.maker.toLowerCase() !== maker) {
        return false;
      }
    }

    if (fuel && fuel !== "all") {
      if (product.fuelType.toLowerCase() !== fuel) {
        return false;
      }
    }

    if (brand && brand !== "all") {
      const normalizedBrand = product.brand.toLowerCase().replace(/\s+/g, "-");
      if (
        normalizedBrand !== brand &&
        product.brand.toLowerCase() !== brand
      ) {
        return false;
      }
    }

    if (size && size.toLowerCase() !== "all") {
      if (!matchesSizeFilter(product.oversizeOptions, size)) {
        return false;
      }
    }

    if (tokens.length > 0) {
      const haystack = [
        product.name,
        product.sku,
        product.brand,
        product.maker,
        product.engineCode,
        product.fuelType,
        product.oemNumber,
        product.boreSizeMm,
        ...product.altOemNumbers,
        ...product.applications,
        ...product.oversizeOptions,
      ]
        .join(" ")
        .toLowerCase();

      const haystackCompact = haystack.replace(/[-\s]/g, "");
      return tokens.every((token) => {
        if (haystack.includes(token)) return true;
        const compactToken = token.replace(/[-\s]/g, "");
        return compactToken.length >= 2 && haystackCompact.includes(compactToken);
      });
    }

    return true;
  });
}

export function getProductById(id: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getMatchedCounterpart(product: ProductItem): ProductItem | undefined {
  if (product.brand === "APC") {
    return PRODUCTS.find(
      (p) => p.engineCode === product.engineCode && (p.brand === "KPR" || p.brand === "HDR")
    );
  }
  return PRODUCTS.find(
    (p) => p.engineCode === product.engineCode && p.brand === "APC"
  );
}

export function parseRingDimensions(ringSpec: string): {
  top: string;
  second: string;
  oil: string;
} | null {
  const parts = ringSpec
    .replace(/mm/gi, "")
    .split(/[×x]/i)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length !== 3) return null;
  return {
    top: `${parts[0]} mm`,
    second: `${parts[1]} mm`,
    oil: `${parts[2]} mm`,
  };
}
