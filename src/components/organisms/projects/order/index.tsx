"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import clsx from "clsx";

import { PACKAGES, type Package, type WebsiteType } from "@/config/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Contact from "./Contact";
import Packages from "./packages";

export default function Order() {
  const searchParams = useSearchParams();
  const formWrapperRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("projectRequest.content");
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>({
    threshold: 0.12,
  });

  const typeParam = searchParams.get("type")?.toLowerCase();
  const packageParam = searchParams.get("package")?.toLowerCase();
  const emailParam = searchParams.get("email") ?? "";

  const matchedPackage = PACKAGES.find(
    (item) =>
      item.slug.toLowerCase() === typeParam ||
      item.slug.toLowerCase() === packageParam
  );

  const [selectedType, setSelectedType] = useState<WebsiteType>(
    matchedPackage?.value ?? "Landing Page"
  );

  useEffect(() => {
    if (matchedPackage?.value) {
      setSelectedType(matchedPackage.value);
    }
  }, [matchedPackage?.value]);

  const handleSelectPackage = useCallback((pkg: Package) => {
    setSelectedType(pkg.value);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    formWrapperRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="request-content-heading"
      className="relative overflow-x-clip border-b border-[var(--color-border)] bg-[var(--color-bg)] py-16 text-[var(--color-text)] sm:py-24"
    >
      {/* Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 h-72 w-80 -translate-x-1/2 rounded-full opacity-20 blur-3xl sm:h-96 sm:w-[46rem]"
        style={{
          background:
            "radial-gradient(circle, var(--color-primary-glow) 0%, var(--color-accent-glow) 60%, transparent 100%)",
        }}
      />

      <div
        className={clsx(
          "relative mx-auto w-full max-w-5xl px-4 transition-all duration-700 ease-out sm:px-6 lg:px-8",
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
        )}
      >
        <header className="mb-12 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1 text-xs font-medium text-[var(--color-primary)]">
            <span>{t("packagesTitle")}</span>
          </div>

          <h2
            id="request-content-heading"
            className="mt-4 font-serif text-3xl text-[var(--color-text)] sm:text-4xl"
          >
            {t("title")}
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
            {t("subtitle")}
          </p>
        </header>

        <div className="mb-20">
          <Packages
            selectedType={selectedType}
            onSelectPackage={handleSelectPackage}
          />
        </div>

        <div id="contact" ref={formWrapperRef} className="scroll-mt-28">
          <Contact
            selectedType={selectedType}
            initialEmail={emailParam}
            onSelectType={setSelectedType}
          />
        </div>
      </div>
    </section>
  );
}