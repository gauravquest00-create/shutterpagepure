"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import type { NavigationData, SiteConfig } from "@/lib/data/types";
import { EDITORIAL_EASE } from "@/lib/constants/motion";
import "./MobileNavigation.css";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  siteConfig: SiteConfig;
  navigation: NavigationData;
  currentPath: string;
}

export default function MobileNavigation({
  isOpen,
  onClose,
  siteConfig,
  navigation,
  currentPath,
}: MobileNavigationProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
        >
          <div className="mobile-nav__backdrop" onClick={onClose} aria-hidden="true" />
          <motion.div
            className="mobile-nav__panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            <div className="mobile-nav__top">
              <Link href="/" className="mobile-nav__brand" onClick={onClose}>
                <Image
                  src={siteConfig.logoPath}
                  alt={siteConfig.fullBrandName}
                  width={28}
                  height={28}
                />
                <span>{siteConfig.brandName}</span>
              </Link>
              <button
                type="button"
                className="mobile-nav__close"
                aria-label="Close navigation menu"
                onClick={onClose}
              >
                <X size={22} />
              </button>
            </div>

            <nav className="mobile-nav__links" aria-label="Mobile Pages">
              {navigation.items.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? currentPath === "/"
                    : currentPath.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.4, ease: EDITORIAL_EASE }}
                  >
                    <Link
                      href={item.href}
                      className={`mobile-nav__link ${
                        isActive ? "mobile-nav__link--active" : ""
                      }`}
                      onClick={onClose}
                    >
                      <span className="mobile-nav__index">0{idx + 1}</span>
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mobile-nav__footer">
              <Link
                href={navigation.cta.href}
                className="btn-pill-dark mobile-nav__cta"
                onClick={onClose}
              >
                <span>{navigation.cta.label}</span>
                <span className="btn-arrow" aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              </Link>
              <p className="mobile-nav__tagline">{siteConfig.tagline}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
