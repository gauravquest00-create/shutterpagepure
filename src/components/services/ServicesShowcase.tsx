"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ServicesData } from "@/lib/data/types";
import { EDITORIAL_EASE } from "@/lib/constants/motion";
import ServiceCard from "./ServiceCard";
import "./ServicesShowcase.css";

interface ServicesShowcaseProps {
  data: ServicesData;
}

export default function ServicesShowcase({ data }: ServicesShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(data.services[0]?.id ?? "");
  const prefersReducedMotion = useReducedMotion();

  const activeService =
    data.services.find((s) => s.id === activeId) ?? data.services[0];

  return (
    <div className="services-showcase">
      <div className="services-showcase__featured">
        <div className="services-showcase__image-shell">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              className="services-showcase__image-inner"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            >
              <Image
                src={activeService.image}
                alt={activeService.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 44vw"
                className="services-showcase__img"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="services-showcase__caption">
          <span className="services-showcase__caption-label">Featured Collection</span>
          <strong className="services-showcase__caption-title">{activeService.title}</strong>
        </div>
      </div>

      <div className="services-showcase__list">
        {data.services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isActive={service.id === activeId}
            onSelect={() => setActiveId(service.id)}
          />
        ))}
      </div>
    </div>
  );
}
