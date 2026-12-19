import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import "./WhatsAppButton.css";

interface WhatsAppButtonProps {
  phoneNumber: string;
  message: string;
  label?: string;
  variant?: "inline" | "floating";
}

export default function WhatsAppButton({
  phoneNumber,
  message,
  label = "Chat on WhatsApp",
  variant = "inline",
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(phoneNumber, message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-btn whatsapp-btn--${variant}`}
      aria-label={label}
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
