"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, Code, PaintBrush } from "@phosphor-icons/react";
import Image from "next/image";
import { chromeBlobs, sectionBlobs } from "@/data/decor";
import { ChromeBlob } from "./ChromeBlob";
import { heroPhotos } from "@/data/assets";
import { useLocale } from "@/i18n/LocaleProvider";

export function Hero() {
  const { t } = useLocale();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 140]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.2]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 80, damping: 18 });
  const springY = useSpring(my, { stiffness: 80, damping: 18 });
  const blobX = useTransform(springX, [-0.5, 0.5], [-32, 32]);
  const blobY = useTransform(springY, [-0.5, 0.5], [-24, 24]);
  const blobRotate = useTransform(springX, [-0.5, 0.5], [-8, 8]);

  function onMove(e: React.MouseEvent<HTMLElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section
      className="relative min-h-[100dvh] overflow-hidden"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {sectionBlobs.hero.map((blob, i) => (
          <ChromeBlob key={`hero-corner-${i}`} {...blob} />
        ))}
      </div>

      <motion.p
        className="hero-watermark pointer-events-none absolute left-1/2 top-[42%] z-0 -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(5rem,22vw,16rem)] uppercase"
        style={{ y: heroY, opacity: heroOpacity }}
        initial={reduce ? false : { scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      >
        qws
      </motion.p>

      <motion.div
        className="pointer-events-none absolute left-1/2 top-[34%] z-[1] hidden -translate-x-1/2 -translate-y-1/2 sm:block"
        style={
          reduce
            ? undefined
            : { x: blobX, y: blobY, rotate: blobRotate }
        }
        initial={reduce ? false : { opacity: 0, scale: 0.6, filter: "blur(16px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  y: [0, -28, 0, 20, 0],
                  rotate: [0, 5, 0, -4, 0],
                  scale: [1, 1.03, 1, 0.99, 1],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="chrome-glow"
        >
          <Image
            src={chromeBlobs.hero}
            alt=""
            width={480}
            height={480}
            priority
            className="h-auto w-[min(78vw,480px)] object-contain"
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-end gap-8 px-4 pb-12 pt-24 sm:gap-10 sm:pb-16 sm:pt-28 lg:grid-cols-12 lg:items-center lg:gap-6 lg:pt-24"
        style={{ y: heroY }}
      >
        <div className="lg:col-span-6">
          <motion.p
            className="glass-card mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-muted"
            initial={reduce ? false : { opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-ink"
              animate={reduce ? undefined : { scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {t.hero.badge}
          </motion.p>

          <motion.h1
            className="font-[family-name:var(--font-archivo)] text-4xl font-semibold leading-[1.02] tracking-tight text-ink md:text-6xl lg:text-7xl"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {t.hero.title1}
            <br />
            <motion.span
              className="text-primary-bright"
              initial={reduce ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {t.hero.title2}
            </motion.span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-[38ch] text-base leading-relaxed text-muted md:text-lg"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-4"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.a
              href="#work"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-bg transition-transform duration-200 hover:scale-[0.98] active:scale-[0.96]"
              whileHover={reduce ? undefined : { y: -2 }}
            >
              {t.hero.ctaWork}
              <ArrowRight
                size={16}
                weight="bold"
                className="transition-transform group-hover:translate-x-1"
              />
            </motion.a>
            <motion.a
              href="#contact"
              className="glass-card cursor-pointer rounded-full px-6 py-3 text-sm text-ink transition-colors duration-200 hover:text-primary-bright"
              whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
            >
              {t.hero.ctaContact}
            </motion.a>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            {[
              { icon: Code, label: t.hero.tagCode },
              { icon: PaintBrush, label: t.hero.tagDesign },
            ].map(({ icon: Icon, label }, i) => (
              <motion.span
                key={label}
                className="glass-card inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-xs text-muted"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
              >
                <Icon size={14} weight="duotone" className="text-ink" />
                {label}
              </motion.span>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="relative lg:col-span-6"
          initial={reduce ? false : { opacity: 0, x: 48, rotateY: 8 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: 1000 }}
        >
          <motion.div
            className="glass-card relative overflow-hidden rounded-[2rem] p-4"
            whileHover={reduce ? undefined : { y: -4 }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid grid-cols-2 grid-rows-2 gap-3">
              <motion.div
                className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl"
                initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.45, duration: 0.7 }}
              >
                <Image
                  src={heroPhotos[0]}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
              {heroPhotos.slice(1).map((src, i) => (
                <motion.div
                  key={src}
                  className="relative flex h-28 items-center justify-center overflow-hidden rounded-2xl bg-[#0a0a0a] sm:h-32 md:h-36"
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 + i * 0.07 }}
                >
                  <Image
                    src={src}
                    alt=""
                    width={400}
                    height={400}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="h-full w-full object-contain p-1"
                  />
                </motion.div>
              ))}
            </div>
            <motion.div
              className="mt-4 rounded-2xl border border-white/10 bg-bg/55 p-4 backdrop-blur-md"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <p className="font-[family-name:var(--font-archivo)] text-lg text-ink">
                {t.hero.cardLabel}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute -bottom-8 -right-6 hidden md:block"
            initial={reduce ? false : { opacity: 0, scale: 0.5, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, 16, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src={chromeBlobs.accent1}
                alt=""
                width={150}
                height={150}
                className="chrome-glow opacity-90"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
