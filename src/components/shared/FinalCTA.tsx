import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { SiteConfig } from "@/lib/data/types";
import ScrollReveal from "@/components/animations/ScrollReveal";
import "./FinalCTA.css";

interface FinalCTAProps {
  cta: SiteConfig["finalCta"];
}

export default function FinalCTA({ cta }: FinalCTAProps) {
  return (
    <section className="final-cta" aria-labelledby="final-cta-heading">
      <div className="final-cta__bg">
        <Image
          src={cta.backgroundImage}
          alt={cta.backgroundAlt}
          fill
          sizes="100vw"
          className="final-cta__bg-img"
        />
        <div className="final-cta__overlay" aria-hidden="true" />
      </div>

      <div className="container final-cta__inner">
        <ScrollReveal className="final-cta__content" direction="up">
          <h2 id="final-cta-heading" className="final-cta__heading">
            {cta.heading}
          </h2>
          <p className="final-cta__subheading">{cta.subheading}</p>
        </ScrollReveal>

        <ScrollReveal delay={0.12} direction="up">
          <Link href={cta.buttonHref} className="btn-pill-light final-cta__btn">
            <span>{cta.buttonLabel}</span>
            <span className="btn-arrow" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
