import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getAboutData, getSiteConfig, getTestimonialsData } from "@/lib/data";
import ScrollReveal from "@/components/animations/ScrollReveal";
import EditorialImage from "@/components/shared/EditorialImage";
import StatsSection from "@/components/about/StatsSection";
import TestimonialSection from "@/components/about/TestimonialSection";
import FinalCTA from "@/components/shared/FinalCTA";
import "./page.css";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet ShutterPage Photographer — editorial Indian wedding storytellers turning genuine emotions into timeless heirlooms.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const about = getAboutData();
  const testimonials = getTestimonialsData();
  const siteConfig = getSiteConfig();

  return (
    <div className="about-page">
      {/* Editorial Intro matching PURE reference */}
      <section className="about-hero" aria-labelledby="about-heading">
        <div className="container-narrow about-hero__grid">
          <ScrollReveal className="about-hero__content">
            <span className="about-hero__eyebrow">{about.eyebrow}</span>
            <h1 id="about-heading" className="about-hero__title">
              <span>{about.headingPrefix}</span>
              <span>
                {about.headingSecondLine}{" "}
                <em className="serif-italic-accent">{about.headingHighlight}</em>
              </span>
            </h1>
            <p className="about-hero__intro">{about.intro}</p>
            <a href={about.ctaHref} className="btn-pill-outline about-hero__cta">
              <span>{about.ctaLabel}</span>
              <span className="btn-arrow" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </a>
          </ScrollReveal>

          <div className="about-hero__portrait-wrap">
            <EditorialImage
              src={about.portraitImage.src}
              alt={about.portraitImage.alt}
              variant="arch"
              aspectRatio="3 / 3.85"
              priority
              sizes="(max-width: 900px) 92vw, 420px"
            />
            <div className="about-hero__botanical" aria-hidden="true">
              <Image
                src="/images/decorative/botanical-corner.svg"
                alt=""
                width={175}
                height={150}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Row */}
      <StatsSection stats={about.stats} />

      {/* Emotional Statement + Signature matching PURE reference */}
      <section className="about-statement" aria-label="Photography Statement">
        <div className="container-narrow about-statement__inner">
          <ScrollReveal>
            <span className="about-statement__quote-mark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote className="about-statement__text">
              {about.statement.prefix}{" "}
              <em className="serif-italic-accent">{about.statement.highlight}</em>{" "}
              {about.statement.suffix}
            </blockquote>
            <p className="about-statement__signature script-accent">
              {about.statement.signature}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Photographer Story & Philosophy */}
      <section id="story-philosophy" className="about-story" aria-labelledby="story-title">
        <div className="container-narrow">
          <div className="about-story__grid">
            <ScrollReveal className="about-story__left">
              <span className="eyebrow-label">{about.story.eyebrow}</span>
              <h2 id="story-title" className="about-story__heading">
                {about.story.heading}
              </h2>
            </ScrollReveal>

            <ScrollReveal className="about-story__right" delay={0.12}>
              {about.story.paragraphs.map((para) => (
                <p key={para} className="about-story__paragraph">
                  {para}
                </p>
              ))}
            </ScrollReveal>
          </div>

          <div className="about-philosophy">
            <ScrollReveal className="about-philosophy__header">
              <span className="eyebrow-label">{about.philosophy.eyebrow}</span>
              <h2 className="about-philosophy__heading">{about.philosophy.heading}</h2>
            </ScrollReveal>

            <div className="about-philosophy__grid">
              {about.philosophy.pillars.map((pillar, idx) => (
                <ScrollReveal key={pillar.number} delay={idx * 0.1} className="philosophy-pillar">
                  <span className="philosophy-pillar__num">{pillar.number}</span>
                  <h3 className="philosophy-pillar__title">{pillar.title}</h3>
                  <p className="philosophy-pillar__desc">{pillar.description}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection testimonials={testimonials} />
      <FinalCTA cta={siteConfig.finalCta} />
    </div>
  );
}
