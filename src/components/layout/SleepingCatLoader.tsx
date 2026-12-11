"use client";

import React from "react";
import { useTranslations } from "next-intl";
import clsx from "clsx";

interface SleepingCatLoaderProps {
  variant?: "fullscreen" | "section";
  label?: string;
  className?: string;
}

export default function SleepingCatLoader({
  variant = "fullscreen",
  label,
  className,
}: SleepingCatLoaderProps) {
  const t = useTranslations("loading");
  const statusText = label ?? t("status");

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={clsx(
        "relative flex flex-col items-center justify-center bg-[var(--color-bg)] text-[var(--color-text)] select-none",
        variant === "fullscreen"
          ? "fixed inset-0 z-50 min-h-dvh w-full"
          : "min-h-[260px] w-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]/60 py-14",
        className
      )}
    >
      <div className="relative flex flex-col items-center">
        {/* Cat + Rising Zs + Brick Ledge SVG */}
        <svg
          viewBox="0 0 220 150"
          className="h-36 w-52 overflow-visible sm:h-40 sm:w-60"
          aria-hidden="true"
        >
          {/* Floating Zzz Sleep Glyphs */}
          <g className="cat-z-1">
            <text
              x="136"
              y="46"
              fill="var(--color-text-muted)"
              fontSize="12"
              fontWeight="600"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              z
            </text>
          </g>
          <g className="cat-z-2">
            <text
              x="148"
              y="31"
              fill="var(--color-primary)"
              fontSize="15"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              Z
            </text>
          </g>
          <g className="cat-z-3">
            <text
              x="162"
              y="15"
              fill="var(--color-text-muted)"
              fontSize="18"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              Z
            </text>
          </g>

          {/* Swishing Curved Tail (pivots from base of cat body) */}
          <g className="cat-tail-swish" style={{ transformOrigin: "112px 98px" }}>
            <path
              d="M 112 98 C 128 96, 144 99, 152 105 C 156 108, 154 113, 149 112 C 141 110, 128 104, 111 102 Z"
              fill="currentColor"
              className="text-[var(--color-text)]"
            />
          </g>

          {/* Cat Sitting Back & Pointed Ears */}
          <g className="text-[var(--color-text)]">
            {/* Left Ear */}
            <path
              d="M 87 68 L 84 53 L 96 62 Z"
              fill="currentColor"
            />
            {/* Right Ear */}
            <path
              d="M 113 68 L 116 53 L 104 62 Z"
              fill="currentColor"
            />
            {/* Rounded Back & Head Silhouette */}
            <path
              d="M 82 103 C 80 82, 87 64, 100 64 C 113 64, 120 82, 118 103 C 117 106, 83 106, 82 103 Z"
              fill="currentColor"
            />
          </g>

          {/* Subtle Brick Ledge Under Cat */}
          <g
            stroke="var(--color-border)"
            strokeWidth="1.25"
            fill="none"
            opacity="0.9"
          >
            <line x1="54" y1="106" x2="156" y2="106" />
            <line x1="62" y1="114" x2="148" y2="114" />
            <line x1="72" y1="122" x2="138" y2="122" />

            <line x1="78" y1="106" x2="78" y2="114" />
            <line x1="106" y1="106" x2="106" y2="114" />
            <line x1="132" y1="106" x2="132" y2="114" />

            <line x1="90" y1="114" x2="90" y2="122" />
            <line x1="118" y1="114" x2="118" y2="122" />
          </g>
        </svg>

        {/* Loading Caption */}
        <p className="mt-1 text-sm font-medium tracking-wide text-[var(--color-text-muted)]">
          {statusText}
        </p>
      </div>

      <style jsx>{`
        .cat-tail-swish {
          animation: cat-tail-swing 1.8s ease-in-out infinite;
        }

        .cat-z-1 {
          animation: cat-z-float 2.4s ease-out infinite;
          animation-delay: 0s;
        }

        .cat-z-2 {
          animation: cat-z-float 2.4s ease-out infinite;
          animation-delay: 0.8s;
        }

        .cat-z-3 {
          animation: cat-z-float 2.4s ease-out infinite;
          animation-delay: 1.6s;
        }

        @keyframes cat-tail-swing {
          0%,
          100% {
            transform: rotate(-16deg);
          }
          50% {
            transform: rotate(18deg);
          }
        }

        @keyframes cat-z-float {
          0% {
            opacity: 0;
            transform: translate3d(-4px, 6px, 0) scale(0.85);
          }
          25% {
            opacity: 0.9;
          }
          80% {
            opacity: 0.7;
          }
          100% {
            opacity: 0;
            transform: translate3d(6px, -14px, 0) scale(1.08);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cat-tail-swish,
          .cat-z-1,
          .cat-z-2,
          .cat-z-3 {
            animation: none;
            opacity: 0.85;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}