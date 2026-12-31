import React from "react";
import type { Metadata } from "next";
import { ApcFactoryPageClient } from "@/components/pages/ApcFactoryPageClient";

export const metadata: Metadata = {
  title: "APC Piston Factory — Process & Equipment Tour",
  description:
    "Inside the Korean manufacturing facility producing APC Pistons — from aluminum alloy melting and gravity die casting to CNC turning, wrist-pin pairing, and final inspection.",
};

export default function ApcFactoryPage() {
  return <ApcFactoryPageClient />;
}
