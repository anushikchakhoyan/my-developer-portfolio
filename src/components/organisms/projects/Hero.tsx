"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import clsx from "clsx";

import { DEFAULT_SHOWCASE, type WebsiteShowcaseItem } from "@/data/showcases";

interface CustomWebsitesStackedHeroProps {
  showcaseItems?: WebsiteShowcaseItem[];
  autoPlayIntervalMs?: number;
  responsiveScreenshots?: string;
  primaryCtaHref?: string;
}

const STACK_SLOTS = [
  { x: 0, y: 0, rotate: 0, scale: 1, z: "z-30", opacity: "opacity-100", factor: 1 },
  { x: 42, y: 8, rotate: 6, scale: 0.94, z: "z-20", opacity: "opacity-85", factor: 0.65 },
  { x: -42, y: 8, rotate: -6, scale: 0.94, z: "z-20", opacity: "opacity-85", factor: 0.65 },
  { x: 70, y: 16, rotate: 11, scale: 0.88, z: "z-10", opacity: "opacity-55", factor: 0.35 },
  { x: -70, y: 16, rotate: -11, scale: 0.88, z: "z-10", opacity: "opacity-55", factor: 0.35 },
] as const;

const HIGHLIGHT_KEYS = ["brand", "responsive", "purpose"] as const;
const VALUE_CARD_KEYS = ["identity", "experience", "nextStep"] as const;

function mod(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor;
}

function Arrow({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={clsx("h-4 w-4", direction === "left" && "rotate-180")}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m3 8 3 3 7-7" />
    </svg>
  );
}

export default function CustomWebsitesHero({
  showcaseItems = DEFAULT_SHOWCASE,
  autoPlayIntervalMs = 3400,
  primaryCtaHref,
}: CustomWebsitesStackedHeroProps) {
  const t = useTranslations("projectRequest.hero");

  const items = showcaseItems.length ? showcaseItems : DEFAULT_SHOWCASE;
  const count = items.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const touchStart = useRef<number | null>(null);
  const suppressClickUntil = useRef(0);

  const safeIndex = count ? mod(activeIndex, count) : 0;
  const currentItem = items[safeIndex];
  const paused = hovered || focused || touching || manualPause;
  const canCycle = count > 1;

  const setPointerVars = useCallback((x: number, y: number) => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--px", x.toFixed(3));
    el.style.setProperty("--py", y.toFixed(3));
  }, []);

  const goNext = useCallback(() => {
    if (count > 1) setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count > 1) setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(media.matches);
      if (media.matches) setPointerVars(0, 0);
    };
    update();
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [setPointerVars]);

  useEffect(() => {
    if (
      paused ||
      reducedMotion ||
      !canCycle ||
      !Number.isFinite(autoPlayIntervalMs) ||
      autoPlayIntervalMs <= 0
    ) {
      return;
    }
    const timer = window.setInterval(goNext, autoPlayIntervalMs);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, canCycle, autoPlayIntervalMs, goNext]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      setPointerVars(nx, ny);
      rafRef.current = null;
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setPointerVars(0, 0);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStart.current !== null) {
      const endX = event.changedTouches[0]?.clientX ?? touchStart.current;
      const delta = endX - touchStart.current;
      if (Math.abs(delta) > 36) {
        if (delta < 0) goNext();
        else goPrev();
        suppressClickUntil.current = Date.now() + 500;
      }
    }
    touchStart.current = null;
    setTouching(false);
  };

  return (
    <section
      id="overview"
      aria-labelledby="overview-title"
      className="relative isolate overflow-hidden bg-[var(--color-bg)] px-4 pt-12 pb-14 text-[var(--color-text)] sm:px-6 sm:pt-20 sm:pb-20 lg:pt-24"
    >
      {/* Background Dot Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:26px_26px] opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black_30%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 h-96 w-96 rounded-full bg-[var(--color-primary)] opacity-[0.07] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Left Column: Copy & Actions */}
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-surface)] px-3.5 py-2 text-[11px] font-medium text-[var(--color-primary)]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
            {t("eyebrow")}
          </span>

          <h1
            id="custom-websites-hero-title"
            className="mt-5 text-[clamp(2rem,5vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-balance"
          >
            <span className="block text-[var(--color-text)] [[data-theme=light]_&]:text-black">
              {t("titleLine1")}
            </span>
            <span className="mt-1.5 block bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]">
              {t("titleLine2")}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-pretty text-[var(--color-text-muted)] sm:text-base lg:mx-0">
            {t("description")}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {primaryCtaHref && (
              <a
                href={primaryCtaHref}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[var(--color-text)] px-6 py-3 text-sm font-medium text-[var(--color-bg)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
              >
                {t("primaryCta")}
                <Arrow />
              </a>
            )}
            <a
              href="#responsive-showcase"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
            >
              {t("secondaryCta")}
              <span className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                <Arrow />
              </span>
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-3 lg:justify-start">
            {HIGHLIGHT_KEYS.map((key) => (
              <li
                key={key}
                className="inline-flex items-center gap-1.5 text-[11px] text-[var(--color-text-muted)] sm:text-xs"
              >
                <CheckIcon />
                {t(`highlights.${key}`)}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Interactive Stacked Card Deck */}
        <div className="relative min-w-0">
          <div
            ref={stageRef}
            role="region"
            aria-roledescription={t("carouselRole")}
            aria-label={t("carouselLabel")}
            style={{ "--px": 0, "--py": 0 } as React.CSSProperties}
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") setHovered(true);
            }}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
            }}
            onTouchStart={(event) => {
              setTouching(true);
              touchStart.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
              setTouching(false);
            }}
            onClickCapture={(event) => {
              if (Date.now() < suppressClickUntil.current) {
                event.preventDefault();
                event.stopPropagation();
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                goNext();
              } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                goPrev();
              }
            }}
            className="relative mx-auto flex min-h-[25rem] max-w-xl touch-pan-y flex-col items-center justify-center pt-8 pb-4 sm:min-h-[30rem]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[8%] top-[16%] bottom-[15%] rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] opacity-[0.12] blur-3xl"
            />

            <div className="pointer-events-none absolute top-1 left-2 z-40 rounded-2xl bg-[var(--color-surface)] px-3 py-2 shadow-lg shadow-black/5 sm:top-5 sm:left-4">
              <p className="text-[9px] font-semibold tracking-widest text-[var(--color-text-muted)] uppercase">
                {t("floating.label")}
              </p>
              <p className="mt-1 text-xs font-semibold">{t("floating.title")}</p>
            </div>

            {currentItem ? (
              <>
                <div className="relative h-72 w-48 sm:h-84 sm:w-60 lg:h-92 lg:w-64">
                  {STACK_SLOTS.map((slot, slotIndex) => {
                    const offset =
                      slotIndex === 0
                        ? 0
                        : slotIndex % 2
                          ? Math.ceil(slotIndex / 2)
                          : -slotIndex / 2;
                    const item = items[mod(safeIndex + offset, count)];
                    const front = slotIndex === 0;
                    const tiltX = front ? -6 : -2;
                    const tiltY = front ? 7 : 3;

                    const cardTransform = reducedMotion
                      ? `translate3d(${slot.x}px, ${slot.y}px, 0) rotate(${slot.rotate}deg) scale(${slot.scale})`
                      : `perspective(1000px) translate3d(calc(${slot.x}px + var(--px) * ${12 * slot.factor}px), calc(${slot.y}px + var(--py) * ${8 * slot.factor}px), 0) rotateX(calc(var(--py) * ${tiltX}deg)) rotateY(calc(var(--px) * ${tiltY}deg)) rotate(calc(${slot.rotate}deg + var(--px) * ${3 * slot.factor}deg)) scale(${slot.scale})`;

                    return (
                      <button
                        key={`${slotIndex}-${item.id}`}
                        type="button"
                        onClick={slotIndex === 0 || slotIndex % 2 ? goNext : goPrev}
                        tabIndex={front ? 0 : -1}
                        aria-hidden={!front}
                        aria-label={t("nextProject", { title: item.title })}
                        disabled={!canCycle}
                        style={{ transform: cardTransform }}
                        className={clsx(
                          "absolute inset-0 cursor-pointer overflow-hidden rounded-2xl border-0 bg-[var(--color-surface)] p-0 text-left shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)] transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] motion-reduce:transition-none disabled:cursor-default",
                          slot.z,
                          slot.opacity
                        )}
                      >
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={front ? item.title : ""}
                            loading={front ? "eager" : "lazy"}
                            decoding="async"
                            draggable={false}
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center bg-gradient-to-br from-[var(--color-surface-hover)] to-[var(--color-surface)] p-5 text-center text-lg font-semibold">
                            {item.title}
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 pt-14 pb-4">
                          <span className="rounded-full bg-white/15 px-2 py-1 text-[9px] font-medium tracking-wider text-white/90 uppercase">
                            {t("projectTag")}
                          </span>
                          <p className="mt-2 truncate text-sm font-semibold text-white">
                            {item.title}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pointer-events-none absolute right-1 bottom-16 z-40 flex items-center gap-2 rounded-full bg-[var(--color-surface)] px-3 py-2 shadow-lg shadow-black/5 sm:right-2 sm:bottom-20">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-4 w-4 text-[var(--color-primary)]"
                  >
                    <rect x="2" y="4" width="14" height="11" rx="2" />
                    <path d="M6 19h6m-3-4v4" />
                    <rect x="17" y="9" width="5" height="11" rx="1" />
                  </svg>
                  <span className="text-[10px] font-medium">{t("floating.deviceLabel")}</span>
                </div>

                {/* Controls & Indicator */}
                <div className="relative z-40 mt-7 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    disabled={!canCycle}
                    aria-label={t("previous")}
                    className="grid h-9 w-9 place-items-center rounded-full bg-[var(--color-surface)] transition-colors hover:bg-[var(--color-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:opacity-40"
                  >
                    <Arrow direction="left" />
                  </button>

                  <div className="flex max-w-40 items-center gap-1 overflow-x-auto px-1 py-2 sm:max-w-56">
                    {items.map((item, index) => (
                      <button
                        key={`${item.id}-${index}`}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={t("goToProject", { title: item.title })}
                        aria-current={index === safeIndex ? "true" : undefined}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
                      >
                        <span
                          className={clsx(
                            "h-1.5 rounded-full transition-[width,background-color] motion-reduce:transition-none",
                            index === safeIndex
                              ? "w-5 bg-[var(--color-primary)]"
                              : "w-1.5 bg-[var(--color-text-dim)] opacity-40"
                          )}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={goNext}
                    disabled={!canCycle}
                    aria-label={t("next")}
                    className="grid h-9 w-9 place-items-center rounded-full bg-[var(--color-surface)] transition-colors hover:bg-[var(--color-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:opacity-40"
                  >
                    <Arrow />
                  </button>

                  {!reducedMotion && canCycle && autoPlayIntervalMs > 0 && (
                    <button
                      type="button"
                      aria-label={manualPause ? t("play") : t("pause")}
                      aria-pressed={manualPause}
                      onClick={() => setManualPause((value) => !value)}
                      className="grid h-9 w-9 place-items-center rounded-full text-[var(--color-text-muted)] focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
                    >
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                        {manualPause ? (
                          <path d="m6 3 11 7-11 7V3Z" />
                        ) : (
                          <path d="M5 3h3v14H5zm7 0h3v14h-3z" />
                        )}
                      </svg>
                    </button>
                  )}
                </div>

                <p className="mt-2 max-w-full px-3 text-center text-[11px] text-[var(--color-text-muted)]">
                  {t("featuredCaption", {
                    title: currentItem.title,
                    index: safeIndex + 1,
                    total: count,
                  })}
                </p>
              </>
            ) : (
              <p className="text-sm text-[var(--color-text-muted)]">{t("emptyShowcase")}</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Value Strip */}
      <div className="relative mx-auto mt-8 grid max-w-6xl gap-5 rounded-3xl bg-[var(--color-surface)] p-5 sm:mt-12 sm:grid-cols-3 sm:gap-8 sm:p-7">
        {VALUE_CARD_KEYS.map((key, index) => (
          <div key={key} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="pt-0.5 text-[10px] font-semibold text-[var(--color-primary)]"
            >
              0{index + 1}
            </span>
            <div>
              <h2 className="text-sm font-semibold">{t(`valueCards.${key}.title`)}</h2>
              <p className="mt-1 text-xs leading-6 text-[var(--color-text-muted)]">
                {t(`valueCards.${key}.description`)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}