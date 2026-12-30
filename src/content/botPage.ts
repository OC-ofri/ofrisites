/**
 * Every word of the OKAI bot page, in Hebrew and in English.
 *
 * The Hebrew lines were approved by Ofri on 17 Dec 2026 and go on the page
 * word for word: a change to one of them needs his ok again. The note under
 * the first button and the typed WhatsApp message are his picks of 18 Dec
 * 2026. The English lines are their translation.
 */

import type { ClipName } from '@/lib/clips';

export type BotLang = 'he' | 'en';

/** One "what you get" line: a gold lead phrase and the rest of the sentence. */
export interface Benefit {
  lead: string;
  rest: string;
  /** The motion clip that says this line. The clips speak Hebrew. */
  clip?: ClipName;
}

/**
 * A business that works with OKAI and agreed to be named (clause 10 of the
 * client agreement: the name only, no logo). The name comes off within 7 days
 * when the business asks or when its service ends. Who agreed, and when, is in
 * the OKAI Clients sheet, never here.
 */
export interface Client {
  name: string;
  town: string;
}

/** One bubble of the chat shown inside the phone. */
export interface ChatLine {
  from: 'bot' | 'customer';
  text: string;
}

export interface BotPageContent {
  dir: 'rtl' | 'ltr';
  /** Browser tab and link preview. */
  metaTitle: string;
  metaDescription: string;
  slogan: string;
  /** The link to the page's other language. */
  otherLang: { label: string; href: string; lang: BotLang };
  headline: string;
  sub: string;
  cta: string;
  /** The small line under the first gold button. */
  ctaNote: string;
  /** The message already typed for the visitor when WhatsApp opens. */
  firstMessage: string;
  benefitsTitle: string;
  benefits: Benefit[];
  demoTitle: string;
  demoSub: string;
  /** Screen reader names of the chat's one button. */
  demoPlay: string;
  demoPause: string;
  demoReplay: string;
  stepsTitle: string;
  steps: string[];
  /** Whether the steps and the story of one message also play as clips. */
  clips: boolean;
  clientsTitle: string;
  clients: Client[];
  bottomLine: string;
  /** The footer's links. */
  privacy: string;
  accessibility: string;
}

/** The message already typed for a visitor of the Hebrew page when WhatsApp opens. */
const FIRST_MESSAGE_HE = 'היי, הגעתי מהאתר ואשמח לשמוע על הבוט.';

/**
 * The chat inside the phone: what really happens after a tap on the page's
 * gold button. It opens with the typed message and the OKAI bot's own answer
 * to it; every bot line is copied from the bot's live settings (read on
 * 22 Dec 2026). The customer's answers are examples. The bot speaks Hebrew,
 * so this chat is the same in both languages. The real chat also shows a
 * privacy line at the start and confirms the phone number near the end; both
 * are left out here, so no phone number appears on the site.
 */
export const chatScript: ChatLine[] = [
  { from: 'customer', text: FIRST_MESSAGE_HE },
  { from: 'bot', text: 'היי כיף שהגעת מהאתר!\nאני הבוט של OKAI ואני קובע שיחת היכרות עם עופרי.\nזאת גם הזדמנות טובה בשבילך לראות איך הבוט עובד כלפי לקוחות.\nאיך קוראים לך?' },
  { from: 'customer', text: 'דני' },
  { from: 'bot', text: 'מה תחום העסק, ובאיזה יישוב?' },
  { from: 'customer', text: 'מספרה, באשדוד' },
  { from: 'bot', text: 'איך הלקוחות קובעים תור היום?' },
  { from: 'customer', text: 'בטלפון בעיקר' },
  { from: 'bot', text: 'באיזה יום נוח לך שיחה עם עופרי?' },
  { from: 'customer', text: 'מחר' },
  { from: 'bot', text: 'באיזו שעה?' },
  { from: 'customer', text: '10:00' },
  { from: 'bot', text: 'השיחה נקבעה.' },
];

export const botPage: Record<BotLang, BotPageContent> = {
  he: {
    dir: 'rtl',
    metaTitle: 'OKAI · אף הודעה לא מחכה.',
    metaDescription: 'בוט וואטסאפ שעונה ללקוחות שלכם מיד ומביא לכם את התורים מסודרים. בכל שעה.',
    slogan: 'העסק שלך, חכם יותר',
    otherLang: { label: 'English', href: '/en', lang: 'en' },
    headline: 'אף הודעה לא מחכה.',
    sub: 'בוט וואטסאפ שעונה ללקוחות שלכם מיד ומביא לכם את התורים מסודרים. בכל שעה.',
    cta: 'נסו את הבוט בוואטסאפ',
    ctaNote: 'עונה מיד, גם עכשיו.',
    firstMessage: FIRST_MESSAGE_HE,
    benefitsTitle: 'מה מקבלים עם הבוט של OKAI בוואטסאפ',
    benefits: [
      { lead: 'מענה מיידי', rest: ' לכל הודעת וואטסאפ, בכל שעה.' },
      { lead: 'הלקוחות מבקשים תור בשיחה,', rest: ' והוא מגיע אליכם מסודר: שירות, יום ושעה.', clip: 'order' },
      { lead: 'ביטול או שינוי תור', rest: ' באותה שיחה, בלי טלפונים.' },
      { lead: 'שקט אחרי שעות העבודה:', rest: ' סיימתם לעבוד, הבוט ממשיך לענות ללקוחות, ואתם נחים.', clip: 'quiet' },
      { lead: 'הכול כלול:', rest: ' שינויים בהגדרות ומענה אישי תוך יום עסקים.' },
      { lead: 'בלי התחייבות:', rest: ' מפסיקים בהודעת וואטסאפ אחת.' },
    ],
    demoTitle: 'ככה זה נראה אצל הלקוחות',
    demoSub: 'שיחה עם הבוט של OKAI, מההודעה הראשונה ועד שהמועד נקבע.',
    demoPlay: 'הפעלה',
    demoPause: 'השהיה',
    demoReplay: 'הפעלה מחדש',
    stepsTitle: 'איך מתחילים',
    steps: [
      'כותבים לבוט של OKAI בוואטסאפ וקובעים שיחה קצרה.',
      'מספרים לי על העסק: שעות, שירותים, ואיך קובעים אצלכם תורים היום.',
      'הבוט שלכם מתחיל לענות ללקוחות.',
    ],
    clips: true,
    clientsTitle: 'כבר עובדים עם OKAI',
    clients: [{ name: 'מספרת אסף עטיה', town: 'קריית מלאכי' }],
    bottomLine: 'רוצים לראות איך זה עובד? כתבו לבוט.',
    privacy: 'מדיניות פרטיות',
    accessibility: 'נגישות',
  },
  en: {
    dir: 'ltr',
    metaTitle: 'OKAI · No message waits.',
    metaDescription: 'A WhatsApp bot that answers your customers right away and brings you their appointments in order. At any hour.',
    slogan: 'Your business, smarter',
    otherLang: { label: 'עברית', href: '/', lang: 'he' },
    headline: 'No message waits.',
    sub: 'A WhatsApp bot that answers your customers right away and brings you their appointments in order. At any hour.',
    cta: 'Try the bot on WhatsApp',
    ctaNote: 'Answers right away, even now.',
    firstMessage: 'Hi, I came from the website and would like to hear about the bot.',
    benefitsTitle: 'What you get with OKAI’s WhatsApp bot',
    benefits: [
      { lead: 'An instant answer', rest: ' to every WhatsApp message, at any hour.' },
      { lead: 'Customers ask for an appointment in the chat,', rest: ' and it reaches you in order: service, day and time.' },
      { lead: 'Cancel or change an appointment', rest: ' in the same chat, with no phone calls.' },
      { lead: 'Quiet after working hours:', rest: ' you finish work, the bot keeps answering customers, and you rest.' },
      { lead: 'Everything included:', rest: ' changes to the settings and a personal answer within one business day.' },
      { lead: 'No commitment:', rest: ' you stop with one WhatsApp message.' },
    ],
    demoTitle: 'This is what your customer sees',
    demoSub: 'A chat with OKAI’s bot, from the first message until the time is set.',
    demoPlay: 'Play',
    demoPause: 'Pause',
    demoReplay: 'Play again',
    stepsTitle: 'How to start',
    steps: [
      'Write to OKAI’s bot on WhatsApp and book a short call.',
      'Tell me about the business: hours, services, and how appointments are booked with you today.',
      'Your bot starts answering customers.',
    ],
    clips: false,
    clientsTitle: 'Already working with OKAI',
    clients: [{ name: 'Asaf Atia barbershop', town: 'Kiryat Malachi' }],
    bottomLine: 'Want to see how it works? Write to the bot.',
    privacy: 'Privacy policy',
    accessibility: 'Accessibility',
  },
};

/**
 * The screen for an address that does not exist (src/app/global-not-found.tsx).
 * Hebrew only, like the site's front door. Approved by Ofri on 18 Dec 2026.
 */
export const notFoundPage = {
  title: 'העמוד הזה לא קיים.',
  back: 'חזרה לעמוד הראשי',
} as const;
