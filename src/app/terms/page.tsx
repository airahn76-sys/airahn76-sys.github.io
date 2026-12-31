import React from "react";
import type { Metadata } from "next";
import { LegalPageClient } from "@/components/pages/LegalPageClient";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for the K-MAX Co., Ltd. corporate B2B website.",
};

export default function TermsPage() {
  return <LegalPageClient kind="terms" />;
}
