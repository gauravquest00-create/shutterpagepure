"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail, MessageCircle } from "lucide-react";
import type { ContactData, SiteConfig } from "@/lib/data/types";
import { buildEnquiryWhatsAppMessage, buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import "./EnquiryForm.css";

interface EnquiryFormProps {
  contact: ContactData;
  googleSheets: SiteConfig["integrations"]["googleSheets"];
  brandName: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  weddingDate: string;
  weddingLocation: string;
  eventType: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;
type SubmitStatus = "idle" | "submitting" | "saved" | "demo" | "error";

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  phone: "",
  weddingDate: "",
  weddingLocation: "",
  eventType: "",
  message: "",
};

function isConfiguredWebAppUrl(url: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith("https://script.google.com/macros/s/") &&
    !trimmed.includes("YOUR_DEPLOYED_SCRIPT_ID")
  );
}

export default function EnquiryForm({
  contact,
  googleSheets,
  brandName,
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    eventType: contact.eventTypes[0] ?? "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [submittedPayload, setSubmittedPayload] = useState<FormState | null>(null);
  const [errorBanner, setErrorBanner] = useState<string>("");

  const liveWebAppUrl =
    process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL?.trim() ||
    googleSheets.webAppUrl?.trim() ||
    "";

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.phone.trim() || values.phone.replace(/[^\d]/g, "").length < 8) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!values.weddingDate.trim()) {
      next.weddingDate = "Please select your tentative wedding date.";
    }
    if (!values.weddingLocation.trim()) {
      next.weddingLocation = "Please share your wedding city or venue.";
    }
    if (!values.eventType.trim()) {
      next.eventType = "Please choose an event type.";
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = "Tell us a little about your celebration (at least 10 characters).";
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setErrorBanner("");
    const snapshot = { ...form };
    setSubmittedPayload(snapshot);

    if (!googleSheets.enabled || !isConfiguredWebAppUrl(liveWebAppUrl)) {
      setStatus("demo");
      return;
    }

    setStatus("submitting");
    try {
      await fetch(liveWebAppUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          ...snapshot,
          source: brandName,
        }),
      });

      setStatus("saved");
      setForm({
        ...INITIAL_STATE,
        eventType: contact.eventTypes[0] ?? "",
      });
    } catch {
      setStatus("error");
      setErrorBanner(
        "We could not reach the Google Sheets endpoint right now. Please try again or send your enquiry directly via WhatsApp below."
      );
    }
  };

  const whatsappDirectHref = submittedPayload
    ? buildWhatsAppUrl(
        contact.whatsapp.number,
        buildEnquiryWhatsAppMessage(submittedPayload)
      )
    : "";

  const mailtoHref = submittedPayload
    ? `mailto:${contact.email}?subject=${encodeURIComponent(
        `Wedding Enquiry — ${submittedPayload.name} (${submittedPayload.weddingDate})`
      )}&body=${encodeURIComponent(buildEnquiryWhatsAppMessage(submittedPayload))}`
    : "";

  return (
    <div className="enquiry-form-card">
      <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
        <div className="enquiry-form__row">
          <div className="enquiry-form__field">
            <label htmlFor="enquiry-name" className="enquiry-form__label">
              Your Name *
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              placeholder="e.g. Ananya & Kabir"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              className={`enquiry-form__input ${errors.name ? "enquiry-form__input--error" : ""}`}
            />
            {errors.name && <span className="enquiry-form__error">{errors.name}</span>}
          </div>

          <div className="enquiry-form__field">
            <label htmlFor="enquiry-email" className="enquiry-form__label">
              Your Email *
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              className={`enquiry-form__input ${errors.email ? "enquiry-form__input--error" : ""}`}
            />
            {errors.email && <span className="enquiry-form__error">{errors.email}</span>}
          </div>
        </div>

        <div className="enquiry-form__row">
          <div className="enquiry-form__field">
            <label htmlFor="enquiry-phone" className="enquiry-form__label">
              Phone / WhatsApp *
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              className={`enquiry-form__input ${errors.phone ? "enquiry-form__input--error" : ""}`}
            />
            {errors.phone && <span className="enquiry-form__error">{errors.phone}</span>}
          </div>

          <div className="enquiry-form__field">
            <label htmlFor="enquiry-date" className="enquiry-form__label">
              Wedding Date *
            </label>
            <input
              id="enquiry-date"
              name="weddingDate"
              type="date"
              value={form.weddingDate}
              onChange={(e) => handleChange("weddingDate", e.target.value)}
              aria-invalid={Boolean(errors.weddingDate)}
              className={`enquiry-form__input ${
                errors.weddingDate ? "enquiry-form__input--error" : ""
              }`}
            />
            {errors.weddingDate && (
              <span className="enquiry-form__error">{errors.weddingDate}</span>
            )}
          </div>
        </div>

        <div className="enquiry-form__row">
          <div className="enquiry-form__field">
            <label htmlFor="enquiry-location" className="enquiry-form__label">
              Wedding Location *
            </label>
            <input
              id="enquiry-location"
              name="weddingLocation"
              type="text"
              placeholder="City or Venue (e.g. Udaipur)"
              value={form.weddingLocation}
              onChange={(e) => handleChange("weddingLocation", e.target.value)}
              aria-invalid={Boolean(errors.weddingLocation)}
              className={`enquiry-form__input ${
                errors.weddingLocation ? "enquiry-form__input--error" : ""
              }`}
            />
            {errors.weddingLocation && (
              <span className="enquiry-form__error">{errors.weddingLocation}</span>
            )}
          </div>

          <div className="enquiry-form__field">
            <label htmlFor="enquiry-event-type" className="enquiry-form__label">
              Event Type *
            </label>
            <select
              id="enquiry-event-type"
              name="eventType"
              value={form.eventType}
              onChange={(e) => handleChange("eventType", e.target.value)}
              aria-invalid={Boolean(errors.eventType)}
              className={`enquiry-form__input ${
                errors.eventType ? "enquiry-form__input--error" : ""
              }`}
            >
              {contact.eventTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.eventType && (
              <span className="enquiry-form__error">{errors.eventType}</span>
            )}
          </div>
        </div>

        <div className="enquiry-form__field">
          <label htmlFor="enquiry-message" className="enquiry-form__label">
            Your Message *
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            placeholder="Tell us about your celebrations, guest count, and photography vision..."
            value={form.message}
            onChange={(e) => handleChange("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            className={`enquiry-form__input enquiry-form__textarea ${
              errors.message ? "enquiry-form__input--error" : ""
            }`}
          />
          {errors.message && <span className="enquiry-form__error">{errors.message}</span>}
        </div>

        <button
          type="submit"
          className="btn-pill-dark enquiry-form__submit"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <>
              <Loader2 size={16} className="enquiry-form__spinner" aria-hidden="true" />
              <span>Saving Enquiry...</span>
            </>
          ) : (
            <>
              <span>{contact.form.submitLabel}</span>
              <span className="btn-arrow" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </>
          )}
        </button>
      </form>

      {status === "saved" && submittedPayload && (
        <div className="enquiry-form__demo-panel enquiry-form__demo-panel--success" role="status" aria-live="polite">
          <div className="enquiry-form__demo-head">
            <CheckCircle2 size={20} aria-hidden="true" />
            <strong>Enquiry Saved Successfully</strong>
          </div>
          <p className="enquiry-form__demo-note">{contact.form.successMessage}</p>
          <div className="enquiry-form__demo-actions">
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-dark"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Also Send on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {status === "demo" && submittedPayload && (
        <div className="enquiry-form__demo-panel" role="status" aria-live="polite">
          <div className="enquiry-form__demo-head">
            <CheckCircle2 size={20} aria-hidden="true" />
            <strong>Enquiry Validated (Connect Google Sheet to Store Live)</strong>
          </div>
          <p className="enquiry-form__demo-note">{contact.form.demoNotice}</p>
          <div className="enquiry-form__demo-actions">
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-dark"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>
            <a href={mailtoHref} className="btn-pill-outline">
              <Mail size={15} aria-hidden="true" />
              <span>Open in Email App</span>
            </a>
          </div>
        </div>
      )}

      {status === "error" && submittedPayload && (
        <div className="enquiry-form__demo-panel enquiry-form__demo-panel--error" role="alert">
          <div className="enquiry-form__demo-head">
            <AlertCircle size={20} aria-hidden="true" />
            <strong>Could Not Save Automatically</strong>
          </div>
          <p className="enquiry-form__demo-note">{errorBanner}</p>
          <div className="enquiry-form__demo-actions">
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-dark"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>
            <a href={mailtoHref} className="btn-pill-outline">
              <Mail size={15} aria-hidden="true" />
              <span>Open in Email App</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
