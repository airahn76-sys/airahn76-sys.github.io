import React from "react";
import type { Metadata } from "next";
import { LegalPageClient } from "@/components/pages/LegalPageClient";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for K-MAX Co., Ltd. B2B inquiries and catalogs.",
};

export default function PrivacyPage() {
  return <LegalPageClient kind="privacy" />;
}
