"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { chromeBlobs } from "@/data/decor";
import { useLocale } from "@/i18n/LocaleProvider";
import { Reveal } from "./Reveal";
import { SectionShell } from "./SectionShell";

gsap.registerPlugin(ScrollTrigger);

const NAV_OFFSET = 88;

function HeirsChrome() {
  const reduce = useReducedMotion();
  const items = [
    { src: chromeBlobs.blob2, className: "-right-16 top-[8%] md:-right-24", size: 200, rotate: 12 },
    { src: chromeBlobs.accent3, className: "-left-14 bottom-[10%] md:-left-20", size: 160, rotate: -8 },
  ];

  return (
    <>
      {items.map((item, i) => (
        <motion.div
          key={i}
          className={`pointer-events-none absolute z-0 ${item.className}`}
          initial={reduce ? false : { opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: i * 0.15, duration: 0.8 }}
          aria-hidden="true"
        >
          <motion.div
            animate={
              reduce
                ? undefined
                : { y: [0, -14, 0], rotate: [item.rotate, item.rotate + 6, item.rotate] }
            }
            transition={{ duration: 8 + i, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src={item.src}
              alt=""
              width={item.size}
              height={item.size}
              className="chrome-glow object-contain"
              style={{ width: item.size, height: item.size }}
            />
          </motion.div>
        </motion.div>
      ))}
    </>
  );
}

export function WebsiteCases() {
  const { t } = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !root.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".website-card");

      cards.forEach((card, i) => {
        const inner = card.querySelector<HTMLElement>(".website-card-inner");
        if (!inner || i >= cards.length - 1) return;

        const nextCard = cards[i + 1];

        ScrollTrigger.create({
          trigger: card,
          start: `top ${NAV_OFFSET}px`,
          endTrigger: nextCard,
          end: `top ${NAV_OFFSET}px`,
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        });

        gsap.to(inner, {
          scale: 0.94,
          opacity: 0.35,
          filter: "blur(4px)",
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: "top bottom",
            end: `top ${NAV_OFFSET}px`,
            scrub: 0.4,
          },
        });
      });

      ScrollTrigger.refresh();
    }, root);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [reduce, t.websites.items.length]);

  return (
    <SectionShell id="work" chrome="work" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <h2 className="font-[family-name:var(--font-archivo)] text-3xl font-semibold tracking-tight text-ink md:text-5xl">
            {t.websites.title}
          </h2>
          <p className="mt-4 max-w-[48ch] text-muted">{t.websites.subtitle}</p>
        </Reveal>

        <div
          ref={root}
          className="relative mt-16 overflow-visible"
          style={{ minHeight: `${t.websites.items.length * 85}dvh` }}
        >
          {t.websites.items.map((site, index) => (
            <article
              key={site.id}
              className="website-card sticky top-0 mb-4 flex min-h-[75dvh] items-center overflow-visible md:mb-8 md:min-h-[90dvh]"
            >
              <div className="relative w-full overflow-visible">
                {site.id === "heirs" && <HeirsChrome />}
                <div className="website-card-inner glass-card relative z-10 grid w-full grid-cols-1 items-center gap-6 overflow-visible rounded-[1.5rem] p-5 sm:gap-8 sm:rounded-[2rem] sm:p-6 md:grid-cols-2 md:p-10">
                  <div className={index % 2 === 1 ? "md:order-2" : ""}>
                    <div className="relative flex aspect-[16/11] items-center justify-center overflow-hidden rounded-2xl bg-[#0a0a0a]">
                      <div className="flex flex-col items-center gap-3 p-6 text-center sm:gap-4 sm:p-8">
                        <span className="font-[family-name:var(--font-archivo)] text-2xl text-ink sm:text-4xl md:text-5xl">
                          {site.title}
                        </span>
                        <span className="font-mono text-xs text-primary-bright sm:text-sm">
                          {site.domain}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? "md:order-1" : ""}>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                      {t.websites.brandTag}
                    </p>
                    <h3 className="mt-3 font-[family-name:var(--font-archivo)] text-2xl font-semibold text-ink sm:text-3xl md:text-4xl">
                      {site.title}
                    </h3>
                    <p className="mt-4 font-mono text-sm text-muted">{site.domain}</p>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-bg transition-transform duration-200 hover:scale-[0.98] sm:mt-8 sm:px-6 sm:py-3"
                    >
                      {t.websites.open}
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
