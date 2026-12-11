"use client";

import { useTranslations } from "next-intl";
import { FiStar } from "react-icons/fi";
import clsx from "clsx";

import { FeedbackProps, DEFAULT_PHOTOS, FeedbackReview } from "@/data/feedbacks";

const REVIEW_KEYS = ["landingClient", "weddingCouple", "portfolioClient"] as const;

function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, idx) => {
        const active = idx < rating;
        return (
          <FiStar
            key={idx}
            aria-hidden="true"
            className={clsx(
              "h-3.5 w-3.5 transition-transform duration-200",
              active
                ? "fill-[var(--color-primary)] text-[var(--color-primary)]"
                : "text-[var(--color-text-dim)]"
            )}
          />
        );
      })}
    </div>
  );
}

export default function Feedbacks({
  photos = DEFAULT_PHOTOS,
  reviews,
}: FeedbackProps) {
  const t = useTranslations("CustomWebsites.testimonials");

  const resolvedReviews: FeedbackReview[] =
    reviews ??
    REVIEW_KEYS.map((key) => ({
      id: key,
      quote: t(`items.${key}.quote`),
      author: t(`items.${key}.author`),
      role: t(`items.${key}.role`),
      rating: 5,
      avatarUrl: undefined,
    }));

  return (
    <section
      id="testimonials"
      aria-labelledby="custom-websites-testimonials-title"
      className="relative overflow-hidden border-t border-[var(--color-border)] py-16 md:py-24"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--color-primary-glow) 0%, var(--color-accent-glow) 60%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Staggered Photo Mosaic */}
        {/* <div
          aria-label={t("mosaicAriaLabel")}
          className="mx-auto grid max-w-5xl grid-cols-2 items-center gap-2.5 sm:grid-cols-4 md:grid-cols-8 md:gap-3"
        >
          {MOSAIC_COLUMNS.map((col, colIdx) => {
            const firstPhoto = photos[col.primaryIndex % photos.length];
            const secondPhoto =
              col.secondaryIndex !== undefined
                ? photos[col.secondaryIndex % photos.length]
                : undefined;

            return (
              <div
                key={col.id}
                className={clsx(
                  "flex flex-col gap-2.5",
                  col.offsetClass,
                  colIdx >= 4 && "hidden md:flex"
                )}
              >
                {col.type === "single" ? (
                  <PhotoTile
                    photo={firstPhoto}
                    index={col.primaryIndex}
                    className={col.singleHeightClass}
                  />
                ) : (
                  <>
                    <PhotoTile
                      photo={firstPhoto}
                      index={col.primaryIndex}
                      className="h-24 sm:h-28"
                    />
                    {secondPhoto && (
                      <PhotoTile
                        photo={secondPhoto}
                        index={col.secondaryIndex!}
                        className="h-24 sm:h-28"
                      />
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div> */}

        {/* Centered Pill Badge + Heading */}
        <div className="mx-auto mt-10 max-w-2xl text-center sm:mt-12">
          <div className="inline-flex items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1 text-xs font-medium text-[var(--color-text)] shadow-2xs">
            {t("badge")}
          </div>

          <h2
            id="custom-websites-testimonials-title"
            className="mt-4 text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl"
          >
            {t.rich("title", {
              muted: (chunks) => (
                <span className="block font-semibold text-[var(--color-text-muted)]">
                  {chunks}
                </span>
              ),
            })}
          </h2>
        </div>

        {/* 3-Column Testimonial Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {resolvedReviews.slice(0, 3).map((item) => {
            const initials = item.author
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <article
                key={item.id}
                className="gradient-border-hover flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
              >
                <div>
                  <StarRating rating={item.rating ?? 5} />
                  <blockquote className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[var(--color-border)] pt-4">
                  {item.avatarUrl ? (
                    <img
                      src={item.avatarUrl}
                      alt={item.author}
                      loading="lazy"
                      className="h-9 w-9 shrink-0 rounded-full border border-[var(--color-border)] object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                      }}
                    >
                      {initials}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[var(--color-text)] sm:text-sm">
                      {item.author}
                    </p>
                    <p className="truncate text-xs text-[var(--color-text-dim)]">
                      {item.role}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}