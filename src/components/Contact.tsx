"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  EnvelopeSimple,
  GithubLogo,
  Phone,
  TelegramLogo,
} from "@phosphor-icons/react";
import { contacts } from "@/i18n/translations";
import { useLocale } from "@/i18n/LocaleProvider";
import { Reveal } from "./Reveal";
import { SectionShell } from "./SectionShell";

export function Contact() {
  const { t } = useLocale();
  const reduce = useReducedMotion();

  return (
    <SectionShell chrome="contact" className="pb-8 pt-8 md:pb-16">
      <div id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-4">
        <Reveal>
          <div className="glass-card overflow-hidden rounded-[1.75rem] p-6 sm:rounded-[2.5rem] sm:p-8 md:p-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-end">
              <div>
                <h2 className="font-[family-name:var(--font-archivo)] text-4xl font-semibold tracking-tight text-ink md:text-6xl">
                  {t.contact.title}
                </h2>
                <p className="mt-4 max-w-[42ch] text-muted">{t.contact.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <motion.a
                  href={`mailto:${contacts.email}`}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-bg sm:col-span-2"
                  whileHover={reduce ? undefined : { scale: 0.98 }}
                  whileTap={reduce ? undefined : { scale: 0.96 }}
                >
                  <EnvelopeSimple size={18} weight="bold" />
                  {contacts.email}
                </motion.a>
                <a
                  href={contacts.phoneHref}
                  className="glass-card inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-4 text-sm text-ink transition-colors hover:text-primary-bright"
                >
                  <Phone size={18} weight="bold" />
                  {contacts.phone}
                </a>
                <a
                  href={contacts.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-4 text-sm text-ink transition-colors hover:text-primary-bright"
                >
                  <TelegramLogo size={18} weight="bold" />
                  {t.contact.telegram}
                </a>
                <a
                  href={contacts.github}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-card inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-4 text-sm text-ink transition-colors hover:text-primary-bright sm:col-span-2"
                >
                  <GithubLogo size={18} weight="bold" />
                  github.com/qwsdev
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <footer className="relative z-10 mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-sm text-muted md:flex-row md:items-center">
          <p>{t.contact.footer}</p>
          <p className="font-mono text-xs">{t.contact.built}</p>
        </footer>
      </div>
    </SectionShell>
  );
}
