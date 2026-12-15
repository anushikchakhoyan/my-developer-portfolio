"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import {
  FiInstagram,
  FiGlobe,
  FiSliders,
  FiRotateCcw,
  FiExternalLink,
  FiCheck,
} from "react-icons/fi";
import clsx from "clsx";

import { useScrollReveal } from "@/hooks/useScrollReveal";

type PreviewMode = "split" | "instagram" | "website";

interface WhoWeAreProps {
  orderHref?: string;
}

export default function WhoWeAre({
  orderHref = "/project-request#packages",
}: WhoWeAreProps) {
  const t = useTranslations("projectRequest.whoWeAre");
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.12 });

  const [previewMode, setPreviewMode] = useState<PreviewMode>("split");
  const [showLiveEditor, setShowLiveEditor] = useState(true);

  // Live editable fields so you can test copy & brand changes immediately
  const [brandHandle, setBrandHandle] = useState("@atelier.yerevan");
  const [brandTitle, setBrandTitle] = useState("Atelier Studio");
  const [instaBio, setInstaBio] = useState(
    "Curated pieces & custom drops. DM to order · Link below"
  );
  const [webHeadline, setWebHeadline] = useState(
    "Your brand home beyond Instagram."
  );
  const [webCta, setWebCta] = useState("Shop & Request");

  const resetPreview = () => {
    setBrandHandle("@atelier.yerevan");
    setBrandTitle("Atelier Studio");
    setInstaBio("Curated pieces & custom drops. DM to order · Link below");
    setWebHeadline("Your brand home beyond Instagram.");
    setWebCta("Shop & Request");
  };

  return (
    <section
      ref={ref}
      id="who-we-are"
      aria-labelledby="who-we-are-title"
      className="relative overflow-x-clip border-b border-[var(--color-border)] bg-[var(--color-bg)] py-16 text-[var(--color-text)] sm:py-24"
    >
      {/* Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-80 w-80 rounded-full opacity-20 blur-3xl sm:h-96 sm:w-96"
        style={{
          background:
            "radial-gradient(circle, var(--color-primary-glow) 0%, var(--color-accent-glow) 65%, transparent 100%)",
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
        {/* Top Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1 text-xs font-medium text-[var(--color-primary)]">
            {t("eyebrow")}
          </span>

          <h2
            id="who-we-are-title"
            className="mt-4 text-2xl font-bold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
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

          <p className="mt-4 text-sm leading-7 text-[var(--color-text-muted)] sm:text-base">
            {t("description")}
          </p>

          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-[var(--color-text)] sm:text-sm">
            {(["allSizes", "instaBrands", "ownSpace"] as const).map((key) => (
              <li key={key} className="inline-flex items-center gap-2">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
                  <FiCheck className="h-3 w-3" aria-hidden="true" />
                </span>
                <span>{t(`points.${key}`)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Controls Bar: View Mode + Live Customizer Toggle */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 p-3 backdrop-blur-xs">
          <div
            role="group"
            aria-label={t("viewModesAria")}
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setPreviewMode("split")}
              className={clsx(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                previewMode === "split"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--color-bg)]/70 text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              )}
            >
              <span>{t("modes.split")}</span>
            </button>

            <button
              type="button"
              onClick={() => setPreviewMode("instagram")}
              className={clsx(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                previewMode === "instagram"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--color-bg)]/70 text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              )}
            >
              <FiInstagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("modes.instagram")}</span>
            </button>

            <button
              type="button"
              onClick={() => setPreviewMode("website")}
              className={clsx(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors",
                previewMode === "website"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--color-bg)]/70 text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              )}
            >
              <FiGlobe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("modes.website")}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowLiveEditor((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-border-accent)]"
          >
            <FiSliders className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
            <span>{showLiveEditor ? t("hideEditor") : t("showEditor")}</span>
          </button>
        </div>

        {/* Main Grid: Optional Live Editor + Live Mobile Preview(s) */}
        <div
          className={clsx(
            "mt-6 grid gap-6",
            showLiveEditor ? "lg:grid-cols-[340px_1fr] lg:items-start" : "grid-cols-1"
          )}
        >
          {/* Live Edit Panel */}
          {showLiveEditor && (
            <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--color-text)]">
                  {t("editor.title")}
                </h3>
                <button
                  type="button"
                  onClick={resetPreview}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text)]"
                >
                  <FiRotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{t("editor.reset")}</span>
                </button>
              </div>

              <div className="mt-4 space-y-3.5 text-xs">
                <div>
                  <label className="block font-medium text-[var(--color-text-muted)]">
                    {t("editor.handleLabel")}
                  </label>
                  <input
                    type="text"
                    value={brandHandle}
                    onChange={(e) => setBrandHandle(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-medium text-[var(--color-text-muted)]">
                    {t("editor.brandNameLabel")}
                  </label>
                  <input
                    type="text"
                    value={brandTitle}
                    onChange={(e) => setBrandTitle(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-medium text-[var(--color-text-muted)]">
                    {t("editor.bioLabel")}
                  </label>
                  <textarea
                    rows={2}
                    value={instaBio}
                    onChange={(e) => setInstaBio(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-medium text-[var(--color-text-muted)]">
                    {t("editor.webHeadlineLabel")}
                  </label>
                  <input
                    type="text"
                    value={webHeadline}
                    onChange={(e) => setWebHeadline(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-medium text-[var(--color-text-muted)]">
                    {t("editor.webCtaLabel")}
                  </label>
                  <input
                    type="text"
                    value={webCta}
                    onChange={(e) => setWebCta(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Live Mobile Mockups Stage */}
          <div
            className={clsx(
              "grid gap-6 justify-items-center",
              previewMode === "split"
                ? "grid-cols-1 md:grid-cols-2"
                : "grid-cols-1"
            )}
          >
            {/* 1. Mobile Instagram Page Mockup */}
            {(previewMode === "split" || previewMode === "instagram") && (
              <div className="w-full max-w-[300px] rounded-[2.25rem] border-[6px] border-[var(--color-surface-hover)] bg-[#111216] p-3.5 text-white shadow-2xl ring-1 ring-[var(--color-border)]">
                {/* Top Status & Handle */}
                <div className="flex items-center justify-between px-1 pb-2 text-[11px] text-white/80">
                  <span className="font-semibold tracking-tight text-white">
                    {brandHandle || "@brand"}
                  </span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px]">
                    Instagram
                  </span>
                </div>

                {/* Profile Row */}
                <div className="mt-1 flex items-center gap-3.5 px-1">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full p-[2px]"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                    }}
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#181920] text-xs font-bold">
                      {(brandTitle || "A").slice(0, 2).toUpperCase()}
                    </div>
                  </div>

                  <div className="grid flex-1 grid-cols-3 gap-1 text-center">
                    <div>
                      <p className="text-xs font-bold">24</p>
                      <p className="text-[10px] text-white/60">Posts</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold">8.4K</p>
                      <p className="text-[10px] text-white/60">Followers</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold">1</p>
                      <p className="text-[10px] text-white/60">Following</p>
                    </div>
                  </div>
                </div>

                {/* Bio + Link in Bio */}
                <div className="mt-3 px-1 text-[11px] leading-snug">
                  <p className="font-semibold text-white">{brandTitle}</p>
                  <p className="mt-0.5 text-white/75">{instaBio}</p>
                  <a
                    href={orderHref}
                    className="mt-2 flex items-center justify-between rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-[10px] font-medium text-white transition-colors hover:bg-white/15"
                  >
                    <span className="truncate">
                      {brandHandle.replace(/^@/, "") || "brand"}.com
                    </span>
                    <FiExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {/* Highlights */}
                <div className="mt-3 flex gap-2.5 px-1">
                  {["New", "Reviews", "Web"].map((highlight) => (
                    <div key={highlight} className="flex flex-col items-center gap-1">
                      <div className="h-10 w-10 rounded-full border border-white/20 bg-white/5" />
                      <span className="text-[9px] text-white/70">{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Mini Grid */}
                <div className="mt-3 grid grid-cols-3 gap-1">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-sm bg-white/10"
                      style={
                        i === 1
                          ? {
                              background:
                                "linear-gradient(135deg, color-mix(in oklch, var(--color-primary) 55%, black), color-mix(in oklch, var(--color-accent) 55%, black))",
                            }
                          : undefined
                      }
                    />
                  ))}
                </div>
              </div>
            )}

            {/* 2. Mobile Website View Mockup */}
            {(previewMode === "split" || previewMode === "website") && (
              <div className="w-full max-w-[300px] rounded-[2.25rem] border-[6px] border-[var(--color-surface-hover)] bg-[var(--color-surface)] p-3.5 text-[var(--color-text)] shadow-2xl ring-1 ring-[var(--color-border-accent)]">
                {/* Browser Bar */}
                <div className="flex items-center justify-between rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1 text-[10px] text-[var(--color-text-muted)]">
                  <span className="truncate">
                    https://{(brandHandle.replace(/^@/, "") || "brand")}.com
                  </span>
                  <span className="font-semibold text-[var(--color-primary)]">
                    WEB
                  </span>
                </div>

                {/* Website Hero Card */}
                <div
                  className="mt-3 rounded-2xl p-4 text-white"
                  style={{
                    background:
                      "linear-gradient(145deg, var(--color-primary), var(--color-accent))",
                  }}
                >
                  <p className="text-[10px] font-semibold tracking-wider text-white/80 uppercase">
                    {brandTitle}
                  </p>
                  <h4 className="mt-1.5 text-base leading-snug font-bold">
                    {webHeadline}
                  </h4>
                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-white/85">
                    {instaBio}
                  </p>
                  <a
                    href={orderHref}
                    className="mt-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-neutral-950"
                  >
                    <span>{webCta}</span>
                    <FiExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                {/* Structured Catalog / Sections Preview */}
                <div className="mt-3 space-y-2">
                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 p-2.5">
                    <p className="text-[11px] font-semibold">
                      {t("websitePreview.catalogTitle")}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--color-text-muted)]">
                      {t("websitePreview.catalogDesc")}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 p-2.5">
                    <p className="text-[11px] font-semibold">
                      {t("websitePreview.trustTitle")}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--color-text-muted)]">
                      {t("websitePreview.trustDesc")}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}