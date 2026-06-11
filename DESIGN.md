# qws — Design

## Mood
Midnight studio — olive grove at late afternoon translated to digital. Dark, cinematic, tactile.

## Palette (OKLCH)
- bg: oklch(0.08 0 0)
- surface: oklch(0.13 0.006 110)
- ink: oklch(0.95 0.01 110)
- muted: oklch(0.62 0.02 110)
- primary: oklch(0.48 0.14 110)
- accent: oklch(0.63 0.17 38)

## Typography
- Display: Archivo
- Body: Space Grotesk
- Mono: Geist Mono for metrics

## Motion
- MOTION_INTENSITY: 8
- GSAP ScrollTrigger for sticky stack + horizontal pan
- Motion for UI micro-interactions
- prefers-reduced-motion: static fallbacks

## Layout
- Asymmetric hero, bento skills, sticky project stack, horizontal tool strip
- min-h-[100dvh], no h-screen
