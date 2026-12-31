import React from "react";
import type { Metadata } from "next";
import { QuotePageClient } from "@/components/pages/QuotePageClient";

export const metadata: Metadata = {
  title: "Request a Quote (Multi-Item RFQ)",
  description:
    "Request a B2B quotation from K-MAX Co., Ltd. for APC Pistons and KPR / HDR Piston Ring Sets with size-by-size quantities (STD, +0.25 mm, +0.50 mm).",
};

export default function QuotePage() {
  return <QuotePageClient />;
}
