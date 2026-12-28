import { profile } from "../data/profile";
import { ui } from "../i18n/ui";
import type { ValidLanguage } from "../i18n/lang";

/** Opens a chat with the first message already written, in the page's language.
    `message` is a key under whatsapp in ui.ts, so a page can open its own. */
export function whatsappUrl(
  lang: ValidLanguage,
  message: keyof (typeof ui)[ValidLanguage]["whatsapp"] = "message",
) {
  const text = encodeURIComponent(ui[lang].whatsapp[message]);
  return `https://wa.me/${profile.phone}?text=${text}`;
}
