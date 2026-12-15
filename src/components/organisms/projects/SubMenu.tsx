"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import clsx from "clsx";

export type RequestSubMenuKey =
  | "overview"
  | "whoWeAre"
  | "devices"
  | "howToOrder"
  | "packages"
  | "contact";

export interface RequestSubMenuItem {
  id: string;
  key: RequestSubMenuKey;
  href: string;
}

export const REQUEST_WEBSITE_SUBMENU_ITEMS: RequestSubMenuItem[] = [
  { id: "overview", key: "overview", href: "#overview" },
  { id: "who-we-are", key: "whoWeAre", href: "#who-we-are" },
  { id: "devices", key: "devices", href: "#devices" },
  { id: "how-to-order", key: "howToOrder", href: "#how-to-order" },
   { id: "packages", key: "packages", href: "#packages" },
  { id: "contact", key: "contact", href: "#contact" },
];

/**
 * Returns the exact `projectRequest.subMenu` items paired with localized labels
 * so other components (mobile menus, quick links, headers) use identical wording.
 */
export function useSubMenuItems(items: RequestSubMenuItem[] = REQUEST_WEBSITE_SUBMENU_ITEMS) {
  const t = useTranslations("projectRequest.subMenu");

  return useMemo(
    () =>
      items.map((item, index) => ({
        ...item,
        code: `0${index + 1}`,
        label: t(item.key),
      })),
    [items, t]
  );
}

interface RequestWebsiteSubNavProps {
  items?: RequestSubMenuItem[];
  /** Offset in pixels to account for fixed TopNav (64px) + fixed sub-bar (~52px) */
  scrollOffsetPx?: number;
  className?: string;
}

export function scrollToSubMenuSection(id: string, scrollOffsetPx = 120) {
  const target = document.getElementById(id);
  if (!target) return false;

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const top = target.getBoundingClientRect().top + window.scrollY - scrollOffsetPx;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });

  window.history.replaceState(null, "", `#${id}`);
  return true;
}

export default function RequestWebsiteSubNav({
  items = REQUEST_WEBSITE_SUBMENU_ITEMS,
  scrollOffsetPx = 120,
  className,
}: RequestWebsiteSubNavProps) {
  const t = useTranslations("projectRequest.subMenu");
  const navItems = useSubMenuItems(items);
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: `-${scrollOffsetPx}px 0px -55% 0px`,
        threshold: [0.1, 0.35],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items, scrollOffsetPx]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const scrolled = scrollToSubMenuSection(id, scrollOffsetPx);
    if (scrolled) {
      e.preventDefault();
      setActiveId(id);
    }
  };

  return (
    <>
      <div
        role="navigation"
        aria-label={t("ariaLabel")}
        className={clsx(
          "fixed top-16 right-0 left-0 z-40 h-[52px] w-full border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 shadow-xs backdrop-blur-md",
          className
        )}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center gap-1.5 overflow-x-auto px-4 sm:px-6 lg:justify-center lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {navItems.map((item) => {
            const isActive = activeId === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={clsx(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all duration-200 sm:text-xs",
                  isActive
                    ? "border-[var(--color-border-accent)] bg-[var(--color-surface-hover)] font-medium text-[var(--color-primary)] shadow-2xs"
                    : "border-transparent bg-[var(--color-surface)]/70 text-[var(--color-text-muted)] hover:border-[var(--color-border)] hover:text-[var(--color-text)]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={clsx(
                    "text-[10px]",
                    isActive
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--color-text-dim)]"
                  )}
                >
                  {item.code}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Spacer so page content starts cleanly below the fixed sub-menu */}
      <div aria-hidden="true" className="h-[52px] w-full" />
    </>
  );
}