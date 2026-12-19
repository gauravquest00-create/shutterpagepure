"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_EASE, MOTION_VIEWPORT, DURATION } from "@/lib/constants/motion";
import "./ScrollReveal.css";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  delay = 0,
  duration = DURATION.normal,
  direction = "up",
  distance = 26,
  className = "",
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  const offset = (() => {
    if (prefersReducedMotion || direction === "none") return { x: 0, y: 0 };
    switch (direction) {
      case "up":
        return { x: 0, y: distance };
      case "down":
        return { x: 0, y: -distance };
      case "left":
        return { x: distance, y: 0 };
      case "right":
        return { x: -distance, y: 0 };
    }
  })();

  return (
    <motion.div
      className={`scroll-reveal ${className}`.trim()}
      initial={{ opacity: prefersReducedMotion ? 1 : 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
