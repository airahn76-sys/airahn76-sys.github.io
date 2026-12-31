import React from "react";
import type { Metadata } from "next";
import { PistonRingsPageClient } from "@/components/pages/PistonRingsPageClient";

export const metadata: Metadata = {
  title: "Piston Rings — KPR (Korea) & HDR (K-MAX Brand)",
  description:
    "K-MAX supplies KPR piston ring sets (primary Korean line) and HDR piston ring sets (K-MAX’s own quality-backed ring brand covering extra models and sizes unavailable in KPR).",
};

export default function KprRingsPage() {
  return <PistonRingsPageClient />;
}
