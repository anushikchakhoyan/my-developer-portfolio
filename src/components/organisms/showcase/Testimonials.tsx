"use client";

import React, { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { TESTIMONIALS_DATA } from "@/config/data";
import { useTranslations } from "next-intl";


export const Testimonials: React.FC = () => {
        const t = useTranslations("showcase.testimonials");
    
    const [index, setIndex] = useState(0);
    const current = TESTIMONIALS_DATA[index];

    return (
        <div className="max-w-5xl w-full">
            <header className="mb-10 text-left">
                <span className="font-serif text-3xl text-(--color-primary) mr-2">04.</span>
                <h2 className="text-3xl md:text-4xl font-serif inline-block text-(--color-text)">
                    {t("title")}
                </h2>
                <p className="text-md text-(--color-text-muted) mt-1">
                    {t("subtitle")}
                </p>
            </header>
            <div className="rounded-lg border border-(--color-border) bg-(--color-surface) p-8 md:p-10 max-w-5xl mx-auto w-full">
                <div className="flex justify-between items-center mb-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-xs tracking-wider font-bold text-(--color-accent) bg-[oklch(0.78_0.15_var(--accent-hue)/0.16)] border border-[oklch(0.78_0.15_var(--accent-hue)/0.45)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-(--color-accent)" />
                        {current.role}
                    </div>
                    <span className="font-mono text-xs text-(--color-text-dim)">
                        0{index + 1} / 0{TESTIMONIALS_DATA.length}
                    </span>
                </div>

                <div className="space-y-3.5 mb-8 text-(--color-text) font-light text-sm md:text-base leading-relaxed">
                    {current.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                    ))}
                </div>

                <div className="flex justify-between items-center flex-wrap gap-4 pt-4 border-t border-(--color-border)">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-(--color-surface-hover) border border-(--color-border) text-(--color-primary) font-bold flex items-center justify-center font-mono text-sm">
                            {current.avatar}
                        </div>
                        <div>
                            <a
                                href={current.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-sm md:text-base text-(--color-text) hover:text-(--color-primary) inline-flex items-center gap-1 transition-colors"
                            >
                                {current.author}
                                <FiArrowUpRight size={14} />
                            </a>
                            <div className="text-xs text-(--color-text-muted) font-mono">
                                {current.title}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        {TESTIMONIALS_DATA.map((_, dotIdx) => (
                            <button
                                key={dotIdx}
                                onClick={() => setIndex(dotIdx)}
                                className={`h-2.5 rounded-full transition-all cursor-pointer ${dotIdx === index
                                    ? "w-6 bg-(--color-primary)"
                                    : "w-2.5 bg-(--color-border) hover:bg-(--color-text-muted)"
                                    }`}
                                aria-label={`Go to slide ${dotIdx + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>

    );
};