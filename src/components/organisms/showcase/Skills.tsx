"use client";

import { useTranslations } from "next-intl";

import Marquee from "@/components/primitives/Marquee";
import { SKILL_GROUPS } from "@/config/data";


// Marquee rows: groups 1-3 scroll left, groups 4-6 scroll right.
const ROW_ONE = SKILL_GROUPS.slice(0, 3).flatMap((g) => g.skills);
const ROW_TWO = SKILL_GROUPS.slice(3).flatMap((g) => g.skills);

export const Skills: React.FC = () => {
    const t = useTranslations("showcase.skills");

    return (
        <div className="max-w-5xl w-full">
            <header className="mb-10 text-left">
                <span className="font-serif text-3xl text-(--color-primary) mr-2">06.</span>
                <h2 className="text-3xl md:text-4xl font-serif inline-block text-(--color-text)">
                    {t("title")}
                </h2>
                <p className="text-sm text-(--color-text-muted) mt-1">
                    {t("subtitle")}
                </p>
            </header>
            <div className="mx-auto w-full max-w-5xl space-y-10">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {SKILL_GROUPS.map((group) => (
                        <div
                            key={group.key}
                            className="gradient-border-hover flex flex-col justify-between rounded-lg border border-(--color-border) bg-(--color-surface) p-5"
                        >
                            <div>
                                <span
                                    className="mb-2 block font-mono text-xs font-semibold tracking-wider"
                                    style={{ color: group.color }}
                                >
                                    {t(`groups.${group.key}.step`)}
                                </span>
                                <h3 className="text-base font-bold text-(--color-text)">
                                    {t(`groups.${group.key}.title`)}
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-(--color-text-muted)">
                                    {t(`groups.${group.key}.desc`)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Every skill, scrolling */}
                <div className="w-full" aria-label={t("marqueeAriaLabel")}>
                    <Marquee items={ROW_ONE} direction="left" />
                    <Marquee items={ROW_TWO} direction="right" />
                </div>

                {/* Education */}
                <div className="gradient-border-hover flex flex-col gap-2 rounded-lg border border-(--color-border) bg-(--color-surface) p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <span className="mb-2 block font-mono text-xs font-semibold tracking-wider text-(--color-primary)">
                            {t("education.eyebrow")}
                        </span>
                        <h3 className="text-lg font-bold text-(--color-text)">
                            {t("education.degree")}
                        </h3>
                        <p className="mt-1 text-xs text-(--color-text-muted)">
                            {t("education.institution")}
                        </p>
                    </div>
                    <span className="font-mono text-xs text-(--color-text-muted)">
                        {t("education.period")}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Skills;