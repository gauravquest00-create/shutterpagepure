import Link from "next/link";
import Image from "next/image";
import type {
  ContactData,
  NavigationData,
  SiteConfig,
  SocialLinksData,
} from "@/lib/data/types";
import "./Footer.css";

interface FooterProps {
  siteConfig: SiteConfig;
  navigation: NavigationData;
  contact: ContactData;
  socialLinks: SocialLinksData;
}

export default function Footer({
  siteConfig,
  navigation,
  contact,
  socialLinks,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand-col">
            <Link href="/" className="site-footer__brand">
              <Image
                src={siteConfig.logoPath}
                alt={siteConfig.fullBrandName}
                width={38}
                height={38}
                className="site-footer__logo-img"
              />
              <span className="site-footer__brand-text">
                <span className="site-footer__brand-name">{siteConfig.brandName}</span>
                <span className="site-footer__brand-sub">{siteConfig.brandSubtitle}</span>
              </span>
            </Link>
            <p className="site-footer__tagline">{siteConfig.tagline}</p>
            <p className="site-footer__location">{siteConfig.footer.locationNote}</p>
          </div>

          <div className="site-footer__nav-col">
            <h3 className="site-footer__heading">Explore</h3>
            <ul className="site-footer__list">
              {navigation.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__contact-col">
            <h3 className="site-footer__heading">Studio</h3>
            <ul className="site-footer__list">
              <li>
                <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="site-footer__link">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="site-footer__link">
                  {contact.email}
                </a>
              </li>
              <li className="site-footer__address">{contact.studioAddress}</li>
            </ul>
          </div>

          <div className="site-footer__social-col">
            <h3 className="site-footer__heading">{socialLinks.heading}</h3>
            <ul className="site-footer__list">
              {socialLinks.links.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__link"
                  >
                    {social.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__legal">
            <p className="site-footer__copy">
              &copy; {year} {siteConfig.footer.copyright}
            </p>
            <p className="site-footer__credit">
              {siteConfig.footer.creditLabel}{" "}
              <a
                href={siteConfig.footer.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__credit-link"
              >
                {siteConfig.footer.creditName}
              </a>
            </p>
          </div>
          <p className="site-footer__signature script-accent">{siteConfig.fullBrandName}</p>
        </div>
      </div>
    </footer>
  );
}
