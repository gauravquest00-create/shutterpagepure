export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const digitsOnly = phoneNumber.replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digitsOnly}?text=${encoded}`;
}

export function buildEnquiryWhatsAppMessage(fields: {
  name: string;
  email: string;
  phone: string;
  weddingDate: string;
  weddingLocation: string;
  eventType: string;
  message: string;
}): string {
  const lines = [
    "Hello! I would like to enquire about wedding photography.",
    fields.name ? `Name: ${fields.name}` : "",
    fields.email ? `Email: ${fields.email}` : "",
    fields.phone ? `Phone: ${fields.phone}` : "",
    fields.weddingDate ? `Wedding Date: ${fields.weddingDate}` : "",
    fields.weddingLocation ? `Location: ${fields.weddingLocation}` : "",
    fields.eventType ? `Event Type: ${fields.eventType}` : "",
    fields.message ? `Message: ${fields.message}` : "",
  ].filter(Boolean);

  return lines.join("\n");
}
