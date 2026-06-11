"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { asset } from "@/lib/asset";

const letters = [
  { src: asset("/loader/Q.png"), delay: 0, scale: 1.1 },
  { src: asset("/loader/W.png"), delay: 0.18, scale: 1.28 },
  { src: asset("/loader/S.png"), delay: 0.36, scale: 0.88 },
];

export function LoadingScreen({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [loading, setLoading] = useState(!reduce);

  useEffect(() => {
    if (reduce) return;
    const timer = setTimeout(() => setLoading(false), 2600);
    return () => clearTimeout(timer);
  }, [reduce]);

  if (reduce) return <>{children}</>;

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[200] flex items-center justify-center bg-bg"
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-1 sm:gap-3">
              {letters.map((letter, i) => (
                <motion.div
                  key={letter.src}
                  className="flex h-[clamp(3.5rem,14vw,7rem)] w-[clamp(3.5rem,14vw,7rem)] items-center justify-center bg-transparent"
                  initial={{ opacity: 0, y: 80, scale: 0.4, rotate: -12, filter: "blur(12px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 0, filter: "blur(0px)" }}
                  transition={{
                    delay: letter.delay,
                    duration: 0.75,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <motion.div
                    className="bg-transparent"
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      delay: 0.9 + i * 0.1,
                      duration: 1.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <img
                      src={letter.src}
                      alt=""
                      className="loader-letter h-full w-full object-contain object-center"
                      style={{ transform: `scale(${letter.scale})` }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: loading ? 0 : 0.15 }}
      >
        {children}
      </motion.div>
    </>
  );
}
