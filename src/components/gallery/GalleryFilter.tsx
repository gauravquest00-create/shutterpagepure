"use client";

import "./GalleryFilter.css";

interface GalleryFilterProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

export default function GalleryFilter({
  categories,
  activeCategory,
  onSelect,
}: GalleryFilterProps) {
  return (
    <div className="gallery-filter" role="tablist" aria-label="Filter wedding photographs by category">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`gallery-filter__btn ${isActive ? "gallery-filter__btn--active" : ""}`}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
