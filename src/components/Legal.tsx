"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import { Reveal } from "./Reveal";

export function Legal() {
  const { t } = useLocale();

  return (
    <section id="legal" className="mx-auto max-w-7xl px-4 pb-16">
      <Reveal>
        <div className="rounded-[1.75rem] border border-border bg-surface p-6 md:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {t.legal.title}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-archivo)] text-2xl text-ink md:text-3xl">
            {t.legal.subtitle}
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted">{t.legal.intro}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{t.legal.intro2}</p>
          <ol className="mt-6 space-y-4">
            {t.legal.points.map((point, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="font-mono text-primary-bright">{i + 1}.</span>
                <span>{point}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
