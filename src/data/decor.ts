import { asset } from "@/lib/asset";

export const chromeBlobs = {
  hero: asset("/decor/chrome-hero.png"),
  blob1: asset("/decor/chrome-blob-1.png"),
  blob2: asset("/decor/chrome-blob-2.png"),
  blob3: asset("/decor/chrome-blob-3.png"),
  accent1: asset("/decor/chrome-accent-1.png"),
  accent2: asset("/decor/chrome-accent-2.png"),
  accent3: asset("/decor/chrome-accent-3.png"),
  accent4: asset("/decor/chrome-accent-4.png"),
  accent5: asset("/decor/chrome-accent-5.png"),
} as const;

export type BlobPlacement = {
  src: string;
  className: string;
  size: number;
  parallax?: number;
  duration?: number;
  delay?: number;
  rotate?: number;
  floatY?: number;
  floatRotate?: number;
};

export const sectionBlobs: Record<string, BlobPlacement[]> = {
  hero: [
    {
      src: chromeBlobs.accent2,
      className: "-right-12 top-4 md:-right-20 md:top-0",
      size: 300,
      parallax: 0.38,
      duration: 8,
      rotate: 14,
      floatY: 22,
    },
    {
      src: chromeBlobs.accent1,
      className: "-left-16 bottom-4 md:-left-24 md:bottom-16",
      size: 200,
      parallax: -0.24,
      duration: 10,
      delay: 0.5,
      rotate: -12,
      floatY: 16,
    },
    {
      src: chromeBlobs.accent4,
      className: "right-[8%] bottom-[12%] hidden md:block",
      size: 140,
      parallax: 0.18,
      duration: 7,
      delay: 0.8,
      rotate: 20,
      floatY: 12,
    },
  ],
  services: [
    {
      src: chromeBlobs.blob3,
      className: "-right-20 top-1/3 md:-right-28",
      size: 300,
      parallax: 0.28,
      duration: 9,
      rotate: 6,
      floatY: 20,
    },
    {
      src: chromeBlobs.accent3,
      className: "-left-16 bottom-8 hidden lg:block",
      size: 180,
      parallax: -0.16,
      duration: 11,
      delay: 0.3,
      rotate: -8,
    },
  ],
  logos: [
    {
      src: chromeBlobs.blob2,
      className: "-left-28 top-16",
      size: 280,
      parallax: -0.2,
      duration: 10,
      rotate: -14,
      floatY: 18,
    },
    {
      src: chromeBlobs.accent5,
      className: "-right-16 bottom-20 hidden md:block",
      size: 160,
      parallax: 0.14,
      duration: 8,
      delay: 0.4,
    },
  ],
  work: [
    {
      src: chromeBlobs.blob1,
      className: "right-0 -top-20",
      size: 320,
      parallax: 0.32,
      duration: 9,
      rotate: 10,
      floatY: 24,
    },
    {
      src: chromeBlobs.accent4,
      className: "-left-24 bottom-16",
      size: 220,
      parallax: -0.26,
      duration: 11,
      delay: 0.35,
      rotate: -6,
    },
    {
      src: chromeBlobs.accent1,
      className: "right-[6%] bottom-[8%] hidden lg:block",
      size: 120,
      parallax: 0.12,
      duration: 7,
      delay: 0.6,
    },
  ],
  reviews: [
    {
      src: chromeBlobs.accent2,
      className: "-right-16 top-4",
      size: 220,
      parallax: 0.18,
      duration: 8,
      floatY: 14,
    },
    {
      src: chromeBlobs.blob3,
      className: "-left-20 bottom-0 hidden md:block",
      size: 180,
      parallax: -0.14,
      duration: 9,
      delay: 0.3,
    },
  ],
  process: [
    {
      src: chromeBlobs.accent3,
      className: "-left-20 top-1/4",
      size: 260,
      parallax: -0.22,
      duration: 9,
      rotate: -10,
      floatY: 18,
    },
    {
      src: chromeBlobs.accent5,
      className: "-right-12 bottom-12 hidden md:block",
      size: 150,
      parallax: 0.16,
      duration: 7,
      delay: 0.5,
    },
  ],
  pricing: [
    {
      src: chromeBlobs.accent5,
      className: "-right-20 top-1/4",
      size: 240,
      parallax: 0.2,
      duration: 9,
      rotate: 10,
      floatY: 16,
    },
    {
      src: chromeBlobs.blob3,
      className: "-left-16 bottom-8 hidden md:block",
      size: 170,
      parallax: -0.16,
      duration: 8,
      delay: 0.3,
    },
  ],
  contact: [
    {
      src: chromeBlobs.blob1,
      className: "-right-12 -top-24",
      size: 340,
      parallax: 0.3,
      duration: 10,
      rotate: 18,
      floatY: 22,
    },
    {
      src: chromeBlobs.accent1,
      className: "-left-10 bottom-4",
      size: 190,
      parallax: -0.18,
      duration: 8,
      delay: 0.2,
      floatY: 14,
    },
    {
      src: chromeBlobs.blob2,
      className: "right-[10%] bottom-0 hidden lg:block",
      size: 130,
      parallax: 0.1,
      duration: 6,
      delay: 0.7,
    },
  ],
};
