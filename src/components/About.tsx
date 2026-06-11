"use client";

import Image from "next/image";
import { useLocale } from "@/i18n/LocaleProvider";
import { aboutPhoto } from "@/data/assets";
import { Reveal } from "./Reveal";
import { SectionShell } from "./SectionShell";
import { CornerChrome } from "./CornerChrome";

export function About() {
  const { t } = useLocale();

  return (
    <SectionShell id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="glass-card relative overflow-visible rounded-[2rem] bg-[#0a0a0a] p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                <Image
                  src={aboutPhoto}
                  alt="qws"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <CornerChrome />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-[family-name:var(--font-archivo)] text-3xl font-semibold tracking-tight text-ink md:text-5xl">
                {t.about.title}
              </h2>
              <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-muted">
                {t.about.p1}
              </p>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-muted">
                {t.about.p2}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="glass-card mt-10 rounded-[1.75rem] p-8">
              <p className="text-lg leading-relaxed text-ink">
                &ldquo;{t.about.quote}&rdquo;
              </p>
              <p className="mt-6 text-sm text-muted">
                {t.about.quoteAuthor}
                <span className="text-border"> · </span>
                {t.about.quoteRole}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
