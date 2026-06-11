"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLocale } from "@/i18n/LocaleProvider";
import { Reveal } from "./Reveal";
import { SectionShell } from "./SectionShell";

export function Process() {
  const { t } = useLocale();
  const reduce = useReducedMotion();

  return (
    <SectionShell id="process" chrome="process" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <h2 className="font-[family-name:var(--font-archivo)] text-3xl font-semibold tracking-tight text-ink md:text-5xl">
            {t.process.title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-muted">{t.process.subtitle}</p>
        </Reveal>

        <div className="mt-12 space-y-4">
          {t.process.steps.map((step, i) => (
            <motion.div
              key={step.num}
              className="glass-card grid grid-cols-1 gap-4 rounded-[1.75rem] p-6 md:grid-cols-[80px_1fr_2fr] md:items-center md:gap-8 md:p-8"
              initial={
                reduce
                  ? false
                  : { opacity: 0, x: -32, filter: "blur(8px)", scale: 0.98 }
              }
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)", scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                delay: i * 0.1,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={reduce ? undefined : { x: 8, transition: { duration: 0.25 } }}
            >
              <motion.span
                className="font-mono text-2xl text-ink"
                initial={reduce ? false : { opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.15, type: "spring", stiffness: 200 }}
              >
                {step.num}
              </motion.span>
              <h3 className="font-[family-name:var(--font-archivo)] text-xl text-ink">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
