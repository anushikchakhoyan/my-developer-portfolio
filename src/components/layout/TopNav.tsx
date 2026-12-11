"use client";

import React, { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { toast } from "sonner";
import clsx from "clsx";

import { BsMoonStarsFill } from "react-icons/bs";
import { AiFillSun } from "react-icons/ai";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { BsArrowUpRight } from "react-icons/bs";

import { Button } from "../primitives/Button";
import { LanguageSwitcher } from "../primitives/LanguageSwitcher";
import { siteConfig } from "@/config/site";

type ThemeMode = "dark" | "light";

const PAGE_LINKS = [
    { key: "showcase" as const, href: "/" },
    { key: "projectRequest" as const, href: "/project-request" },
];

export const TopNav: React.FC = () => {
    const pathname = usePathname();
    const t = useTranslations("nav");
    const [theme, setTheme] = useState<ThemeMode>("dark");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isProjectRequestRoute =
        pathname === "/project-request" || pathname.startsWith("/project-request/");

    // Sync theme once on mount from localStorage or current DOM attribute
    useEffect(() => {
        const saved = localStorage.getItem("theme") as ThemeMode | null;
        const attr = document.documentElement.getAttribute("data-theme") as ThemeMode | null;
        const initial: ThemeMode = saved === "light" || saved === "dark" ? saved : attr ?? "dark";
        setTheme(initial);
        document.documentElement.setAttribute("data-theme", initial);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    // Escape key & body scroll lock when mobile menu is open
    useEffect(() => {
        if (!mobileMenuOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMobileMenuOpen(false);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [mobileMenuOpen]);

    const toggleTheme = () => {
        const next: ThemeMode = theme === "dark" ? "light" : "dark";
        setTheme(next);
        localStorage.setItem("theme", next);
        document.documentElement.setAttribute("data-theme", next);
    };

    const handleDownloadCv = () => {
        setMobileMenuOpen(false);
        toast("CV requested — Opening direct email draft...", {
            duration: 3500,
        });
        window.location.href = `mailto:${siteConfig.email}?subject=Request%20for%20Anush%20Chakhoyan%20CV&body=Hi%20Anush,%0A%0APlease%20share%20your%20latest%20CV.`;
    };

    const isRouteActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

    const themeIcon =
        theme === "dark" ? <BsMoonStarsFill size={17} /> : <AiFillSun size={18} />;

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between gap-3 border-b border-(--color-border) bg-[oklch(from_var(--color-bg)_l_c_h/0.85)] px-4 backdrop-blur-md sm:px-6 lg:px-12 xl:px-16">
                <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="shrink-0 whitespace-nowrap font-serif text-lg text-(--color-text) transition-colors hover:text-(--color-primary) sm:text-xl xl:text-2xl"
                >
                    Anush.
                </Link>

                {/* Desktop & Tablet Navigation */}
                <div className="hidden shrink-0 items-center gap-2 md:flex lg:gap-3">
                    <nav
                        aria-label="Primary page navigation"
                        className="flex shrink-0 items-center rounded-lg border border-(--color-border) bg-(--color-surface) p-0.5"
                    >
                        {PAGE_LINKS.map((item) => {
                            const isActive = isRouteActive(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={isActive ? "page" : undefined}
                                    className={clsx(
                                        "shrink-0 whitespace-nowrap rounded-md px-2.5 py-1.5 font-mono text-[0.7rem] transition-colors lg:px-3 lg:text-[0.72rem]",
                                        isActive
                                            ? "bg-[oklch(0.78_0.15_var(--accent-hue)/0.14)] font-medium text-(--color-primary)"
                                            : "text-(--color-text-muted) hover:text-(--color-text)"
                                    )}
                                >
                                    {t(item.key)}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="shrink-0">
                        <LanguageSwitcher />
                    </div>

                    {!isProjectRequestRoute && (
                        <Button
                            size="sm"
                            icon={<FiDownload size={14} />}
                            aria-label={t("downloadCv")}
                            onClick={handleDownloadCv}
                            className="shrink-0 whitespace-nowrap"
                        >
                            <span className="hidden lg:inline">{t("downloadCv")}</span>
                        </Button>
                    )}

                    <Button
                        iconOnly
                        filled
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="shrink-0"
                        icon={themeIcon}
                    />
                </div>

                {/* Mobile Controls (< md): Theme Toggle + Burger Button */}
                <div className="flex shrink-0 items-center gap-2 md:hidden">
                    <Button
                        iconOnly
                        filled
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="shrink-0"
                        icon={themeIcon}
                    />

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-expanded={mobileMenuOpen}
                        aria-controls="mobile-nav-drawer"
                        aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-(--color-border) bg-(--color-surface) text-(--color-text) transition-colors hover:border-(--color-primary) hover:text-(--color-primary)"
                    >
                        {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                    </button>
                </div>
            </header>

            {/* Mobile Backdrop & Slide-Down Menu */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-40 md:hidden">
                    <div
                        onClick={() => setMobileMenuOpen(false)}
                        aria-hidden="true"
                        className="fixed inset-0 bg-black/45 backdrop-blur-xs"
                    />

                    <nav
                        id="mobile-nav-drawer"
                        aria-label="Mobile navigation"
                        className="fixed top-16 right-0 left-0 flex max-h-[calc(100dvh-4rem)] flex-col gap-5 overflow-y-auto border-b border-(--color-border) bg-(--color-surface) px-4 py-5 shadow-xl sm:px-6"
                    >
                        <div className="space-y-2">
                            <div className="px-1 font-mono text-[0.68rem] tracking-wider text-(--color-text-dim) uppercase">
                                {t("mobilePagesLabel")}
                            </div>
                            <div className="flex flex-col gap-1.5">
                                {PAGE_LINKS.map((item) => {
                                    const isActive = isRouteActive(item.href);

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            aria-current={isActive ? "page" : undefined}
                                            className={clsx(
                                                "flex items-center justify-between rounded-lg border px-3.5 py-3 font-mono text-xs transition-colors",
                                                isActive
                                                    ? "border-(--color-primary) bg-[oklch(0.78_0.15_var(--accent-hue)/0.14)] font-medium text-(--color-primary)"
                                                    : "border-(--color-border) bg-(--color-surface-hover)/50 text-(--color-text-muted) hover:text-(--color-text)"
                                            )}
                                        >
                                            <span>{t(item.key)}</span>
                                            <BsArrowUpRight size={13} />
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--color-border) pt-3">
                            <LanguageSwitcher />
                            {!isProjectRequestRoute && (
                                <Button
                                    size="sm"
                                    icon={<FiDownload size={15} />}
                                    aria-label={t("downloadCv")}
                                    onClick={handleDownloadCv}
                                    className="whitespace-nowrap"
                                >
                                    {t("downloadCv")}
                                </Button>
                            )}
                        </div>
                    </nav>
                </div>
            )}
        </>
    );
};

export default TopNav;