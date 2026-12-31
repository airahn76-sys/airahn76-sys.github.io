import React from "react";
import type { Metadata } from "next";
import { CatalogsPageClient } from "@/components/pages/CatalogsPageClient";

export const metadata: Metadata = {
  title: "Catalogs & OEM Part Finder",
  description:
    "Search K-MAX featured OEM part numbers, engine codes, and oversize options (STD, +0.25 mm, +0.50 mm) or request APC Piston and KPR / HDR Ring PDF catalogs.",
};

export default function CatalogsPage() {
  return <CatalogsPageClient />;
}
