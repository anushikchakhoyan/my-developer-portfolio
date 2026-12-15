"use client";

import React from "react";
import { useTranslations } from "next-intl";

import { PACKAGES, type Package, type WebsiteType } from "@/config/data";
import PackageItem from "./PackageItem";

interface PackagesProps {
  selectedType: WebsiteType;
  onSelectPackage: (pkg: Package) => void;
}

export default function Packages({
  selectedType,
  onSelectPackage,
}: PackagesProps) {
  const t = useTranslations("projectRequest.content");

  return (
    <div id="packages" className="mb-20 scroll-mt-28">
      <div className="mb-6 border-b border-[var(--color-border)] pb-4">
        <h3 className="font-serif text-xl text-[var(--color-text)] md:text-2xl">
          {t("packagesTitle")}
        </h3>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          {t("packagesSubtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PACKAGES.map((pkg) => (
          <PackageItem
            key={pkg.value}
            pkg={pkg}
            isSelected={selectedType === pkg.value}
            onSelect={onSelectPackage}
          />
        ))}
      </div>
    </div>
  );
}