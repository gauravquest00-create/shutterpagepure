"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { HeroData } from "@/lib/data/types";
import ScrollReveal from "@/components/animations/ScrollReveal";
import EditorialImage from "@/components/shared/EditorialImage";
import "./WeddingStoryGallery.css";

interface WeddingStoryGalleryProps {
  story: HeroData["storySection"];
}

export default function WeddingStoryGallery({ story }: WeddingStoryGalleryProps) {
  return (
    <section className="story-section" aria-labelledby="story-section-heading">
      <div className="container story-section__grid">
        {/* Asymmetric 3-photo staggered editorial collage matching PURE reference */}
        <div className="story-section__collage">
          {story.images.map((img, index) => (
            <div
              key={img.src}
              className={`story-section__card story-section__card--${index + 1}`}
            >
              <EditorialImage
                src={img.src}
                alt={img.alt}
                variant="wave"
                aspectRatio={index === 1 ? "3 / 4.2" : "3 / 3.9"}
                sizes="(max-width: 768px) 85vw, 24vw"
                delay={index * 0.12}
              />
            </div>
          ))}
        </div>

        {/* Right-side editorial About introduction */}
        <ScrollReveal className="story-section__content" delay={0.14}>
          <span className="eyebrow-label">{story.eyebrow}</span>
          <h2 id="story-section-heading" className="story-section__heading">
            {story.headingPrefix}{" "}
            <em className="serif-italic-accent">{story.headingHighlight}</em>
          </h2>
          <p className="story-section__desc">{story.description}</p>
          <div className="story-section__action">
            <Link href={story.ctaHref} className="btn-pill-outline">
              <span>{story.ctaLabel}</span>
              <span className="btn-arrow" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </Link>
          </div>

          <p className="story-section__script script-accent" aria-hidden="true">
            {story.scriptNote}
          </p>
        </ScrollReveal>
      </div>

      {/* Subtle botanical accent on right edge */}
      <div className="story-section__botanical" aria-hidden="true">
        <Image
          src="/images/decorative/botanical-corner.svg"
          alt=""
          width={210}
          height={180}
        />
      </div>
    </section>
  );
}
