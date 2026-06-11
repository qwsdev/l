"use client";

import { motion, useReducedMotion } from "motion/react";
import { Star } from "@phosphor-icons/react";
import { contacts } from "@/i18n/translations";
import { useLocale } from "@/i18n/LocaleProvider";
import { Reveal } from "./Reveal";
import { SectionShell } from "./SectionShell";

export function Testimonials() {
  const { t } = useLocale();
  const reduce = useReducedMotion();

  return (
    <SectionShell id="reviews" chrome="reviews" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <h2 className="font-[family-name:var(--font-archivo)] text-3xl font-semibold tracking-tight text-ink md:text-5xl">
            {t.reviews.title}
          </h2>
          <p className="mt-4 max-w-[58ch] text-muted">{t.reviews.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {t.reviews.items.map((item, i) => (
            <motion.article
              key={`${item.author}-${i}`}
              className="glass-card flex flex-col rounded-[1.75rem] p-6 md:p-8"
              initial={
                reduce
                  ? false
                  : { opacity: 0, y: 32, x: i % 2 === 0 ? -16 : 16, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                delay: i * 0.12,
                duration: 0.75,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={reduce ? undefined : { y: -6, scale: 1.01 }}
            >
              <div className="flex gap-0.5 text-ink">
                {Array.from({ length: 5 }).map((_, j) => (
                  <motion.span
                    key={j}
                    initial={reduce ? false : { opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 + j * 0.05 }}
                  >
                    <Star size={14} weight="fill" />
                  </motion.span>
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink">
                &ldquo;{item.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-elevated font-mono text-sm text-ink">
                    {item.initial}
                  </span>
                  <span className="text-sm text-muted">{item.author}</span>
                </div>
                <a
                  href={contacts.telegramReviews}
                  target="_blank"
                  rel="noreferrer"
                  className="cursor-pointer text-xs text-primary-bright transition-colors hover:text-ink"
                >
                  {t.reviews.readTelegram}
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
