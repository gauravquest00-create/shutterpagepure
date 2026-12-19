import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { PackageItem } from "@/lib/data/types";
import "./PackageCard.css";

interface PackageCardProps {
  pkg: PackageItem;
  ctaLabel: string;
  ctaHref: string;
}

export default function PackageCard({ pkg, ctaLabel, ctaHref }: PackageCardProps) {
  return (
    <article className={`package-card ${pkg.featured ? "package-card--featured" : ""}`}>
      {pkg.badge && <span className="package-card__badge">{pkg.badge}</span>}

      <header className="package-card__header">
        <h3 className="package-card__name">{pkg.name}</h3>
        <p className="package-card__tagline">{pkg.tagline}</p>
        <div className="package-card__price-row">
          <span className="package-card__price">{pkg.price}</span>
          <span className="package-card__duration">{pkg.duration}</span>
        </div>
      </header>

      <ul className="package-card__list">
        {pkg.deliverables.map((item) => (
          <li key={item} className="package-card__item">
            <span className="package-card__check" aria-hidden="true">
              <Check size={14} />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`${ctaHref}?package=${encodeURIComponent(pkg.name)}`}
        className={pkg.featured ? "btn-pill-dark package-card__cta" : "btn-pill-outline package-card__cta"}
      >
        <span>{ctaLabel}</span>
        <span className="btn-arrow" aria-hidden="true">
          <ArrowRight size={15} />
        </span>
      </Link>
    </article>
  );
}
