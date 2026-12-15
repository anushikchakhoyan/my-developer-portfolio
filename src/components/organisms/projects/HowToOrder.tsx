"use client";

import React from "react";
import { useTranslations } from "next-intl";
import {
  FiPackage,
  FiVideo,
  FiFolderPlus,
  FiCreditCard,
  FiShield,
} from "react-icons/fi";
import clsx from "clsx";

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface HowToOrderProps {
  onSelectPackage?: (packageId: "personal" | string) => void;
  orderHref?: string;
}

const STEP_KEYS = [
  { key: "choosePackage", num: "01", Icon: FiPackage },
  { key: "onlineMeeting", num: "02", Icon: FiVideo },
  { key: "collectData", num: "03", Icon: FiFolderPlus },
  { key: "prepaymentStart", num: "04", Icon: FiCreditCard },
  { key: "postLaunchCare", num: "05", Icon: FiShield },
] as const;

export default function HowToOrder({
  onSelectPackage,
  orderHref = "/project-request#contact",
}: HowToOrderProps) {
  const t = useTranslations("projectRequest.howToOrder");
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.12 });

  const handlePersonalFallback = () => {
    if (onSelectPackage) {
      onSelectPackage("personal");
    }
  };

  return (
    <section
      ref={ref}
      id="how-to-order"
      aria-labelledby="how-to-order-title"
      className="relative overflow-x-clip border-b border-[var(--color-border)] bg-[var(--color-bg)] py-16 text-[var(--color-text)] sm:py-24"
    >
      {/* Soft Ambient Wash */}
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
          "relative mx-auto max-w-6xl px-4 transition-all duration-700 ease-out sm:px-6 lg:px-8",
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
        )}
      >
        {/* Top Centered Pill + Title (mirrors screenshot header rhythm) */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1 text-xs font-medium text-[var(--color-text-muted)] shadow-2xs">
            {t("pill")}
          </span>

          <h2
            id="how-to-order-title"
            className="mt-4 text-2xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
          >
            {t.rich("title", {
              highlight: (chunks) => (
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, var(--color-primary), var(--color-accent))",
                  }}
                >
                  {chunks}
                </span>
              ),
            })}
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-sm md:text-base">
            {t("subtitle")}
          </p>
        </div>

        {/* Screenshot-Inspired Step Cards Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STEP_KEYS.map(({ key, num, Icon }, idx) => (
            <article
              key={key}
              style={{
                transitionDelay: isVisible ? `${Math.min(idx * 70, 350)}ms` : "0ms",
              }}
              className={clsx(
                "group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[var(--color-border-accent)] sm:min-h-[285px]",
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
              )}
            >
              {/* Card Top Row: Pill Tag + Corner Icon Badge (from reference card layout) */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-3.5 py-1 text-xs font-medium text-[var(--color-text)]">
                    {t(`steps.${key}.badge`)}
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-hover)] text-[var(--color-primary)] transition-transform duration-300 group-hover:scale-105"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold tracking-tight text-[var(--color-text)]">
                  {t(`steps.${key}.heading`)}
                </h3>

                <p className="relative z-10 mt-2.5 text-xs leading-6 text-[var(--color-text-muted)] sm:text-sm">
                  {t(`steps.${key}.description`)}
                </p>

                {key === "postLaunchCare" && (
                  <ul className="relative z-10 mt-3 space-y-1.5 text-xs text-[var(--color-text)]">
                    <li className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                      />
                      <span>{t("steps.postLaunchCare.bullet1")}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                      />
                      <span>{t("steps.postLaunchCare.bullet2")}</span>
                    </li>
                  </ul>
                )}
              </div>

              {/* Oversized Bottom Step Number (mirrors 01 / 02 / 03 in screenshot) */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative mt-6 flex items-end justify-between select-none"
              >
                <span
                  className="bg-clip-text text-6xl leading-none font-extrabold tracking-tighter text-transparent opacity-20 transition-opacity duration-300 group-hover:opacity-35 sm:text-7xl"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                  }}
                >
                  {num}
                </span>
              </div>
            </article>
          ))}

          {/* 6th Card: Direct Start / Default Personal Path */}
          <div
            style={{
              transitionDelay: isVisible ? "350ms" : "0ms",
            }}
            className={clsx(
              "flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-[var(--color-border-accent)] p-6 text-white shadow-md transition-all duration-500 ease-out sm:min-h-[285px]",
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
            )}
            style-background="true"
          >
            <div
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background:
                  "linear-gradient(155deg, color-mix(in oklch, var(--color-primary) 88%, black), color-mix(in oklch, var(--color-accent) 78%, black))",
              }}
            />

            <div>
              <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                {t("ctaCard.badge")}
              </span>

              <h3 className="mt-4 text-lg font-bold tracking-tight">
                {t("ctaCard.heading")}
              </h3>

              <p className="mt-2.5 text-xs leading-6 text-white/85 sm:text-sm">
                {t("ctaCard.description")}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={orderHref}
                onClick={handlePersonalFallback}
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-neutral-950 shadow-xs transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
              >
                {t("ctaCard.button")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}