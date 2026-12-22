import { whatsappUrl } from '@/lib/contact';

/**
 * okaibook.com/bot: the short address for OKAI's profiles and printed cards.
 * It opens the bot's chat on WhatsApp with a first message already typed.
 *
 * - 307 (temporary), so browsers don't remember it and the target can change.
 * - What an app adds to the link (Instagram's utm_source, fbclid) is dropped:
 *   a redirect in next.config would pass it on to WhatsApp.
 * - It is not the site's own first message (`FIRST_MESSAGE_HE`), so a chat
 *   that starts here is not counted as one from the site.
 */
const FIRST_MESSAGE = 'היי, אשמח לשמוע על הבוט.';

export function GET(): Response {
  return new Response(null, {
    status: 307,
    headers: { Location: whatsappUrl(FIRST_MESSAGE), 'X-Robots-Tag': 'noindex' },
  });
}
