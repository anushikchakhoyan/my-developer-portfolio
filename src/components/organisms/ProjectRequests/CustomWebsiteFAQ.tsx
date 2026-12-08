"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { FiChevronDown } from "react-icons/fi";
import clsx from "clsx";

const FAQ_KEYS = [
  "websiteTypes",
  "turnaround",
  "choosingPackage",
  "mobileResponsive",
  "socialLinks",
  "weddingFeatures",
] as const;

type FaqKey = (typeof FAQ_KEYS)[number];

interface CustomWebsitesFaqProps {
  defaultOpenIndex?: number | null;
}

export default function CustomWebsitesFaq({
  defaultOpenIndex = 0,
}: CustomWebsitesFaqProps) {
  const t = useTranslations("CustomWebsites.faq");
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const renderAnswer = (key: FaqKey) => {
    const strongTag = {
      strong: (chunks: React.ReactNode) => (
        <strong className="font-semibold text-[var(--color-text)]">
          {chunks}
        </strong>
      ),
    };

    if (key === "turnaround") {
      return (
        <ul className="list-disc space-y-1.5 pl-5">
          <li>{t.rich("items.turnaround.landing", strongTag)}</li>
          <li>{t.rich("items.turnaround.wedding", strongTag)}</li>
          <li>{t.rich("items.turnaround.portfolio", strongTag)}</li>
        </ul>
      );
    }

    if (key === "websiteTypes") {
      return t.rich("items.websiteTypes.answer", strongTag);
    }

    return t(`items.${key}.answer`);
  };

  return (
    <section
      id="faq"
      aria-labelledby="custom-websites-faq-title"
      className="py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xl font-semibold text-[var(--color-primary)] sm:text-2xl">
              {t("index")}
            </span>
            <h2
              id="custom-websites-faq-title"
              className="text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl"
            >
              {t("title")}
            </h2>
          </div>
          <p className="mt-2 text-sm text-[var(--color-text-muted)] sm:text-base">
            {t("subtitle")}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_KEYS.map((key, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${key}`;
            const buttonId = `faq-button-${key}`;

            return (
              <div
                key={key}
                className={clsx(
                  "gradient-border-hover rounded-[var(--radius-md)] border bg-[var(--color-surface)] transition-colors duration-200",
                  isOpen
                    ? "border-[var(--color-border-accent)]"
                    : "border-[var(--color-border)]"
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="text-sm font-semibold text-[var(--color-text)] sm:text-base">
                      {t(`items.${key}.question`)}
                    </span>
                    <span
                      className={clsx(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-muted)] transition-transform duration-200",
                        isOpen &&
                          "rotate-180 border-[var(--color-border-accent)] text-[var(--color-primary)]"
                      )}
                    >
                      <FiChevronDown
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={clsx(
                    "grid transition-all duration-200 ease-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[var(--color-border)] px-5 py-4 text-sm leading-relaxed text-[var(--color-text-muted)] sm:px-6">
                      {renderAnswer(key)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}