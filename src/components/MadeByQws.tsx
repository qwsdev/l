"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLocale } from "@/i18n/LocaleProvider";

export function MadeByQws() {
  const { locale } = useLocale();
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="border-t border-white/10 bg-bg py-8"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto flex max-w-7xl justify-center px-4">
        <a
          href="https://qwsdev.ru"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-surface/60 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.22em] text-muted backdrop-blur-sm transition-colors duration-300 hover:border-white/25 hover:text-ink"
        >
          <span className="h-1 w-1 rounded-full bg-ink transition-transform duration-300 group-hover:scale-150" />
          {locale === "ru" ? "сделал qws" : "made by qws"}
        </a>
      </div>
    </motion.div>
  );
}
