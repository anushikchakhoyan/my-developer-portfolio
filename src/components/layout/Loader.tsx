"use client";

import { useTranslations } from "next-intl";

export default function Loader() {
  const t = useTranslations("loading");
 
  return (
    <main className="grid min-h-dvh place-items-center bg-[var(--color-bg)] px-6 text-[var(--color-text)]">
      <div role="status" className="flex flex-col items-center gap-4">
        <div
          aria-hidden="true"
          className="h-9 w-9 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-primary)] motion-reduce:animate-none"
        />

        <p className="text-sm font-medium text-[var(--color-text-muted)]">
          {t("status")}
        </p>
      </div>
    </main>
  );
}