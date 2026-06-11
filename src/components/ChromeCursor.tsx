"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function ChromeCursor() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 38 });
  const springY = useSpring(y, { stiffness: 500, damping: 38 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduce || !finePointer) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [reduce, finePointer, visible, x, y]);

  if (reduce || !finePointer) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[300] mix-blend-difference"
      style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.5 }}
      transition={{ duration: 0.15 }}
      aria-hidden="true"
    >
      <div className="h-3 w-3 rounded-full border border-white bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.5)]" />
    </motion.div>
  );
}
