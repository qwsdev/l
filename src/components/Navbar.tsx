"use client";

import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { useCallback, useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";

const SCROLL_OFFSET = 96;

export function Navbar() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 120], [0.72, 0.92]);
  const borderOpacity = useTransform(scrollY, [0, 120], [0.35, 1]);
  const backgroundColor = useMotionTemplate`color-mix(in oklch, var(--bg) ${bgOpacity}, transparent)`;
  const borderColor = useMotionTemplate`color-mix(in oklch, var(--border) ${borderOpacity}, transparent)`;

  const links = [
    { href: "#services", label: t.nav.services },
    { href: "#work", label: t.nav.work },
    { href: "#process", label: t.nav.process },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#reviews", label: t.nav.reviews },
    { href: "#contact", label: t.nav.contact },
  ];

  const scrollTo = useCallback((href: string) => {
    const el = document.querySelector(href);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    setOpen(false);
  }, [reduce]);

  return (
    <motion.header
      className="fixed inset-x-0 top-3 z-50 mx-auto max-w-7xl px-3 sm:top-4 sm:px-4"
      initial={reduce ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        style={
          reduce
            ? {
                backgroundColor: "color-mix(in oklch, var(--bg) 88%, transparent)",
                borderColor: "var(--border)",
              }
            : { backgroundColor, borderColor }
        }
        className="flex h-14 items-center justify-between gap-2 rounded-full border px-3 backdrop-blur-xl sm:h-16 sm:gap-3 sm:px-4 md:px-6"
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          className="font-[family-name:var(--font-archivo)] text-base font-semibold tracking-tight text-ink transition-colors hover:text-primary-bright sm:text-lg"
        >
          qws
        </button>

        <nav className="hidden items-center gap-4 xl:flex xl:gap-6">
          {links.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollTo(link.href)}
              className="cursor-pointer text-sm text-muted transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex md:gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="cursor-pointer rounded-full bg-primary px-4 py-2 text-sm font-medium text-bg transition-transform duration-200 hover:scale-[0.98] active:scale-[0.96] sm:px-5 sm:py-2.5"
          >
            {t.nav.hire}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="cursor-pointer rounded-full p-2 text-ink"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
          >
            {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>
      </motion.div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 max-h-[70dvh] overflow-y-auto rounded-3xl border border-border bg-surface p-4 xl:hidden"
        >
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm text-ink transition-colors hover:bg-surface-elevated"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="mt-2 cursor-pointer rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-bg"
            >
              {t.nav.hire}
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
