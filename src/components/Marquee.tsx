"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLocale } from "@/i18n/LocaleProvider";

export function Marquee() {
  const { t } = useLocale();
  const reduce = useReducedMotion();
  const doubled = [...t.marquee, ...t.marquee];

  if (reduce) {
    return (
      <div className="border-y border-border bg-surface py-4">
        <p className="text-center text-sm text-muted">{t.marquee.join(" · ")}</p>
      </div>
    );
  }

  return (
    <motion.section
      className="relative overflow-hidden border-y border-white/10 bg-surface/60 py-5 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-bg to-transparent" />
      <motion.div
        className="flex w-max gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 32, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <motion.span
            key={`${item}-${i}`}
            className="font-[family-name:var(--font-archivo)] text-sm uppercase tracking-[0.28em] text-muted"
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{
              duration: 3,
              delay: (i % t.marquee.length) * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {item}
          </motion.span>
        ))}
      </motion.div>
    </motion.section>
  );
}
