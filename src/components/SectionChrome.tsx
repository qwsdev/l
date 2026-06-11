"use client";

import { sectionBlobs } from "@/data/decor";
import { ChromeBlob } from "./ChromeBlob";

export function SectionChrome({ section }: { section: keyof typeof sectionBlobs }) {
  const blobs = sectionBlobs[section];
  if (!blobs?.length) return null;

  return (
    <div
      className="pointer-events-none absolute -inset-x-12 -inset-y-20 overflow-visible"
      aria-hidden="true"
    >
      {blobs.map((blob, i) => (
        <ChromeBlob key={`${section}-${i}`} {...blob} />
      ))}
    </div>
  );
}
