/**
 * OKAI's public contact details. The one place they are written.
 *
 * Every public page reads the email and the WhatsApp link from here, so a
 * change of number is a one-line change. The privacy page keeps its own
 * constant in `src/app/(legacy)/privacy/content.ts` and is not touched by this file.
 */

/** Public business email. */
export const CONTACT_EMAIL = 'ofriko.business@gmail.com';

/** OKAI's business WhatsApp line (055-294-5982), in international format. */
export const WHATSAPP_NUMBER = '972552945982';

/** Link that opens a WhatsApp chat with the OKAI line. */
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
