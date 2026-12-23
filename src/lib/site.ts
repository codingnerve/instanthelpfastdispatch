export const SITE_NAME = "InstantHelp FastDispatch";
export const SITE_URL = "https://instanthelpfastdispatch.com";

/** The only place the phone number is set. Swap in the real number to turn on dialling everywhere. */
export const PHONE_DISPLAY = "+1 877 438 1442";

/** Where people can write to us. */
export const EMAIL = "support@instanthelpfastdispatch.com";

/** National Gas Emergency Service. */
export const GAS_EMERGENCY = "0800 111 999";

/** A `tel:` link, or null while the number is still a placeholder. */
export function telHref(display: string): string | null {
  const digits = display.replace(/[\s()-]/g, "");
  return /^\+?\d{10,13}$/.test(digits) ? `tel:${digits}` : null;
}
