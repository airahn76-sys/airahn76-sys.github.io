import React from "react";
import type { Metadata } from "next";
import { ApcPistonsPageClient } from "@/components/pages/ApcPistonsPageClient";

export const metadata: Metadata = {
  title: "APC Engine Pistons & Pins — K-MAX’s Piston Brand",
  description:
    "APC Pistons is K-MAX Co., Ltd.’s Korean engine piston brand for Hyundai, Kia, and GM Daewoo gasoline, diesel, and LPI engines — available in STD, +0.25 mm, and +0.50 mm.",
};

export default function ApcPistonsPage() {
  return <ApcPistonsPageClient />;
}
