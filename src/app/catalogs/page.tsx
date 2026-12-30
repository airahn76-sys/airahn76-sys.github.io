import React from "react";
import type { Metadata } from "next";
import { PartFinder } from "@/components/PartFinder";
import { CatalogDownloadCard } from "@/components/CatalogDownloadCard";
import { OemReferenceTable } from "@/components/OemReferenceTable";
import { BrochureGallery } from "@/components/BrochureGallery";

export const metadata: Metadata = {
  title: "Catalogs & OEM Part Finder",
  description:
    "Search K-MAX OEM part numbers and Korean engine codes or request the latest APC Piston and KPR Piston Ring PDF catalogs.",
};

export default function CatalogsPage() {
  return (
    <div className="bg-[#F8FAFC]">
      {/* Dark Search Header */}
      <section className="bg-[#0F172A] bg-industrial-grid py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
              OEM Reference &amp; Downloads
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Catalogs &amp; OEM Part Finder
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Locate Hyundai, Kia, and GM Daewoo applications by OEM part
              number, engine code, or vehicle model — or request our latest PDF
              catalogs for offline reference.
            </p>
          </div>

          <div className="mt-8 max-w-4xl">
            <PartFinder
              theme="dark"
              placeholder="Search by OEM Part No., Engine Code (e.g. D4CB, G4KD, Z20S1), or Car Model..."
            />
          </div>
        </div>
      </section>

      {/* PDF Catalogs + Interactive OEM Index Table */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <CatalogDownloadCard
              footerHref="/products"
              footerLabel="Browse Card Catalog →"
            />
          </div>

          <div className="lg:col-span-7">
            <OemReferenceTable />
          </div>
        </div>

        <BrochureGallery />
      </section>
    </div>
  );
}
