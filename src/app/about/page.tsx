import React from "react";
import type { Metadata } from "next";
import { AboutPageClient } from "@/components/pages/AboutPageClient";

export const metadata: Metadata = {
  title: "About K-MAX — Company, APC Pistons & Seoul Showroom",
  description:
    "K-MAX Co., Ltd. is the company behind APC Pistons, supplying Korean legacy & export-volume engine pistons and KPR / HDR piston ring sets from Dongdaemun-gu, Seoul.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
