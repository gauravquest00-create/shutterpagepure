"use client";

import { ArrowRight, Camera, Compass, HeartHandshake, Sparkles } from "lucide-react";
import type { ServiceItem } from "@/lib/data/types";
import "./ServiceCard.css";

interface ServiceCardProps {
  service: ServiceItem;
  isActive: boolean;
  onSelect: () => void;
}

function ServiceRowIcon({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "rings":
      return <HeartHandshake size={22} strokeWidth={1.5} />;
    case "mandap":
      return <Sparkles size={22} strokeWidth={1.5} />;
    case "camera":
      return <Camera size={22} strokeWidth={1.5} />;
    case "compass":
      return <Compass size={22} strokeWidth={1.5} />;
  }
}

export default function ServiceCard({ service, isActive, onSelect }: ServiceCardProps) {
  return (
    <button
      id={service.id}
      type="button"
      className={`service-card ${isActive ? "service-card--active" : ""}`}
      onClick={onSelect}
      aria-pressed={isActive}
    >
      <span className="service-card__icon" aria-hidden="true">
        <ServiceRowIcon icon={service.icon} />
      </span>

      <span className="service-card__body">
        <span className="service-card__title">{service.title}</span>
        <span className="service-card__summary">{service.summary}</span>
        {isActive && (
          <span className="service-card__details">
            <span className="service-card__desc">{service.description}</span>
            <span className="service-card__deliverables">
              {service.deliverables.map((item) => (
                <span key={item} className="service-card__pill">
                  {item}
                </span>
              ))}
            </span>
          </span>
        )}
      </span>

      <span className="service-card__arrow" aria-hidden="true">
        <ArrowRight size={16} />
      </span>
    </button>
  );
}
