"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/lib/data/types";
import { EDITORIAL_EASE } from "@/lib/constants/motion";
import "./Lightbox.css";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph: ${currentItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="lightbox__backdrop" onClick={onClose} aria-hidden="true" />

          <button
            type="button"
            className="lightbox__close"
            onClick={onClose}
            aria-label="Close lightbox"
          >
            <X size={22} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={onPrev}
                aria-label="Previous photograph"
              >
                <ChevronLeft size={26} />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={onNext}
                aria-label="Next photograph"
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}

          <motion.figure
            key={currentItem.id}
            className="lightbox__figure"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          >
            <div className="lightbox__image-wrap">
              <Image
                src={currentItem.src}
                alt={currentItem.alt}
                fill
                sizes="90vw"
                className="lightbox__image"
                priority
              />
            </div>
            <figcaption className="lightbox__caption">
              <div>
                <span className="lightbox__category">{currentItem.category}</span>
                <h3 className="lightbox__title">{currentItem.title}</h3>
                <p className="lightbox__sub">
                  {currentItem.couple} · {currentItem.location}
                </p>
              </div>
              <span className="lightbox__counter">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
