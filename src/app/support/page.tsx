import React from "react";
import type { Metadata } from "next";
import { SupportPageClient } from "@/components/pages/SupportPageClient";

export const metadata: Metadata = {
  title: "Support — Ordering Guide, FAQ & Seoul Showroom",
  description:
    "B2B ordering guide covering MOQ, lead time, payment terms, packaging, samples, shipping docs, warranty/claims, and Dongdaemun showroom visit details.",
};

export default function SupportPage() {
  return <SupportPageClient />;
}
