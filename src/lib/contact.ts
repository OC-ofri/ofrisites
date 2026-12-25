/**
 * OKAI's public contact details. The one place they are written.
 *
 * Every public page reads the email and the WhatsApp link from here, so a
 * change of number is a one-line change. The privacy policy's text keeps its
 * own copy of the email in `src/content/privacyPolicy.ts`.
 */

/** Public business email. */
export const CONTACT_EMAIL = 'ofriko.business@gmail.com';

/** OKAI's business WhatsApp line (055-294-5982), in international format. */
export const WHATSAPP_NUMBER = '972552945982';

/** The same line as people in Israel read and dial it. */
export const WHATSAPP_NUMBER_LOCAL = '055-294-5982';

/** Link that opens a WhatsApp chat with the OKAI line. */
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/**
 * The same link with a first message already typed for the visitor. The
 * visitor still presses Send. A chat that opens with this text came from the
 * site, which is how visitors from the site are counted.
 */
export function whatsappUrl(firstMessage: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(firstMessage)}`;
}
