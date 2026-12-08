"use client";

import { useTranslations } from "next-intl";
import { FiStar } from "react-icons/fi";
import clsx from "clsx";

import { CustomWebsitesTestimonialsProps, DEFAULT_PHOTOS, MOSAIC_COLUMNS, TestimonialPhoto, TestimonialReview } from "@/data/testimonials";

const REVIEW_KEYS = ["landingClient", "weddingCouple", "portfolioClient"] as const;

function PhotoTile({
  photo,
  index,
  className,
}: {
  photo: TestimonialPhoto;
  index: number;
  className?: string;
}) {
  const gradientStyle =
    index % 2 === 0
      ? "linear-gradient(145deg, var(--color-surface-hover), color-mix(in oklch, var(--color-primary) 16%, var(--color-surface)))"
      : "linear-gradient(145deg, var(--color-surface-hover), color-mix(in oklch, var(--color-accent) 16%, var(--color-surface)))";

  return (
    <div
      className={clsx(
        "group relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-border-accent)] hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none",
        className
      )}
    >
      {photo.imageUrl ? (
        <>
          <img
            src={photo.imageUrl}
            alt={photo.alt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
          />
          <span className="pointer-events-none absolute right-2.5 bottom-2 left-2.5 truncate text-[10px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none">
            {photo.alt}
          </span>
        </>
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-end p-3"
          style={{ background: gradientStyle }}
        >
          <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/70 px-2 py-0.5 text-[10px] text-[var(--color-text-muted)] backdrop-blur-xs">
            0{index + 1}
          </span>
        </div>
      )}
    </div>
  );
}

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

export default function CustomWebsitesTestimonials({
  photos = DEFAULT_PHOTOS,
  reviews,
}: CustomWebsitesTestimonialsProps) {
  const t = useTranslations("CustomWebsites.testimonials");

  const resolvedReviews: TestimonialReview[] =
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
        <div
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
        </div>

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