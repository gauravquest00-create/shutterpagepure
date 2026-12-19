"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Play, X, ArrowRight } from "lucide-react";
import type { HeroData } from "@/lib/data/types";
import { EDITORIAL_EASE } from "@/lib/constants/motion";
import "./HeroSection.css";

const GoldenParticles3D = dynamic(
  () => import("@/components/three/GoldenParticles3D"),
  { ssr: false }
);

interface HeroSectionProps {
  hero: HeroData;
}

export default function HeroSection({ hero }: HeroSectionProps) {
  const [reelOpen, setReelOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!reelOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setReelOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [reelOpen]);

  return (
    <section className="hero-section" aria-label="Introduction">
      {/* Subtle Three.js 3D champagne wedding rings & golden dust particles */}
      <GoldenParticles3D />

      {/* Far-left vertical editorial slide index matching reference */}
      <div className="hero-section__rail" aria-hidden="true">
        <span className="hero-section__rail-line" />
        <span className="hero-section__rail-text">{hero.slideIndex}</span>
        <span className="hero-section__rail-line" />
      </div>

      {/* Decorative botanical illustration bottom-left */}
      <div className="hero-section__botanical botanical-float" aria-hidden="true">
        <Image
          src="/images/decorative/botanical-branch.svg"
          alt=""
          width={190}
          height={295}
          priority={false}
        />
      </div>

      <div className="hero-section__grid container">
        <div className="hero-section__content">
          <motion.h1
            className="hero-section__headline"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: EDITORIAL_EASE }}
          >
            <span className="hero-section__line">{hero.headlinePrefix}</span>
            <span className="hero-section__line">
              {hero.headlineSecondLine}{" "}
              <em className="serif-italic-accent">{hero.headlineHighlight}</em>
            </span>
          </motion.h1>

          <motion.p
            className="hero-section__subtitle"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.7, delay: 0.14, ease: EDITORIAL_EASE }}
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            className="hero-section__cta-row"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: 0.26, ease: EDITORIAL_EASE }}
          >
            <button
              type="button"
              className="hero-section__reel-btn"
              onClick={() => setReelOpen(true)}
            >
              <span className="hero-section__play-circle" aria-hidden="true">
                <Play size={14} fill="currentColor" />
              </span>
              <span className="hero-section__reel-label">{hero.reelCta.label}</span>
            </button>
          </motion.div>
        </div>

        <motion.div
          className="hero-section__visual"
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, clipPath: "inset(0% 0% 8% 0%)", scale: 1.04 }
          }
          animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.95, delay: 0.08, ease: EDITORIAL_EASE }}
        >
          <div className="hero-section__image-frame">
            <Image
              src={hero.heroImage.src}
              alt={hero.heroImage.alt}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 56vw"
              className="hero-section__image"
            />
            <div className="hero-section__edge-fade" aria-hidden="true" />
          </div>

          {/* Organic curved wave bottom transition matching PURE reference */}
          <svg
            className="hero-section__wave"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0,48 C340,126 780,-10 1440,56 L1440,120 L0,120 Z"
              fill="#F8F1E9"
            />
          </svg>
        </motion.div>
      </div>

      {/* Showreel Modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            className="reel-modal"
            role="dialog"
            aria-modal="true"
            aria-label={hero.reelCta.videoTitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className="reel-modal__backdrop" onClick={() => setReelOpen(false)} />
            <motion.div
              className="reel-modal__card"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            >
              <button
                type="button"
                className="reel-modal__close"
                aria-label="Close showreel preview"
                onClick={() => setReelOpen(false)}
              >
                <X size={20} />
              </button>

              <div className="reel-modal__poster">
                <Image
                  src={hero.heroImage.src}
                  alt={hero.reelCta.videoTitle}
                  fill
                  sizes="(max-width: 768px) 92vw, 720px"
                  className="reel-modal__poster-img"
                />
                <div className="reel-modal__poster-overlay" />
                <div className="reel-modal__poster-info">
                  <span className="reel-modal__badge">SHOWREEL · {hero.reelCta.duration}</span>
                  <h3 className="reel-modal__title">{hero.reelCta.videoTitle}</h3>
                  <p className="reel-modal__note">{hero.reelCta.previewNote}</p>
                  <div className="reel-modal__actions">
                    <Link
                      href="/gallery"
                      className="btn-pill-light"
                      onClick={() => setReelOpen(false)}
                    >
                      <span>Explore Full Gallery</span>
                      <span className="btn-arrow" aria-hidden="true">
                        <ArrowRight size={15} />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
