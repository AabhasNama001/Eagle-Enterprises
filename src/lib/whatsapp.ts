import { SITE, WA_MESSAGE } from "./constants";

/** Official click-to-chat link. Number must be international format, digits only. */
export function whatsappUrl(number: string = SITE.phones[0].wa, message: string = WA_MESSAGE): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
