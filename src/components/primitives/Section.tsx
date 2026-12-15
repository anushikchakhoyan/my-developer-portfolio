import React from "react";
import clsx from "clsx";

export interface ShowcaseSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  /** Use `hero` for top-of-page spacing (`pt-24 pb-16 text-center`), or `slide` for standard sections */
  variant?: "hero" | "slide";
  ariaLabelledBy?: string;
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  id,
  children,
  className,
  variant = "slide",
  ariaLabelledBy,
}) => {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={clsx(
        "flex min-h-screen w-full flex-col items-center justify-center px-6",
        variant === "hero" ? "pt-24 pb-16 text-center" : "py-20",
        className
      )}
    >
      {children}
    </section>
  );
};

export default ShowcaseSection;