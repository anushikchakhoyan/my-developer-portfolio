export interface TestimonialPhoto {
  id: string;
  alt: string;
  imageUrl?: string;
}

export interface TestimonialReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating?: number;
  avatarUrl?: string;
}

export interface CustomWebsitesTestimonialsProps {
  photos?: TestimonialPhoto[];
  reviews?: TestimonialReview[];
}

/**
 * 8-column staggered mosaic matching the reference layout:
 * Outer edge columns are single tall panels; inner pairs split into two stacked panels.
 */
export const MOSAIC_COLUMNS: {
  id: string;
  type: "single" | "stacked";
  primaryIndex: number;
  secondaryIndex?: number;
  offsetClass: string;
  singleHeightClass?: string;
}[] = [
  {
    id: "col-1",
    type: "single",
    primaryIndex: 0,
    offsetClass: "mt-4",
    singleHeightClass: "h-48 sm:h-56",
  },
  {
    id: "col-2",
    type: "stacked",
    primaryIndex: 1,
    secondaryIndex: 2,
    offsetClass: "-mt-2",
  },
  {
    id: "col-3",
    type: "single",
    primaryIndex: 3,
    offsetClass: "mt-2",
    singleHeightClass: "h-52 sm:h-60",
  },
  {
    id: "col-4",
    type: "single",
    primaryIndex: 4,
    offsetClass: "-mt-4",
    singleHeightClass: "h-56 sm:h-64",
  },
  {
    id: "col-5",
    type: "single",
    primaryIndex: 5,
    offsetClass: "mt-1",
    singleHeightClass: "h-56 sm:h-64",
  },
  {
    id: "col-6",
    type: "single",
    primaryIndex: 6,
    offsetClass: "-mt-3",
    singleHeightClass: "h-52 sm:h-60",
  },
  {
    id: "col-7",
    type: "stacked",
    primaryIndex: 7,
    secondaryIndex: 8,
    offsetClass: "-mt-2",
  },
  {
    id: "col-8",
    type: "single",
    primaryIndex: 9,
    offsetClass: "mt-4",
    singleHeightClass: "h-48 sm:h-56",
  },
];

export const DEFAULT_PHOTOS: TestimonialPhoto[] = [
  {
    id: "p1",
    alt: "Interactive canvas project preview",
    imageUrl: "/images/showcase/canvas.png",
  },
  {
    id: "p2",
    alt: "Light theme developer portfolio",
    imageUrl: "/images/showcase/developer-light.png",
  },
  {
    id: "p3",
    alt: "Editorial magazine layout",
    imageUrl: "/images/showcase/magazine.png",
  },
  {
    id: "p4",
    alt: "Dark theme developer portfolio",
    imageUrl: "/images/showcase/developer-dark.png",
  },
  {
    id: "p5",
    alt: "Medical & clinic web experience",
    imageUrl: "/images/showcase/ultrasound.png",
  },
  {
    id: "p6",
    alt: "Creative canvas showcase",
    imageUrl: "/images/showcase/canvas.png",
  },
  {
    id: "p7",
    alt: "Personal portfolio light layout",
    imageUrl: "/images/showcase/developer-light.png",
  },
  {
    id: "p8",
    alt: "Editorial publication interface",
    imageUrl: "/images/showcase/magazine.png",
  },
  {
    id: "p9",
    alt: "Dark mode engineering showcase",
    imageUrl: "/images/showcase/developer-dark.png",
  },
  {
    id: "p10",
    alt: "Healthcare service landing page",
    imageUrl: "/images/showcase/ultrasound.png",
  },
];
