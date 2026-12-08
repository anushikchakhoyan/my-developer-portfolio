"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { FiArrowRight } from "react-icons/fi";
import clsx from "clsx";

import { DEFAULT_SHOWCASE, WebsiteShowcaseItem } from "@/data/showcases";

interface CustomWebsitesHeroProps {
  onSelectPackages?: () => void;
  onViewPortfolio?: () => void;
  packagesHref?: string;
  portfolioHref?: string;
  showcaseItems?: WebsiteShowcaseItem[];
}

function scrollToTarget(href: string) {
  if (!href.startsWith("#")) {
    window.location.assign(href);
    return;
  }

  const targetId = href.slice(1);
  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  } else {
    window.location.hash = href;
  }
}

function ShowcaseCard({ item }: { item: WebsiteShowcaseItem }) {
  const cardGradient =
    item.category === "personal"
      ? "linear-gradient(155deg, var(--color-surface-hover), color-mix(in oklch, var(--color-accent) 22%, var(--color-surface)))"
      : item.category === "editorial"
        ? "linear-gradient(155deg, var(--color-surface-hover), color-mix(in oklch, var(--color-primary) 22%, var(--color-surface)))"
        : "linear-gradient(155deg, var(--color-surface-hover), color-mix(in oklch, var(--color-primary) 12%, color-mix(in oklch, var(--color-accent) 14%, var(--color-surface))))";

  return (
    <div className="gradient-border-hover group relative h-52 w-36 shrink-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm sm:h-64 sm:w-44 md:h-72 md:w-48">
      {item.imageUrl ? (
        <img
          src={item.imageUrl}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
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

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <p className="truncate text-xs font-medium text-white">{item.title}</p>
      </div>
    </div>
  );
}

export default function CustomWebsitesHero({
  onSelectPackages,
  onViewPortfolio,
  packagesHref = "#packages",
  portfolioHref = "#portfolio",
  showcaseItems = DEFAULT_SHOWCASE,
}: CustomWebsitesHeroProps) {
  const t = useTranslations("CustomWebsites.hero");
  const loopItems = [...showcaseItems, ...showcaseItems];

  const handlePackagesClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onSelectPackages) {
      e.preventDefault();
      onSelectPackages();
      return;
    }

    if (packagesHref.startsWith("#")) {
      e.preventDefault();
      scrollToTarget(packagesHref);
    }
  };

  const handlePortfolioClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onViewPortfolio) {
      e.preventDefault();
      onViewPortfolio();
      return;
    }

    if (portfolioHref.startsWith("#")) {
      e.preventDefault();
      scrollToTarget(portfolioHref);
    }
  };

  return (
    <section
      aria-labelledby="custom-websites-hero-title"
      className="relative overflow-hidden border-b border-[var(--color-border)] pt-14 pb-16 md:pt-20 md:pb-24"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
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
        className="relative mx-auto mt-10 w-full max-w-[1440px] sm:mt-12"
      >
        <div className="mx-auto mb-3 flex max-w-5xl items-center justify-between px-4 text-xs text-[var(--color-text-dim)] sm:px-8">
          <span className="italic">{t("callouts.left")}</span>
          <span className="italic">{t("callouts.right")}</span>
        </div>

        <div className="relative overflow-hidden py-2">
          {/* Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[var(--color-bg)] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[var(--color-bg)] to-transparent sm:w-20"
          />

          <div
            className={clsx(
              "animate-scroll-linear-left flex w-max items-center gap-3.5 px-4 sm:gap-4",
              "hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
            )}
          >
            {loopItems.map((item, idx) => (
              <ShowcaseCard key={`${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Primary CTA Below Card Strip */}
      <div className="relative z-10 mx-auto mt-9 flex flex-wrap items-center justify-center gap-3 px-4 sm:mt-11">
        {/* <a
          href={packagesHref}
          onClick={handlePackagesClick}
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-md)] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
          style={{
            background:
              "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
          }}
        >
          <span>{t("cta.primary")}</span>
          <FiArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a> */}

        {/* <a
          href={portfolioHref}
          onClick={handlePortfolioClick}
          className="gradient-border-hover inline-flex cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 text-sm font-semibold text-[var(--color-text)]"
        >
          {t("cta.secondary")}
        </a> */}
      </div>
    </section>
  );
}