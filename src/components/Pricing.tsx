"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLocale } from "@/i18n/LocaleProvider";
import { Reveal } from "./Reveal";
import { SectionShell } from "./SectionShell";

export function Pricing() {
  const { t } = useLocale();
  const reduce = useReducedMotion();

  return (
    <SectionShell id="pricing" chrome="pricing" className="py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <h2 className="font-[family-name:var(--font-archivo)] text-3xl font-semibold tracking-tight text-ink md:text-5xl">
            {t.pricing.title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-muted">{t.pricing.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {t.pricing.packages.map((pkg, i) => (
            <motion.article
              key={pkg.title}
              className="glass-card rounded-[1.5rem] p-6 sm:rounded-[1.75rem] sm:p-8 md:p-10"
              initial={reduce ? false : { opacity: 0, y: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              whileHover={reduce ? undefined : { y: -4 }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {pkg.tag}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-archivo)] text-2xl text-ink md:text-3xl">
                {pkg.title}
              </h3>
              <p className="mt-4 font-[family-name:var(--font-archivo)] text-3xl font-semibold text-ink sm:text-4xl md:text-5xl">
                {pkg.price}
              </p>
              <ul className="mt-6 space-y-2">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm text-muted">
                    <span className="text-ink">—</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 overflow-visible rounded-[1.75rem] border border-white/10">
          {t.pricing.items.map((item, i) => (
            <motion.div
              key={item.name}
              className="flex flex-col items-start justify-between gap-1 border-b border-white/10 px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-5 md:px-8"
              initial={reduce ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
            >
              <span className="text-sm text-ink md:text-base">{item.name}</span>
              <span className="shrink-0 font-mono text-sm text-primary-bright md:text-base">
                {item.price}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
