"use client";

import { useTranslations } from "next-intl";
import { Package } from "@/config/data";
import { BsArrowDownRight, BsCheck2 } from "react-icons/bs";
import clsx from "clsx";

interface PackageProps {
    pkg: Package;
    isSelected: boolean;
    onSelect: (pkg: Package) => void;
    formTargetId?: string;
}

export default function PackageItem({
    pkg,
    isSelected,
    onSelect,
    formTargetId = "contact",
}: PackageProps) {
    const t = useTranslations("projectRequest.packages");
    const slug = pkg.slug;

    const title = t(`${slug}.title`);
    const subtitle = t(`${slug}.subtitle`);
    const price = t(`${slug}.price`);
    const turnaround = t(`${slug}.turnaround`);
    const badge = t(`${slug}.badge`);
    const ctaLabel = t(`${slug}.ctaLabel`);
    const selectedLabel = t(`${slug}.selectedLabel`);
    const includedTitle = t(`${slug}.includedTitle`);
    const features = t.raw(`${slug}.features`) as string[];

    const handleSelect = () => {
        onSelect(pkg);

        if (formTargetId) {
            const formEl = document.getElementById(formTargetId);
            if (formEl) {
                formEl.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }
    };

    return (
        <section
            id="packages"
            onClick={handleSelect}
            role="button"
            tabIndex={0}
            aria-pressed={isSelected}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect();
                }
            }}
            className={clsx(
                "gradient-border-hover group flex flex-col justify-between rounded-lg border p-6 transition-all duration-200 cursor-pointer",
                isSelected
                    ? "-translate-y-1 border-(--color-primary) bg-(--color-surface-hover) shadow-md"
                    : "border-(--color-border) bg-(--color-surface) hover:-translate-y-1 hover:border-(--color-primary) hover:bg-(--color-surface-hover)"
            )}
        >
            <div>
                {/* Top Meta Row: Tag / Badge + Price & Turnaround Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[0.68rem] uppercase tracking-wider text-(--color-text-dim)">
                        {badge || pkg.slug}
                    </span>
                    <div className="flex items-center gap-1.5">
                        {price && (
                            <span className="font-mono text-[0.68rem] font-semibold px-2 py-0.5 rounded border border-(--color-border) bg-(--color-surface) text-(--color-text)">
                                {price}
                            </span>
                        )}
                        <span className="font-mono text-[0.68rem] px-2 py-0.5 rounded bg-[oklch(0.78_0.15_var(--accent-hue)/0.14)] text-(--color-accent)">
                            {turnaround}
                        </span>
                    </div>
                </div>

                {/* Icon + Title */}
                <div className="flex items-center gap-2.5 mb-2.5">
                    <h3 className="font-serif text-xl text-(--color-text)">
                        {title}
                    </h3>
                </div>

                <p className="text-xs text-(--color-text-muted) leading-relaxed mb-5">
                    {subtitle}
                </p>

                {/* What's Included List */}
                <div className="border-t border-(--color-border) pt-4 mb-6">
                    <div className="font-mono text-[0.66rem] uppercase tracking-wider text-(--color-text-dim) mb-2.5">
                        {includedTitle}
                    </div>
                    <ul className="space-y-2">
                        {features.map((item) => (
                            <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-(--color-text-muted) leading-snug"
                            >
                                <BsCheck2
                                    size={14}
                                    className="text-(--color-primary) shrink-0 mt-0.5"
                                />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            {/* Footer CTA */}
            <div className="flex items-center justify-between pt-3 border-t border-(--color-border)/60 text-xs font-mono uppercase tracking-wider text-(--color-primary)">
                <span>{isSelected ? selectedLabel : ctaLabel}</span>
                <BsArrowDownRight
                    size={14}
                    className={clsx(
                        "transition-transform duration-200",
                        isSelected
                            ? "translate-x-0.5 translate-y-0.5"
                            : "group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    )}
                />
            </div>
        </section>
    );
}