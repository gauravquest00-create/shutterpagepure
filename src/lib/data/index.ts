import siteConfigRaw from "@/data/site.config.json";
import navigationRaw from "@/data/navigation.json";
import heroRaw from "@/data/hero.json";
import aboutRaw from "@/data/about.json";
import galleryRaw from "@/data/gallery.json";
import servicesRaw from "@/data/services.json";
import packagesRaw from "@/data/packages.json";
import testimonialsRaw from "@/data/testimonials.json";
import contactRaw from "@/data/contact.json";
import socialLinksRaw from "@/data/social-links.json";

import type {
  SiteConfig,
  NavigationData,
  HeroData,
  AboutData,
  GalleryData,
  ServicesData,
  PackagesData,
  TestimonialsData,
  ContactData,
  SocialLinksData,
} from "./types";

/**
 * Data Access Layer
 * All content is sourced from structured JSON files so it can be replaced
 * by a headless CMS or live API later without modifying UI components.
 */

export function getSiteConfig(): SiteConfig {
  return siteConfigRaw as SiteConfig;
}

export function getNavigationData(): NavigationData {
  return navigationRaw as NavigationData;
}

export function getHeroData(): HeroData {
  return heroRaw as HeroData;
}

export function getAboutData(): AboutData {
  return aboutRaw as AboutData;
}

export function getGalleryData(): GalleryData {
  return galleryRaw as GalleryData;
}

export function getServicesData(): ServicesData {
  return servicesRaw as ServicesData;
}

export function getPackagesData(): PackagesData {
  return packagesRaw as PackagesData;
}

export function getTestimonialsData(): TestimonialsData {
  return testimonialsRaw as TestimonialsData;
}

export function getContactData(): ContactData {
  return contactRaw as ContactData;
}

export function getSocialLinksData(): SocialLinksData {
  return socialLinksRaw as SocialLinksData;
}
