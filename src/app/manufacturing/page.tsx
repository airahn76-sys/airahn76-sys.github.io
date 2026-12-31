import React from "react";
import type { Metadata } from "next";
import { ManufacturingPageClient } from "@/components/pages/ManufacturingPageClient";

export const metadata: Metadata = {
  title: "Supply, APC Piston Production & QC",
  description:
    "How K-MAX Co., Ltd. supplies APC pistons (Made in Korea) and KPR / HDR piston ring sets — covering oversize size sorting, dimensional inspection, export packing, and PB/OEM support.",
};

export default function ManufacturingPage() {
  return <ManufacturingPageClient />;
}
