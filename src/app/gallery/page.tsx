import type { Metadata } from "next";
import { getGalleryData, getSiteConfig } from "@/lib/data";
import ScrollReveal from "@/components/animations/ScrollReveal";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import FinalCTA from "@/components/shared/FinalCTA";
import "./page.css";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore curated Indian wedding, pre-wedding, ceremony, and reception photography by ShutterPage Photographer.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  const gallery = getGalleryData();
  const siteConfig = getSiteConfig();

  return (
    <div className="gallery-page">
      <section className="gallery-section" aria-labelledby="gallery-heading">
        <div className="container">
          <ScrollReveal className="gallery-page__header">
            <h1 id="gallery-heading" className="gallery-page__title">
              {gallery.heading}
            </h1>
            <p className="gallery-page__subtitle">{gallery.description}</p>
          </ScrollReveal>

          <GalleryGrid gallery={gallery} />
        </div>
      </section>

      <FinalCTA cta={siteConfig.finalCta} />
    </div>
  );
}
