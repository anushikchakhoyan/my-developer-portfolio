"use client";

import React from "react";
import { useTranslations } from "next-intl";
import {
  FiCheck,
  FiCompass,
  FiExternalLink,
  FiGlobe,
  FiInstagram,
  FiMessageCircle,
  FiShield,
  FiZap,
} from "react-icons/fi";
import clsx from "clsx";

const ADVANTAGE_KEYS = [
  "beyondInstagram",
  "ownAsset",
  "searchDiscovery",
  "directConversion",
  "fastTrust",
] as const;

export default function CustomWebsitesAdvantages() {
  const t = useTranslations("CustomWebsites.advantages");

  return (
    <section
      id="advantages"
      aria-labelledby="custom-websites-advantages-title"
      className="relative overflow-hidden border-t border-[var(--color-border)] py-16 md:py-24"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--color-primary-glow) 0%, var(--color-accent-glow) 60%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1 text-xs font-medium text-[var(--color-text-muted)] shadow-2xs">
            {t("badge")}
          </div>

          <h2
            id="custom-websites-advantages-title"
            className="mt-4 text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl"
          >
            {t.rich("title", {
              highlight: (chunks) => (
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                  }}
                >
                  {chunks}
                </span>
              ),
            })}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
            {t("subtitle")}
          </p>
        </div>

        {/* 5-Card Bento Grid Matching Reference Layout */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {/* 1. Wide Top-Left Card: From Instagram Feed to Structured Website */}
          <article
            className={clsx(
              ADVANTAGE_KEYS[0] && "gradient-border-hover",
              "flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:col-span-6"
            )}
          >
            {/* Visual Shift Diagram: Instagram -> Website */}
            <div className="mb-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)]/80 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)]">
                  <FiInstagram
                    className="h-3.5 w-3.5 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <span>{t("cards.beyondInstagram.fromLabel")}</span>
                </div>

                <span
                  className="h-[1px] flex-1"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--color-primary), var(--color-accent))",
                  }}
                />

                <div
                  className="inline-flex items-center gap-2 rounded-[var(--radius-full)] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                  }}
                >
                  <FiGlobe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t("cards.beyondInstagram.toLabel")}</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-[11px]">
                <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-2 text-[var(--color-text-muted)]">
                  {t("cards.beyondInstagram.pills.offers")}
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-2 text-[var(--color-text-muted)]">
                  {t("cards.beyondInstagram.pills.pricing")}
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-2 text-[var(--color-text-muted)]">
                  {t("cards.beyondInstagram.pills.proof")}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[var(--color-text)] sm:text-xl">
                {t("cards.beyondInstagram.title")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {t("cards.beyondInstagram.description")}
              </p>
            </div>
          </article>

          {/* 2. Top-Middle Card: Full Ownership & Independence */}
          <article className="gradient-border-hover flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:col-span-3">
            <div>
              <h3 className="text-lg font-bold text-[var(--color-text)]">
                {t("cards.ownAsset.title")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {t("cards.ownAsset.description")}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-3.5 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                  }}
                >
                  <FiShield className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="truncate text-xs font-semibold text-[var(--color-text)]">
                  {t("cards.ownAsset.domainBadge")}
                </span>
              </div>
              <FiCheck
                className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
                aria-hidden="true"
              />
            </div>
          </article>

          {/* 3. Top-Right Card: Found on Google & Search */}
          <article className="gradient-border-hover flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:col-span-3">
            <div className="mb-5 space-y-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)]/80 p-3">
              <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5 text-[11px]">
                <span className="truncate font-medium text-[var(--color-text)]">
                  {t("cards.searchDiscovery.queries.landing")}
                </span>
                <FiCompass
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]"
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5 text-[11px]">
                <span className="truncate font-medium text-[var(--color-text)]">
                  {t("cards.searchDiscovery.queries.portfolio")}
                </span>
                <FiExternalLink
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[var(--color-text)]">
                {t("cards.searchDiscovery.title")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {t("cards.searchDiscovery.description")}
              </p>
            </div>
          </article>

          {/* 4. Bottom-Left Card: Direct Inquiries & Actions */}
          <article className="gradient-border-hover flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:col-span-4">
            <div>
              <h3 className="text-lg font-bold text-[var(--color-text)]">
                {t("cards.directConversion.title")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {t("cards.directConversion.description")}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-3.5 py-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                  }}
                >
                  <FiMessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-[var(--color-text-muted)]">
                  {t("cards.directConversion.channelHint")}
                </span>
              </div>
              <span className="rounded-[var(--radius-full)] border border-[var(--color-border-accent)] bg-[var(--color-surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-primary)]">
                24/7
              </span>
            </div>
          </article>

          {/* 5. Wide Bottom-Right Card: Credibility, Clarity & Speed */}
          <article className="gradient-border-hover relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:col-span-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-lg">
                <h3 className="text-lg font-bold text-[var(--color-text)] sm:text-xl">
                  {t("cards.fastTrust.title")}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {t("cards.fastTrust.description")}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-4 py-3.5 sm:items-end">
                <div className="flex items-center gap-2">
                  <FiZap
                    className="h-4 w-4 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <span
                    className="bg-clip-text text-xl font-bold text-transparent sm:text-2xl"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                    }}
                  >
                    {t("cards.fastTrust.metric")}
                  </span>
                </div>
                <span className="mt-1 text-xs text-[var(--color-text-dim)]">
                  {t("cards.fastTrust.metricLabel")}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}