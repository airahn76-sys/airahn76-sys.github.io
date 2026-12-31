import React from "react";
import type { Metadata } from "next";
import { ProductsPageClient } from "@/components/pages/ProductsPageClient";

export const metadata: Metadata = {
  title: "Featured Products — APC Pistons & Piston Rings",
  description:
    "Browse featured APC Engine Pistons (K-MAX’s piston brand) and KPR / HDR Piston Ring Sets by maker, fuel type, engine code, OEM number, and size (STD, +0.25 mm, +0.50 mm).",
};

export default function ProductsPage() {
  return <ProductsPageClient />;
}
