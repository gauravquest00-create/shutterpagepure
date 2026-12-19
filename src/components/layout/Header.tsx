"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import type { NavigationData, SiteConfig } from "@/lib/data/types";
import MobileNavigation from "./MobileNavigation";
import "./Header.css";

interface HeaderProps {
  siteConfig: SiteConfig;
  navigation: NavigationData;
}

export default function Header({ siteConfig, navigation }: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header className={`site-header ${isScrolled ? "site-header--scrolled" : ""}`}>
        <div className="site-header__inner container">
          <Link href="/" className="site-header__brand" aria-label={siteConfig.fullBrandName}>
            <span className="site-header__logo-wrap">
              <Image
                src={siteConfig.logoPath}
                alt={`${siteConfig.fullBrandName} logo`}
                width={32}
                height={32}
                priority
              />
            </span>
            <span className="site-header__brand-text">
              <span className="site-header__brand-name">{siteConfig.brandName}</span>
              <span className="site-header__brand-sub">{siteConfig.brandSubtitle}</span>
            </span>
          </Link>

          <nav className="site-header__nav" aria-label="Primary Navigation">
            <ul className="site-header__nav-list">
              {navigation.items.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`site-header__nav-link ${
                        isActive ? "site-header__nav-link--active" : ""
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <Link href={navigation.cta.href} className="btn-pill-dark site-header__cta">
              <span>{navigation.cta.label}</span>
              <span className="btn-arrow" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </Link>

            <button
              type="button"
              className="site-header__menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        siteConfig={siteConfig}
        navigation={navigation}
        currentPath={pathname}
      />
    </>
  );
}
