import type { AboutData } from "@/lib/data/types";
import ScrollReveal from "@/components/animations/ScrollReveal";
import "./StatsSection.css";

interface StatsSectionProps {
  stats: AboutData["stats"];
}

export default function StatsSection({ stats }: StatsSectionProps) {
  return (
    <section className="stats-section" aria-label="Experience Highlights">
      <div className="container-narrow">
        <div className="stats-section__grid">
          {stats.map((stat, idx) => (
            <ScrollReveal key={stat.label} delay={idx * 0.1} className="stats-section__item">
              <span className="stats-section__value">{stat.value}</span>
              <span className="stats-section__label">{stat.label}</span>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
