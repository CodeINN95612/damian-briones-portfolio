import { profile } from "../data/profile";
import { ui } from "../i18n/ui";
import type { ValidLanguage } from "../i18n/lang";

/** Opens a chat with the first message already written, in the page's language. */
export function whatsappUrl(lang: ValidLanguage) {
  const text = encodeURIComponent(ui[lang].whatsapp.message);
  return `https://wa.me/${profile.phone}?text=${text}`;
}
