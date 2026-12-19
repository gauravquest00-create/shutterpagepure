import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { getContactData, getSiteConfig, getSocialLinksData } from "@/lib/data";
import ScrollReveal from "@/components/animations/ScrollReveal";
import EnquiryForm from "@/components/contact/EnquiryForm";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import "./page.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with ShutterPage Photographer to check wedding date availability, custom collections, and destination bookings.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const contact = getContactData();
  const socialLinks = getSocialLinksData();
  const siteConfig = getSiteConfig();

  const mapEmbedSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${
    contact.map.longitude - 0.04
  }%2C${contact.map.latitude - 0.03}%2C${contact.map.longitude + 0.04}%2C${
    contact.map.latitude + 0.03
  }&layer=mapnik&marker=${contact.map.latitude}%2C${contact.map.longitude}`;

  return (
    <div className="contact-page">
      <section className="contact-hero" aria-labelledby="contact-heading">
        <div className="contact-hero__botanical" aria-hidden="true">
          <Image
            src="/images/decorative/botanical-corner.svg"
            alt=""
            width={220}
            height={190}
          />
        </div>

        <div className="container contact-hero__grid">
          {/* Left column: Contact Info matching PURE reference */}
          <ScrollReveal className="contact-info">
            <h1 id="contact-heading" className="contact-info__title">
              {contact.heading}
            </h1>
            <p className="contact-info__subtitle">{contact.subtitle}</p>

            <ul className="contact-info__list">
              <li className="contact-info__item">
                <span className="contact-info__icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="contact-info__value"
                  >
                    {contact.phone}
                  </a>
                  <span className="contact-info__note">{contact.phoneNote}</span>
                </div>
              </li>

              <li className="contact-info__item">
                <span className="contact-info__icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <a href={`mailto:${contact.email}`} className="contact-info__value">
                    {contact.email}
                  </a>
                  <span className="contact-info__note">{contact.emailNote}</span>
                </div>
              </li>

              <li className="contact-info__item">
                <span className="contact-info__icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact-info__value">{contact.studioAddress}</span>
                  <span className="contact-info__note">{contact.studioAddressFull}</span>
                </div>
              </li>

              <li className="contact-info__item">
                <span className="contact-info__icon" aria-hidden="true">
                  <Clock size={18} />
                </span>
                <div>
                  <span className="contact-info__value">Studio Hours</span>
                  <span className="contact-info__note">{contact.studioHours}</span>
                </div>
              </li>
            </ul>

            <div className="contact-info__whatsapp">
              <WhatsAppButton
                phoneNumber={contact.whatsapp.number}
                message={contact.whatsapp.defaultMessage}
                label={contact.whatsapp.buttonLabel}
                variant="inline"
              />
            </div>
          </ScrollReveal>

          {/* Right column: Google Sheets Enquiry Form */}
          <ScrollReveal delay={0.12}>
            <EnquiryForm
              contact={contact}
              googleSheets={siteConfig.integrations.googleSheets}
              brandName={siteConfig.fullBrandName}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Map & Studio Location Section */}
      <section className="contact-map-section" aria-label="Studio Map Location">
        <div className="container">
          <ScrollReveal>
            <div className="contact-map-card">
              <iframe
                title={`Map showing ${contact.studioAddress}`}
                src={mapEmbedSrc}
                className="contact-map-card__iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="contact-map-card__bar">
                <div>
                  <strong className="contact-map-card__city">{contact.studioAddress}</strong>
                  <span className="contact-map-card__full">{contact.studioAddressFull}</span>
                </div>
                <a
                  href={contact.map.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-outline contact-map-card__btn"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Follow Us strip matching PURE reference */}
          <ScrollReveal className="contact-social" delay={0.1}>
            <span className="eyebrow-label">{socialLinks.heading}</span>
            <div className="contact-social__links">
              {socialLinks.links.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social__pill"
                >
                  <span>{social.platform}</span>
                  <span className="contact-social__handle">{social.handle}</span>
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
