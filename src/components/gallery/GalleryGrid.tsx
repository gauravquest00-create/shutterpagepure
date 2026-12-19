"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Maximize2 } from "lucide-react";
import type { GalleryData } from "@/lib/data/types";
import { EDITORIAL_EASE } from "@/lib/constants/motion";
import GalleryFilter from "./GalleryFilter";
import Lightbox from "./Lightbox";
import "./GalleryGrid.css";

interface GalleryGridProps {
  gallery: GalleryData;
}

export default function GalleryGrid({ gallery }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState<number>(gallery.initialCount);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return gallery.items;
    return gallery.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, gallery.items]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(gallery.initialCount);
    setLightboxIndex(null);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + gallery.loadMoreStep);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  };

  const handleNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  };

  return (
    <div className="gallery-grid-wrapper">
      <GalleryFilter
        categories={gallery.categories}
        activeCategory={activeCategory}
        onSelect={handleSelectCategory}
      />

      {visibleItems.length === 0 ? (
        <div className="gallery-empty" role="status">
          <p className="gallery-empty__text">
            No photographs are currently curated under <strong>{activeCategory}</strong>.
          </p>
          <button
            type="button"
            className="btn-pill-outline"
            onClick={() => handleSelectCategory("All")}
          >
            View All Photographs
          </button>
        </div>
      ) : (
        <div className="gallery-masonry" aria-live="polite">
          {visibleItems.map((item, idx) => (
            <motion.article
              key={`${activeCategory}-${item.id}`}
              className={`gallery-card gallery-card--${item.aspect}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.55,
                delay: prefersReducedMotion ? 0 : (idx % 6) * 0.06,
                ease: EDITORIAL_EASE,
              }}
            >
              <button
                type="button"
                className="gallery-card__trigger"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} by ${item.couple} in lightbox`}
              >
                <div className="gallery-card__media">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="gallery-card__img"
                  />
                  <div className="gallery-card__overlay">
                    <span className="gallery-card__expand" aria-hidden="true">
                      <Maximize2 size={16} />
                    </span>
                    <div className="gallery-card__meta">
                      <span className="gallery-card__cat">{item.category}</span>
                      <h3 className="gallery-card__title">{item.title}</h3>
                      <span className="gallery-card__couple">
                        {item.couple} · {item.location}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      )}

      {hasMore && (
        <div className="gallery-load-more">
          <button type="button" className="btn-pill-outline" onClick={handleLoadMore}>
            <span>Load More</span>
            <span className="btn-arrow" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </button>
        </div>
      )}

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
