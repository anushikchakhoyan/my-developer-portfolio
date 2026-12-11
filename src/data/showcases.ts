export type ShowcaseCategory = "landing" | "personal" | "editorial" | "product";

export interface WebsiteShowcaseItem {
  id: string;
  title: string;
  category: ShowcaseCategory;
  imageUrl?: string;
}

export const DEFAULT_SHOWCASE: WebsiteShowcaseItem[] = [
  // {
  //   id: "site-1",
  //   title: "Studio Landing Page",
  //   category: "landing",
  //   imageUrl: "/images/showcase/canvas.png",
  // },
  {
    id: "site-2",
    title: "Personal Developer Site",
    category: "personal",
    imageUrl: "/images/showcase/developer-light.png",
  },
  {
    id: "site-3",
    title: "Editorial Showcase",
    category: "editorial",
    imageUrl: "/images/showcase/magazine.png",
  },
  {
    id: "site-4",
    title: "Personal Folio (Dark)",
    category: "personal",
    imageUrl: "/images/showcase/developer-dark.png",
  },
  {
    id: "site-5",
    title: "Clinic Service Landing",
    category: "landing",
    imageUrl: "/images/showcase/ultrasound.png",
  },
  // {
  //   id: "site-6",
  //   title: "Interactive Brand Page",
  //   category: "product",
  //   imageUrl: "/images/showcase/canvas.png",
  // },
  {
    id: "site-7",
    title: "Personal Dev Showcase",
    category: "personal",
    imageUrl: "/images/showcase/developer-dark.png",
  },
];