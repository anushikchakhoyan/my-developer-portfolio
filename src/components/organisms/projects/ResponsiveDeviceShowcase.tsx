"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { FiMonitor, FiSmartphone, FiPlay, FiPause } from "react-icons/fi";
import clsx from "clsx";

import { DEFAULT_SHOWCASE, WebsiteShowcaseItem } from "@/data/showcases";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface DevicesSectionProps {
  items?: WebsiteShowcaseItem[];
}

export default function ResponsiveDeviceShowcase({
  items = DEFAULT_SHOWCASE,
}: DevicesSectionProps) {
  const t = useTranslations("projectRequest.devices");
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.12 });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeDeviceTab, setActiveDeviceTab] = useState<"mobile" | "desktop">(
    "mobile"
  );
  const [isAutoPanning, setIsAutoPanning] = useState(true);

  const activeItem = items[selectedIndex] ?? items[0];
  const mobileSrc = activeItem.mobileImageUrl ?? activeItem.imageUrl;
  const desktopSrc = activeItem.imageUrl ?? activeItem.mobileImageUrl;

  return (
    <section
      ref={ref}
      id="responsive-showcase"
      aria-labelledby="devices-section-title"
      className="relative overflow-x-clip border-b border-[var(--color-border)] bg-[var(--color-bg)] py-16 text-[var(--color-text)] sm:py-24"
    >
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl sm:h-[26rem] sm:w-[46rem]"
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
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1 text-xs font-medium text-[var(--color-primary)]">
            {t("eyebrow")}
          </span>

          <h2
            id="devices-section-title"
            className="mt-4 text-2xl font-bold tracking-tight sm:text-4xl"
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

          <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-sm md:text-base">
            {t("subtitle")}
          </p>
        </div>

        {/* Project Selector Pills */}
        <div
          role="tablist"
          aria-label={t("projectTabsAria")}
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {items.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIndex(idx)}
                className={clsx(
                  "cursor-pointer rounded-[var(--radius-full)] border px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                  isSelected
                    ? "border-transparent text-white shadow-xs"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:border-[var(--color-border-accent)] hover:text-[var(--color-text)]"
                )}
                style={
                  isSelected
                    ? {
                        background:
                          "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                      }
                    : undefined
                }
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Mobile-Only Device Switcher (Mobile vs Desktop Preview) */}
        <div className="mt-5 flex items-center justify-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setActiveDeviceTab("mobile")}
            className={clsx(
              "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium transition-colors",
              activeDeviceTab === "mobile"
                ? "border-[var(--color-primary)] bg-[var(--color-surface-hover)] text-[var(--color-primary)]"
                : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)]"
            )}
          >
            <FiSmartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("mobileLabel")}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDeviceTab("desktop")}
            className={clsx(
              "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 py-1.5 text-xs font-medium transition-colors",
              activeDeviceTab === "desktop"
                ? "border-[var(--color-primary)] bg-[var(--color-surface-hover)] text-[var(--color-primary)]"
                : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)]"
            )}
          >
            <FiMonitor className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("desktopLabel")}</span>
          </button>
        </div>

        {/* Stage: Desktop Browser + Overlapping Mobile Device Frame */}
        <div className="relative mx-auto mt-10 flex max-w-5xl flex-col items-center justify-center md:mt-12 md:flex-row md:items-end md:justify-center">
          {/* Desktop Frame */}
          <div
            className={clsx(
              "w-full max-w-3xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xl transition-all duration-300",
              activeDeviceTab === "mobile" ? "hidden md:block" : "block"
            )}
          >
            {/* Browser Top Chrome */}
            <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface-hover)]/80 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>

              <div className="mx-3 flex-1 truncate rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-3 py-1 text-center font-mono text-[11px] text-[var(--color-text-dim)]">
                anushui.dev · {activeItem.title}
              </div>

              <span className="text-[10px] font-medium tracking-wider text-[var(--color-text-dim)] uppercase">
                Desktop
              </span>
            </div>

            {/* Desktop Viewport */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-bg)]">
              {desktopSrc ? (
                <img
                  key={`desktop-${activeItem.id}`}
                  src={desktopSrc}
                  alt={`${activeItem.title} desktop view`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-opacity duration-300"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-[var(--color-text-muted)]">
                  {activeItem.title}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Phone Frame (Uses Dedicated Long-Scroll Mobile Screenshots) */}
          <div
            className={clsx(
              "relative z-20 flex flex-col items-center md:-ml-16 md:translate-y-4 lg:-ml-20",
              activeDeviceTab === "desktop" ? "hidden md:flex" : "flex"
            )}
          >
            <div className="relative w-[240px] overflow-hidden rounded-[2rem] border-[6px] border-[var(--color-surface-hover)] bg-[var(--color-bg)] shadow-2xl ring-1 ring-[var(--color-border-accent)] sm:w-[260px]">
              {/* Dynamic Island / Speaker Notch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-1/2 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-black/85 ring-1 ring-white/10"
              />

              {/* Scrollable / Auto-Panning Mobile Screenshot Viewport */}
              <div className="relative h-[470px] w-full overflow-y-auto overscroll-contain bg-[var(--color-bg)] sm:h-[510px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {mobileSrc ? (
                  <img
                    key={`mobile-${activeItem.id}`}
                    src={mobileSrc}
                    alt={`${activeItem.title} mobile view`}
                    loading="lazy"
                    decoding="async"
                    className={clsx(
                      "w-full object-cover object-top select-none",
                      isAutoPanning && "mobile-screenshot-pan"
                    )}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center p-4 text-center text-xs text-[var(--color-text-muted)]">
                    {activeItem.title}
                  </div>
                )}
              </div>

              {/* Bottom Home Indicator Bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1.5 left-1/2 z-20 h-1 w-24 -translate-x-1/2 rounded-full bg-white/40 mix-blend-difference"
              />
            </div>

            {/* Auto-Scroll Toggle Pill Under Phone */}
            <button
              type="button"
              onClick={() => setIsAutoPanning((prev) => !prev)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-[11px] font-medium text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-border-accent)] hover:text-[var(--color-text)]"
            >
              {isAutoPanning ? (
                <>
                  <FiPause className="h-3 w-3 text-[var(--color-primary)]" />
                  <span>{t("pauseScroll")}</span>
                </>
              ) : (
                <>
                  <FiPlay className="h-3 w-3 text-[var(--color-primary)]" />
                  <span>{t("autoScroll")}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .mobile-screenshot-pan {
          animation: mobile-vertical-pan 16s ease-in-out infinite alternate;
        }

        .mobile-screenshot-pan:hover {
          animation-play-state: paused;
        }

        @keyframes mobile-vertical-pan {
          0%,
          12% {
            transform: translateY(0%);
          }
          88%,
          100% {
            transform: translateY(calc(-100% + 490px));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mobile-screenshot-pan {
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}