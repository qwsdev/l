"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import type { BlobPlacement } from "@/data/decor";

type ChromeBlobProps = BlobPlacement & {
  scrollY?: MotionValue<number>;
};

export function ChromeBlob({
  src,
  className,
  size,
  parallax = 0.2,
  duration = 8,
  delay = 0,
  rotate = 0,
  floatY = 18,
  floatRotate = 6,
  scrollY: externalScrollY,
}: ChromeBlobProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY: localScrollY } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scrollY = externalScrollY ?? localScrollY;
  const y = useTransform(scrollY, [0, 1000], [0, 1000 * parallax]);

  if (reduce) {
    return (
      <div
        ref={ref}
        className={`pointer-events-none absolute z-0 opacity-50 ${className}`}
        aria-hidden="true"
      >
        <Image src={src} alt="" width={size} height={size} className="chrome-glow h-auto w-full" />
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={`pointer-events-none absolute z-0 ${className}`}
      style={{ y, width: size, height: size }}
      initial={{ opacity: 0, scale: 0.75, rotate: rotate - 20, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, scale: 1, rotate, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <motion.div
        animate={{
          y: [0, -floatY, 0, floatY * 0.75, 0],
          rotate: [
            rotate,
            rotate + floatRotate,
            rotate,
            rotate - floatRotate * 0.7,
            rotate,
          ],
          scale: [1, 1.04, 1, 0.98, 1],
        }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="chrome-glow relative h-full w-full"
      >
        <Image
          src={src}
          alt=""
          fill
          sizes={`${size}px`}
          className="object-contain"
        />
      </motion.div>
    </motion.div>
  );
}
