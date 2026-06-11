"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { chromeBlobs } from "@/data/decor";

const corners = [
  { src: chromeBlobs.accent2, className: "-left-6 -top-6", size: 72, rotate: -15, delay: 0 },
  { src: chromeBlobs.accent1, className: "-right-5 -top-4", size: 64, rotate: 12, delay: 0.2 },
  { src: chromeBlobs.accent4, className: "-bottom-5 -left-4", size: 68, rotate: 8, delay: 0.35 },
  { src: chromeBlobs.blob3, className: "-bottom-6 -right-6", size: 76, rotate: -10, delay: 0.5 },
] as const;

export function CornerChrome() {
  const reduce = useReducedMotion();

  return (
    <>
      {corners.map((item, i) => (
        <motion.div
          key={i}
          className={`pointer-events-none absolute z-20 ${item.className}`}
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: item.delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <motion.div
            animate={
              reduce
                ? undefined
                : { y: [0, -8, 0], rotate: [item.rotate, item.rotate + 5, item.rotate] }
            }
            transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src={item.src}
              alt=""
              width={item.size}
              height={item.size}
              className="chrome-glow h-auto w-full object-contain"
              style={{ width: item.size, height: item.size }}
            />
          </motion.div>
        </motion.div>
      ))}
    </>
  );
}
