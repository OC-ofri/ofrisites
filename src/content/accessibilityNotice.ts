import type { BotLang } from '@/content/botPage';
import { CONTACT_EMAIL, WHATSAPP_NUMBER_LOCAL } from '@/lib/contact';

export interface NoticeContent {
  title: string;
  paras: string[];
}

/**
 * The regulation's number, for an English sentence: the two marks around it
 * keep the Hebrew order (35, then ו, then ז).
 */
const REGULATION = '\u206735ו(ז)\u2069';

/**
 * The accessibility notice: why the site is exempt from the adjustments, and
 * how to get its information another way. A legal text: the Hebrew was approved
 * by Ofri on 25 Dec 2026, word for word. It is true as long as the business is
 * an עוסק פטור; after that the site needs the full standard and a statement.
 */
export const accessibilityNotice: Record<BotLang, NoticeContent> = {
  he: {
    title: 'נגישות',
    paras: [
      'האתר שייך לעסק קטן (עוסק פטור), ולכן הוא פטור מהתאמות נגישות באינטרנט, לפי תקנה 35ו(ז) לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג-2013.',
      `משהו באתר לא נגיש לכם? אפשר לכתוב בוואטסאפ למספר ${WHATSAPP_NUMBER_LOCAL} או במייל ${CONTACT_EMAIL}, ולקבל את המידע שם.`,
    ],
  },
  en: {
    title: 'Accessibility',
    paras: [
      `This website belongs to a small business (a VAT-exempt sole proprietor, עוסק פטור), so it is exempt from website accessibility adjustments, under regulation ${REGULATION} of Israel’s Equal Rights for Persons with Disabilities Regulations (Service Accessibility Adjustments), 5773-2013.`,
      `Is something on the site not accessible to you? You can write on WhatsApp to ${WHATSAPP_NUMBER_LOCAL} or by email to ${CONTACT_EMAIL}, and get the information there.`,
    ],
  },
};
