"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export interface ResponsiveScreenshots {
  desktop: string;
  tablet: string;
  mobile: string;
  websiteName: string;
}

interface ResponsiveDeviceShowcaseProps {
  screenshots?: ResponsiveScreenshots;
  fallbackImageUrl?: string;
  websiteName?: string;
}

function ScreenPreview({ src, alt, emptyLabel }: { src?: string; alt: string; emptyLabel: string }) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className="block h-full w-full object-cover object-top" />;
  }
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 bg-[var(--color-surface)] p-2 text-center text-[clamp(6px,1vw,12px)] text-[var(--color-text-muted)]">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5 text-[var(--color-primary)] sm:h-8 sm:w-8"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01M8 13h8M8 16h5" /></svg>
      <span>{emptyLabel}</span>
    </div>
  );
}

export default function ResponsiveDeviceShowcase({ screenshots, fallbackImageUrl, websiteName }: ResponsiveDeviceShowcaseProps) {
  const t = useTranslations("CustomWebsites.devices");
  const name = screenshots?.websiteName ?? websiteName ?? t("defaultWebsiteName");
  const preview = (device: "desktop" | "tablet" | "mobile") => {
    const src = screenshots?.[device] ?? fallbackImageUrl;
    return <ScreenPreview key={`${device}-${src ?? "empty"}`} src={src} alt={t("previewAlt", { name, device: t(`labels.${device}`) })} emptyLabel={t("emptyPreview")} />;
  };

  return (
    <section id="responsive-showcase" aria-labelledby="responsive-showcase-title" className="relative isolate scroll-mt-24 overflow-hidden bg-[var(--color-bg)] px-4 py-16 text-[var(--color-text)] sm:px-6 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[var(--color-surface)] to-transparent opacity-60" />
      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--color-primary)] uppercase sm:text-xs">{t("eyebrow")}</p>
          <h2 id="responsive-showcase-title" className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.12]">
            <span className="text-[var(--color-text)] [[data-theme=light]_&]:text-black">{t("titleLine1")}</span>{" "}
            <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]">{t("titleLine2")}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-pretty text-[var(--color-text-muted)] sm:text-base">{t("description")}</p>
        </header>

        <div className="relative mx-auto mt-8 aspect-[16/10] w-full max-w-5xl sm:mt-14 sm:aspect-[16/9]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-[12%] top-[18%] bottom-[10%] rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] opacity-10 blur-3xl" />
          <div aria-hidden="true" className="absolute inset-x-[8%] bottom-[3%] h-[6%] rounded-[50%] bg-black/15 blur-xl" />

          <figure className="absolute top-[5%] left-1/2 z-10 m-0 w-[88%] -translate-x-1/2 sm:w-[78%]">
            <div className="relative mx-auto w-[92%] rounded-t-[clamp(5px,1vw,14px)] rounded-b-sm bg-zinc-900 p-[1.4%] pt-[2.8%] shadow-xl ring-1 ring-zinc-500">
              <span aria-hidden="true" className="absolute top-[1.2%] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-zinc-600 sm:h-1 sm:w-1" />
              <div className="aspect-[16/10] overflow-hidden rounded-[clamp(2px,.3vw,5px)] bg-[var(--color-surface)]">{preview("desktop")}</div>
            </div>
            <div aria-hidden="true" className="relative h-[clamp(4px,.85vw,10px)] rounded-b-[50%] bg-gradient-to-b from-zinc-300 to-zinc-500 shadow-lg">
              <span className="absolute top-0 left-[42%] h-[40%] w-[16%] rounded-b-md bg-zinc-400" />
            </div>
            <figcaption className="sr-only">{t("deviceCaption", { name: "MacBook", device: t("labels.desktop") })}</figcaption>
          </figure>

          <figure className="absolute bottom-[5%] left-[1%] z-20 m-0 w-[27%] -rotate-3 sm:bottom-[4%] sm:left-[3%] sm:w-[24%]">
            <div className="relative rounded-[clamp(7px,1.6vw,20px)] bg-zinc-900 p-[4%] pt-[6%] shadow-2xl ring-1 ring-zinc-500">
              <span aria-hidden="true" className="absolute top-[2%] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-zinc-600 sm:h-1 sm:w-1" />
              <div className="aspect-[3/4] overflow-hidden rounded-[clamp(4px,1vw,12px)] bg-[var(--color-surface)]">{preview("tablet")}</div>
            </div>
            <figcaption className="sr-only">{t("deviceCaption", { name: "iPad", device: t("labels.tablet") })}</figcaption>
          </figure>

          <figure className="absolute right-[1%] bottom-[4%] z-30 m-0 w-[17%] rotate-[5deg] sm:right-[4%] sm:bottom-[3%] sm:w-[14%]">
            <div className="relative rounded-[clamp(9px,2.5vw,28px)] bg-zinc-900 p-[5%] shadow-2xl ring-1 ring-zinc-500">
              <div className="aspect-[9/19.5] overflow-hidden rounded-[clamp(7px,2vw,23px)] bg-[var(--color-surface)]">{preview("mobile")}</div>
              <span aria-hidden="true" className="absolute top-[4%] left-[32%] h-[3%] w-[36%] rounded-full bg-zinc-950" />
              <span aria-hidden="true" className="absolute bottom-[3%] left-[32%] h-[2px] w-[36%] rounded-full bg-white shadow-sm" />
            </div>
            <figcaption className="sr-only">{t("deviceCaption", { name: "iPhone", device: t("labels.mobile") })}</figcaption>
          </figure>
        </div>

        <p className="mt-3 text-center text-xs text-[var(--color-text-muted)] sm:mt-5">{t("deviceList")}</p>
        <ul className="mx-auto mt-8 grid max-w-3xl gap-5 sm:mt-10 sm:grid-cols-3 sm:gap-8">
          {(["readable", "navigation", "action"] as const).map((key, index) => (
            <li key={key} className="flex items-start gap-3 sm:block sm:text-center">
              <span aria-hidden="true" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface)] text-xs font-semibold text-[var(--color-primary)] sm:mb-3">0{index + 1}</span>
              <div><h3 className="text-sm font-semibold">{t(`benefits.${key}.title`)}</h3><p className="mt-1 text-xs leading-6 text-[var(--color-text-muted)]">{t(`benefits.${key}.description`)}</p></div>
            </li>
          ))}
        </ul>
        {!screenshots && <p className="mx-auto mt-8 max-w-xl text-center text-[11px] leading-5 text-[var(--color-text-dim)]">{t("previewNote")}</p>}
      </div>
    </section>
  );
}
