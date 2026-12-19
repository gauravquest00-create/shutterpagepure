"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_EASE, MOTION_VIEWPORT } from "@/lib/constants/motion";
import "./EditorialImage.css";

interface EditorialImageProps {
  src: string;
  alt: string;
  variant?: "editorial" | "arch" | "soft" | "wave";
  aspectRatio?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  delay?: number;
}

export default function EditorialImage({
  src,
  alt,
  variant = "editorial",
  aspectRatio = "3 / 4",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  delay = 0,
}: EditorialImageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`editorial-image editorial-image--${variant} ${className}`.trim()}
      style={{ aspectRatio }}
      initial={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, clipPath: "inset(8% 0% 0% 0%)", scale: 1.03 }
      }
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.85,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="editorial-image__img"
      />
    </motion.div>
  );
}
