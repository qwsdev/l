import { asset } from "@/lib/asset";

export const logoImages: Record<string, string> = {
  starfall: asset("/projects/starfall.jpg"),
  lockcup: asset("/projects/lockcup.png"),
  rise: asset("/projects/rise.jpg"),
};

export const heroPhotos = [
  asset("/hero/hero-1.png"),
  asset("/hero/hero-2.png"),
  asset("/hero/hero-3.png"),
] as const;

export const aboutPhoto = asset("/about/qws.png");
