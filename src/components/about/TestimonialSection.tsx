import type { TestimonialsData } from "@/lib/data/types";
import ScrollReveal from "@/components/animations/ScrollReveal";
import SectionHeading from "@/components/shared/SectionHeading";
import "./TestimonialSection.css";

interface TestimonialSectionProps {
  testimonials: TestimonialsData;
}

export default function TestimonialSection({ testimonials }: TestimonialSectionProps) {
  return (
    <section className="testimonials-section" aria-labelledby="testimonials-heading">
      <div className="container">
        <ScrollReveal className="testimonials-section__header">
          <SectionHeading
            eyebrow={testimonials.eyebrow}
            titlePrefix={testimonials.heading}
            align="center"
          />
        </ScrollReveal>

        <div className="testimonials-section__grid">
          {testimonials.items.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.1} className="testimonial-card">
              <span className="testimonial-card__mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="testimonial-card__quote">{item.quote}</blockquote>
              <footer className="testimonial-card__meta">
                <strong className="testimonial-card__couple">{item.couple}</strong>
                <span className="testimonial-card__location">
                  {item.weddingLocation} · {item.year}
                </span>
              </footer>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
