export interface WebsiteShowcaseItem {
  id: string;
  title: string;
  category?: "personal" | "editorial" | "business";
  /** Desktop screenshot path in /public/showcases/... */
  imageUrl?: string;
  /** Full-page mobile screenshot path in /public/showcases/mobile/... */
  mobileImageUrl?: string;
  /** Optional theme tag for dark/light variants */
  themeVariant?: "dark" | "light";
}

export const DEFAULT_SHOWCASE: WebsiteShowcaseItem[] = [
  // {
  //   id: "custom-websites-dark",
  //   title: "Custom Web Builds",
  //   category: "business",
  //   imageUrl: "/showcases/desktop/custom-websites-dark.jpg",
  //   mobileImageUrl: "/showcases/mobile/custom-websites-dark.PNG",
  //   themeVariant: "dark",
  // },
  {
    id: "anush-portfolio-dark",
    title: "Anush UI — Dark Edition",
    category: "personal",
    imageUrl: "/images/showcases/desktop/anush-portfolio-dark.png",
    mobileImageUrl: "/images/showcases/mobile/anush-portfolio-dark.PNG",
    themeVariant: "dark",
  },
  {
    id: "anush-portfolio-light",
    title: "Anush UI — Light Edition",
    category: "personal",
    imageUrl: "/images/showcases/desktop/anush-portfolio-light.png",
    mobileImageUrl: "/images/showcases/mobile/anush-portfolio-light.PNG",
    themeVariant: "light",
  },
  {
    id: "care-diagnostics",
    title: "24/7 Care Diagnostics",
    category: "business",
    imageUrl: "/images/showcases/desktop/care-diagnostics.png",
    mobileImageUrl: "/images/showcases/mobile/care-diagnostics.PNG",
    themeVariant: "light",
  },
  {
    id: "the-magazine-news",
    title: "The Magazine International News",
    category: "editorial",
    imageUrl: "/images/showcases/desktop/magazine.png",
    mobileImageUrl: "/images/showcases/mobile/magazine.png",
    themeVariant: "light",
  },
];