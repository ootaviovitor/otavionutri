import { siteConfig } from "@/lib/config/site";

export function buildWhatsAppUrl(
  customMessage?: string,
  phoneE164: string = siteConfig.contact.whatsappPhoneE164
): string {
  const digits = phoneE164.replace(/\D/g, "");
  const message = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
