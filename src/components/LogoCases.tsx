"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { logoImages } from "@/data/assets";
import { useLocale } from "@/i18n/LocaleProvider";
import { Reveal } from "./Reveal";
import { SectionShell } from "./SectionShell";

export function LogoCases() {
  const { t } = useLocale();
  const reduce = useReducedMotion();

  return (
    <SectionShell chrome="logos" className="pb-8">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <h2 className="font-[family-name:var(--font-archivo)] text-3xl font-semibold tracking-tight text-ink md:text-5xl">
            {t.logos.title}
          </h2>
          <p className="mt-4 max-w-[48ch] text-muted">{t.logos.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.logos.items.map((item, i) => (
            <motion.div
              key={item.id}
              className="glass-card group overflow-hidden rounded-[1.75rem]"
              initial={reduce ? false : { opacity: 0, y: 28, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={reduce ? undefined : { y: -8, scale: 1.02 }}
              style={{ perspective: 800 }}
            >
              <div className="relative flex aspect-square items-center justify-center bg-[#0a0a0a] p-10">
                <div className="relative h-[72%] w-[72%] overflow-hidden rounded-[2rem] bg-[#0a0a0a]">
                  <Image
                    src={logoImages[item.id]}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="rounded-[2rem] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="border-t border-white/10 p-6">
                <h3 className="font-[family-name:var(--font-archivo)] text-xl text-ink">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
