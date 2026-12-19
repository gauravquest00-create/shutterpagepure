import type { Metadata } from "next";
import { getHeroData, getServicesData, getSiteConfig } from "@/lib/data";
import HeroSection from "@/components/home/HeroSection";
import WeddingStoryGallery from "@/components/home/WeddingStoryGallery";
import ServicesPreview from "@/components/home/ServicesPreview";
import FinalCTA from "@/components/shared/FinalCTA";
import "./page.css";

const siteConfig = getSiteConfig();

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const hero = getHeroData();
  const servicesData = getServicesData();

  return (
    <div className="home-page">
      <HeroSection hero={hero} />
      <WeddingStoryGallery story={hero.storySection} />
      <ServicesPreview preview={hero.servicesPreview} services={servicesData.services} />
      <FinalCTA cta={siteConfig.finalCta} />
    </div>
  );
}
