"use client";

import React from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/primitives/Button";

export const Hero: React.FC = () => {
    const t = useTranslations("showcase.hero");

    return (
        <div className="max-w-5xl">
            <span className="font-mono text-sm tracking-[3px] text-(--color-accent) font-semibold mb-4 block">
                {t("eyebrow")}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif text-(--color-text) mb-6 tracking-tight">
                {t("titleLine1")} <br /> {t("titleLine2")}
            </h1>
            <p className="text-base md:text-lg text-(--color-text-muted) mb-8 leading-relaxed max-w-3xl mx-auto">
                {t("subtitle")}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
                <Link href="#contact">
                    <Button variant="primary">
                        {t("primaryCta")}
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default Hero;