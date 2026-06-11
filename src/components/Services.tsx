"use client";

import {
  Brain,
  Camera,
  Globe,
  Palette,
  Robot,
  ShoppingCart,
  type Icon,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { useLocale } from "@/i18n/LocaleProvider";
import { Reveal } from "./Reveal";
import { SectionShell } from "./SectionShell";

const serviceIcons: Record<string, Icon> = {
  web: Globe,
  shop: ShoppingCart,
  ai: Brain,
  brand: Palette,
  bot: Robot,
  media: Camera,
};

export function Services() {
  const { t } = useLocale();
  const reduce = useReducedMotion();

  return (
    <SectionShell id="services" chrome="services" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <h2 className="font-[family-name:var(--font-archivo)] text-3xl font-semibold tracking-tight text-ink md:text-5xl">
            {t.services.title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-muted">{t.services.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item, i) => {
            const Icon = serviceIcons[item.icon] ?? Globe;
            return (
              <motion.article
                key={item.title}
                className="glass-card group cursor-default rounded-[1.75rem] p-6 transition-colors duration-300 hover:border-white/25 md:p-8"
                initial={
                  reduce
                    ? false
                    : { opacity: 0, y: 40, scale: 0.94, rotateX: 6 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.75,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={
                  reduce
                    ? undefined
                    : { y: -8, scale: 1.02, transition: { duration: 0.3 } }
                }
                style={{ perspective: 900, transformStyle: "preserve-3d" }}
              >
                <motion.span
                  className="inline-flex rounded-2xl border border-white/10 bg-surface-elevated p-3 text-ink"
                  aria-hidden="true"
                  whileHover={reduce ? undefined : { scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon size={22} weight="duotone" />
                </motion.span>
                <h3 className="mt-4 font-[family-name:var(--font-archivo)] text-xl text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
