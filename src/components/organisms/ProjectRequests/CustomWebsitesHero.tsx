"use client";

import React from "react";
import { useTranslations } from "next-intl";
import clsx from "clsx";

import { DEFAULT_SHOWCASE, WebsiteShowcaseItem } from "@/data/showcases";

interface CustomWebsitesHeroProps {
  onSelectPackages?: () => void;
  onViewPortfolio?: () => void;
  packagesHref?: string;
  portfolioHref?: string;
  showcaseItems?: WebsiteShowcaseItem[];
}

function ShowcaseCard({ item }: { item: WebsiteShowcaseItem }) {
  const cardGradient =
    item.category === "personal"
      ? "linear-gradient(155deg, var(--color-surface-hover), color-mix(in oklch, var(--color-accent) 22%, var(--color-surface)))"
      : item.category === "editorial"
        ? "linear-gradient(155deg, var(--color-surface-hover), color-mix(in oklch, var(--color-primary) 22%, var(--color-surface)))"
        : "linear-gradient(155deg, var(--color-surface-hover), color-mix(in oklch, var(--color-primary) 12%, color-mix(in oklch, var(--color-accent) 14%, var(--color-surface))))";

  return (
    <div className="gradient-border-hover group relative h-48 w-32 shrink-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm sm:h-64 sm:w-44 md:h-72 md:w-48">
      {item.imageUrl ? (
        <img
          src={item.imageUrl}
          alt={item.title}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 md:group-hover:scale-105"
        />
      ) : (
        <div
          className="flex h-full w-full flex-col justify-between p-3.5 select-none"
          style={{ background: cardGradient }}
        >
          <div className="flex items-center justify-between">
            <span className="rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[var(--color-text-muted)] uppercase backdrop-blur-xs">
              {item.category}
            </span>
            <span
              className="h-2 w-2 rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
              }}
            />
          </div>

          <div className="space-y-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)]/75 p-2.5 backdrop-blur-xs">
            <div className="h-1.5 w-2/3 rounded-full bg-[var(--color-text)]/25" />
            <div className="h-1.5 w-1/2 rounded-full bg-[var(--color-text-muted)]/20" />
            <div
              className="mt-2 h-5 w-14 rounded-[var(--radius-sm)] opacity-90"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
              }}
            />
          </div>

          <p className="truncate text-xs font-semibold text-[var(--color-text)]">
            {item.title}
          </p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 opacity-0 transition-opacity duration-200 md:group-hover:opacity-100">
        <p className="truncate text-xs font-medium text-white">{item.title}</p>
      </div>
    </div>
  );
}

export default function CustomWebsitesHero({
  showcaseItems = DEFAULT_SHOWCASE,
}: CustomWebsitesHeroProps) {
  const t = useTranslations("CustomWebsites.hero");
  const loopItems = [...showcaseItems, ...showcaseItems];

  return (
    <section
      aria-labelledby="custom-websites-hero-title"
      className="relative overflow-x-clip border-b border-[var(--color-border)] pt-12 pb-14 md:pt-20 md:pb-24"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-72 -translate-x-1/2 rounded-full opacity-30 blur-3xl sm:h-80 sm:w-[44rem]"
        style={{
          background:
            "radial-gradient(circle, var(--color-primary-glow) 0%, var(--color-accent-glow) 60%, transparent 100%)",
        }}
      />

      {/* Centered Top Copy */}
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1 text-xs font-medium text-[var(--color-text-muted)] shadow-2xs">
          <span>{t("badge")}</span>
        </div>

        <h1
          id="custom-websites-hero-title"
          className="mt-5 text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-[3.45rem] lg:leading-[1.12]"
        >
          <span className="block">{t("titleLine1")}</span>
          <span className="mt-1 block">
            {t.rich("titleLine2", {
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
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-sm md:text-base">
          {t("subtitle")}
        </p>
      </div>

      {/* Horizontal Gliding Card Row with Callout Notes */}
      <div
        aria-label={t("galleryAriaLabel")}
        className="relative mx-auto mt-8 w-full max-w-[1440px] sm:mt-12"
      >
        <div className="mx-auto mb-3 flex max-w-5xl items-center justify-between gap-2 px-4 text-[11px] text-[var(--color-text-dim)] sm:px-8 sm:text-xs">
          <span className="truncate italic">{t("callouts.left")}</span>
          <span className="truncate italic">{t("callouts.right")}</span>
        </div>

        <div className="relative overflow-hidden py-2">
          {/* Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[var(--color-bg)] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[var(--color-bg)] to-transparent sm:w-20"
          />

          <div
            className={clsx(
              "animate-scroll-linear-left flex w-max items-center gap-3 px-3 sm:gap-4 sm:px-4",
              "md:hover:[animation-play-state:paused] motion-reduce:animate-none"
            )}
          >
            {loopItems.map((item, idx) => (
              <ShowcaseCard key={`${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}