"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { sectionBlobs } from "@/data/decor";
import { SectionChrome } from "./SectionChrome";

type SectionShellProps = {
  id?: string;
  chrome?: keyof typeof sectionBlobs;
  className?: string;
  children: ReactNode;
};

export function SectionShell({
  id,
  chrome,
  className = "",
  children,
}: SectionShellProps) {
  const reduce = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={`relative overflow-visible ${className}`}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {chrome && <SectionChrome section={chrome} />}
      <motion.div
        className="relative z-10"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {children}
      </motion.div>
    </motion.section>
  );
}
