"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Camera, Compass, HeartHandshake, Sparkles } from "lucide-react";
import type { HeroData, ServiceItem } from "@/lib/data/types";
import ScrollReveal from "@/components/animations/ScrollReveal";
import "./ServicesPreview.css";

interface ServicesPreviewProps {
  preview: HeroData["servicesPreview"];
  services: ServiceItem[];
}

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "rings":
      return <HeartHandshake size={20} strokeWidth={1.5} />;
    case "mandap":
      return <Sparkles size={20} strokeWidth={1.5} />;
    case "camera":
      return <Camera size={20} strokeWidth={1.5} />;
    case "compass":
      return <Compass size={20} strokeWidth={1.5} />;
  }
}

export default function ServicesPreview({ preview, services }: ServicesPreviewProps) {
  const homeServices = services.filter((s) => s.featuredOnHome).slice(0, 3);

  return (
    <section className="services-preview" aria-labelledby="services-preview-heading">
      <div className="container services-preview__grid">
        <ScrollReveal className="services-preview__intro">
          <span className="eyebrow-label">{preview.eyebrow}</span>
          <h2 id="services-preview-heading" className="services-preview__heading">
            {preview.heading}
          </h2>
          <p className="services-preview__desc">{preview.description}</p>
          <Link href={preview.ctaHref} className="btn-pill-outline services-preview__cta">
            <span>{preview.ctaLabel}</span>
            <span className="btn-arrow" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </Link>
        </ScrollReveal>

        <div className="services-preview__cards-shell">
          <div className="services-preview__cards">
            {homeServices.map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 0.1} direction="up">
                <Link href={`/services#${service.id}`} className="service-preview-card">
                  <div className="service-preview-card__media">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, 22vw"
                      className="service-preview-card__img"
                    />
                    <div className="service-preview-card__scrim" aria-hidden="true" />
                  </div>
                  <div className="service-preview-card__body">
                    <span className="service-preview-card__icon" aria-hidden="true">
                      <ServiceIcon icon={service.icon} />
                    </span>
                    <h3 className="service-preview-card__title">{service.shortTitle}</h3>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
