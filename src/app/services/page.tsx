import type { Metadata } from "next";
import Image from "next/image";
import { getPackagesData, getServicesData, getSiteConfig } from "@/lib/data";
import ScrollReveal from "@/components/animations/ScrollReveal";
import ServicesShowcase from "@/components/services/ServicesShowcase";
import PackageCard from "@/components/services/PackageCard";
import PackageComparison from "@/components/services/PackageComparison";
import FAQAccordion from "@/components/services/FAQAccordion";
import FinalCTA from "@/components/shared/FinalCTA";
import "./page.css";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Explore wedding photography services, pre-wedding shoots, destination wedding coverage, and transparent collections by ShutterPage Photographer.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  const servicesData = getServicesData();
  const packagesData = getPackagesData();
  const siteConfig = getSiteConfig();

  return (
    <div className="services-page">
      {/* Services Header & Interactive Showcase */}
      <section className="services-hero" aria-labelledby="services-heading">
        <div className="services-hero__botanical" aria-hidden="true">
          <Image
            src="/images/decorative/botanical-branch.svg"
            alt=""
            width={160}
            height={240}
          />
        </div>

        <div className="container">
          <ScrollReveal className="services-hero__header">
            <h1 id="services-heading" className="services-hero__title">
              {servicesData.heading}
            </h1>
            <p className="services-hero__subtitle">
              {servicesData.subtitlePrefix}{" "}
              <em className="serif-italic-accent">{servicesData.subtitleHighlight}</em>
            </p>
          </ScrollReveal>

          <ServicesShowcase data={servicesData} />
        </div>
      </section>

      {/* Packages Section */}
      <section className="packages-section" aria-labelledby="packages-heading">
        <div className="container">
          <ScrollReveal className="packages-section__header">
            <h2 id="packages-heading" className="packages-section__title">
              {packagesData.heading}
            </h2>
            <p className="packages-section__subtitle">{packagesData.subheading}</p>
          </ScrollReveal>

          <div className="packages-section__grid">
            {packagesData.packages.map((pkg, idx) => (
              <ScrollReveal key={pkg.id} delay={idx * 0.1}>
                <PackageCard
                  pkg={pkg}
                  ctaLabel={packagesData.ctaLabel}
                  ctaHref={packagesData.ctaHref}
                />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.1}>
            <PackageComparison rows={packagesData.comparisonFeatures} />
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" aria-labelledby="faq-heading">
        <div className="container-narrow">
          <ScrollReveal className="faq-section__header">
            <span className="eyebrow-label">FREQUENTLY ASKED</span>
            <h2 id="faq-heading" className="faq-section__title">
              Questions About <em className="serif-italic-accent">Booking</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <FAQAccordion items={servicesData.faqs} />
          </ScrollReveal>
        </div>
      </section>

      <FinalCTA cta={siteConfig.finalCta} />
    </div>
  );
}
