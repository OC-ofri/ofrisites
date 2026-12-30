export interface PolicySection {
  /** Optional anchor id, e.g. "data-deletion" */
  id?: string;
  heading: string;
  paras: string[];
  list?: string[];
  after?: string[];
}

export interface PolicyContent {
  badge: string;
  title: string;
  updated: string;
  intro: string;
  sections: PolicySection[];
}

export const CONTACT_EMAIL = 'ofriko.business@gmail.com';

export const policyContent: Record<'en' | 'he', PolicyContent> = {
  en: {
    badge: 'Legal',
    title: 'Privacy Policy',
    updated: 'Last updated: December 31, 2026',
    intro:
      'OKAI builds WhatsApp booking assistants for small businesses. This page explains in plain language what personal data we handle, why, who receives it, and how you can ask us for a copy or for deletion.',
    sections: [
      {
        heading: 'Who we are',
        paras: [
          "OKAI is run by Ofri Koren, sole proprietor (עוסק פטור), registered business name OFRISITES, operating under the brand OKAI, based in Kiryat Malachi, Israel. We are responsible for the data of this website and of chats with OKAI's own assistant. When you message a business that uses an OKAI assistant, that business is responsible for your data, and we process it on its behalf (see section 05). We build WhatsApp booking assistants that let a business's customers book, change and cancel appointments over WhatsApp.",
          `You can contact us about anything in this policy at ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: 'What this policy covers',
        paras: [
          'It covers the WhatsApp booking assistants we build and operate for our client businesses, and this website.',
        ],
      },
      {
        heading: 'What data we process',
        paras: ['When you talk to an OKAI booking assistant on WhatsApp, we process:'],
        list: [
          'Your phone number — the WhatsApp number you message from.',
          'The name you share in the chat, so the business knows who the appointment is for.',
          'Your messages — the content of the conversation between you and the assistant.',
          'Voice notes — if you send one, the recording is turned into text so the assistant can read it. We keep the text as part of the conversation, not the recording.',
          'Your appointment details — the service, date, time and status of your bookings.',
          "WhatsApp profile details, such as your profile name, can arrive with a message's technical data. We do not store them.",
        ],
        after: [
          'Giving these details is your choice; no law requires it. Without a name, a phone number and a time, the bot cannot book for you, and you can always contact the business directly.',
          "From each client business we also process business account details: the business's WhatsApp Business account information, phone numbers and the settings needed to connect and run its assistant.",
          "A business can give the bot a list of numbers it must not answer, for example friends and family. The list holds the phone number and, when known, the name the business gave and Meta's user ID. Messages from these numbers are not kept, except an answer to a time the business offered.",
        ],
      },
      {
        heading: 'Why we process it',
        paras: [
          'We use this data for one purpose: running the booking service — reading your messages so the assistant can reply, booking, changing or cancelling appointments, telling the business about its bookings, recognizing you when you return, and protecting the service from abuse.',
          'We never sell personal data, and we never use it for advertising.',
        ],
      },
      {
        heading: 'We work on behalf of the business you message',
        paras: [
          'The assistant acts for the business you are messaging. That business chose to offer bookings over WhatsApp; OKAI is its technology provider and processes the data on its behalf and under its instructions. The business can see the bookings made through its assistant and the details you shared for them.',
        ],
      },
      {
        heading: 'Who receives the data',
        paras: [
          'To run the service we use a small number of service providers, and each receives only what it needs:',
        ],
        list: [
          'Meta Platforms (WhatsApp Business Platform) — carries the messages between you and the assistant, as WhatsApp always does.',
          "Vercel — hosts the assistant's software.",
          'Supabase — hosts the database where conversations and appointment records are stored.',
          "Anthropic — provides the AI model (Claude) that reads the conversation and drafts the assistant's replies.",
          'Soniox — turns voice notes into text. The recording and its text are deleted from Soniox right after; if that ever fails, Soniox deletes them by itself after 30 days.',
          "The business's calendar service (for example Google Calendar) — for businesses that keep their appointments in an online calendar, each booking (name, service, date, time, phone number and answers to the business's questions) is written into that business's own calendar.",
          "OKAI's support requests (Google Sheets) — when a business that uses our bot writes to OKAI's line for help, a short summary of the request (date, the business's name or the phone number it wrote from, and what it asked for) is saved in OKAI's own Google Sheets file, so the request can be handled.",
        ],
        after: [
          "If you book a call with OKAI through the bot, your name, phone number and what you told the bot about your business are also kept in OKAI's list of inquiries in Google Sheets, so we can call you. They are deleted 12 months after the last contact, or earlier if you ask.",
          "Where the data is processed: our database is in Germany (Frankfurt); hosting, the AI model and voice-note transcription run in the United States; the business's calendar service keeps calendar data in its own data centers; OKAI's support-requests file and list of inquiries are kept by Google (Google LLC, a United States company) in its own data centers.",
          'Beyond these providers and the business you are messaging, we do not share personal data with anyone.',
        ],
      },
      {
        heading: 'Requests from public authorities',
        paras: ['If a public authority asks us for personal data:'],
        list: [
          'We review every such request to check that it is lawful before we respond.',
          'We challenge or refuse a request we consider unlawful.',
          'We disclose only the minimum information necessary to comply.',
          'We keep a record of every such request: the request itself, our response, the legal reasoning, and who was involved.',
        ],
      },
      {
        heading: 'How long we keep data',
        paras: [
          'Chats are deleted 90 days after the last message. An appointment is deleted 12 months after its date. Your name and phone number are deleted 12 months after your last message or appointment. If you ask for deletion, the data is deleted within 30 days.',
          'A number on the list the bot does not answer is kept until the business takes it off, or until we receive a deletion request.',
          'When a business stops using the service, or when we receive a valid deletion request, we delete the related personal data.',
        ],
      },
      {
        heading: 'Access to your data',
        paras: [
          `You can ask us for a copy of the data we hold about you, or ask us to correct it. Email ${CONTACT_EMAIL} and include the WhatsApp phone number you used and the name of the business you messaged, so we can find your data.`,
        ],
      },
      {
        id: 'data-deletion',
        heading: 'Data deletion',
        paras: ['You can ask us to delete your data at any time:'],
        list: [
          `Email ${CONTACT_EMAIL} with the WhatsApp phone number you used and the name of the business you messaged.`,
          'We will confirm your request and delete your conversation history, booking records and contact details from our systems within 30 days.',
          'If you have an upcoming appointment, we will check with you before cancelling it.',
        ],
        after: [
          'You can also send your request to the business you booked with, and we will carry out the deletion for it.',
        ],
      },
      {
        heading: 'This website',
        paras: [
          "This site has no forms and does not ask you for any personal details. Its buttons open a WhatsApp chat with OKAI's own assistant, and this policy applies to that chat too. We count visits to this site with Vercel Web Analytics: which page was opened, which site led to it, whether the WhatsApp button was tapped, an approximate area, and the type of device and browser. It uses no cookies, and the data does not identify you. This site runs no advertising trackers.",
        ],
      },
      {
        heading: 'Changes to this policy',
        paras: [
          `If our practices change, we will update this page and its date. Anything unclear? Write to us: ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
  he: {
    badge: 'משפטי',
    title: 'מדיניות פרטיות',
    updated: 'עדכון אחרון: 31 בדצמבר 2026',
    intro:
      'OKAI בונה עוזרי וואטסאפ לקביעת תורים לעסקים קטנים. העמוד הזה מסביר בשפה פשוטה איזה מידע אישי אנחנו מעבדים, למה, מי מקבל אותו, ואיך אפשר לבקש מאיתנו עותק שלו או את מחיקתו.',
    sections: [
      {
        heading: 'מי אנחנו',
        paras: [
          'את OKAI מפעיל עופרי קורן (Ofri Koren), עוסק פטור, ששם העסק הרשום שלו הוא OFRISITES והוא פועל תחת המותג OKAI, מקרית מלאכי, ישראל. אנחנו אחראים למידע של האתר הזה ושל שיחות עם העוזר של OKAI עצמו. כשאתם כותבים לעסק שמשתמש בעוזר של OKAI, העסק הזה אחראי למידע שלכם, ואנחנו מעבדים אותו בשמו (ראו סעיף 05). אנחנו בונים עוזרי וואטסאפ שמאפשרים ללקוחות של עסק לקבוע, לשנות ולבטל תורים בוואטסאפ.',
          `לכל שאלה על המדיניות הזו אפשר לפנות אלינו: ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: 'מה המדיניות הזו מכסה',
        paras: [
          'היא מכסה את עוזרי הוואטסאפ שאנחנו בונים ומפעילים עבור העסקים הלקוחות שלנו, וגם את האתר הזה.',
        ],
      },
      {
        heading: 'איזה מידע אנחנו מעבדים',
        paras: ['כשמדברים עם עוזר וואטסאפ של OKAI, אנחנו מעבדים:'],
        list: [
          'מספר הטלפון שלכם — המספר שממנו שלחתם הודעה בוואטסאפ.',
          'השם שמסרתם בשיחה, כדי שהעסק יידע למי התור.',
          'ההודעות שלכם — תוכן השיחה ביניכם לבין העוזר.',
          'הודעות קוליות — אם שלחתם הקלטה, היא מומרת לטקסט כדי שהעוזר יוכל לקרוא אותה. אנחנו שומרים את הטקסט כחלק מהשיחה, ולא את ההקלטה.',
          'פרטי התור — השירות, התאריך, השעה והסטטוס של ההזמנות שלכם.',
          'פרטי פרופיל וואטסאפ, כמו שם הפרופיל, יכולים להגיע עם המידע הטכני של הודעה. אנחנו לא שומרים אותם.',
        ],
        after: [
          'מסירת הפרטים היא מרצון, ואין חובה חוקית למסור אותם. בלי שם, מספר טלפון ומועד אי אפשר לקבוע דרך הבוט, ואפשר תמיד לפנות לעסק ישירות.',
          'מכל עסק לקוח אנחנו מעבדים גם פרטי חשבון עסקי: פרטי חשבון הוואטסאפ העסקי שלו, מספרי טלפון וההגדרות שנדרשות כדי לחבר ולהפעיל את העוזר שלו.',
          'עסק יכול לתת לבוט רשימה של מספרים שהבוט לא יענה להם, למשל של חברים ובני משפחה. ברשימה נשמרים מספר הטלפון, ואם ידועים, גם השם שהעסק מסר ומזהה המשתמש של Meta. הודעות מהמספרים האלה לא נשמרות, חוץ מתשובה למועד שהעסק הציע.',
        ],
      },
      {
        heading: 'למה אנחנו מעבדים אותו',
        paras: [
          'אנחנו משתמשים במידע הזה למטרה אחת: הפעלת שירות התורים — קריאת ההודעות כדי שהעוזר יוכל לענות, קביעה, שינוי או ביטול של תורים, עדכון העסק על ההזמנות שלו, זיהוי לקוחות חוזרים, והגנה על השירות מפני שימוש לרעה.',
          'אנחנו אף פעם לא מוכרים מידע אישי, ולא משתמשים בו לפרסום.',
        ],
      },
      {
        heading: 'אנחנו פועלים בשם העסק שאתם מדברים איתו',
        paras: [
          'העוזר פועל עבור העסק שאליו שלחתם הודעה. העסק הוא שבחר להציע קביעת תורים בוואטסאפ; OKAI היא ספקית הטכנולוגיה שלו, ומעבדת את המידע בשמו ולפי הנחיותיו. העסק יכול לראות את התורים שנקבעו דרך העוזר שלו ואת הפרטים שמסרתם עבורם.',
        ],
      },
      {
        heading: 'מי מקבל את המידע',
        paras: [
          'כדי להפעיל את השירות אנחנו נעזרים במספר קטן של ספקי שירות, וכל אחד מקבל רק את מה שהוא צריך:',
        ],
        list: [
          'Meta Platforms (פלטפורמת WhatsApp Business) — מעבירה את ההודעות ביניכם לבין העוזר, כמו בכל שימוש בוואטסאפ.',
          'Vercel — מארחת את התוכנה של העוזר.',
          'Supabase — מארחת את מסד הנתונים שבו נשמרות השיחות ורשומות התורים.',
          'Anthropic — מספקת את מודל ה-AI‏ (Claude) שקורא את השיחה ומנסח את תשובות העוזר.',
          'Soniox — ממירה הודעות קוליות לטקסט. ההקלטה והטקסט נמחקים מ-Soniox מיד אחר כך, ואם זה לא מצליח, Soniox מוחקת אותם בעצמה אחרי 30 יום.',
          'שירות היומן של העסק (למשל יומן Google) — בעסקים שמנהלים את התורים ביומן מקוון, כל תור (שם, שירות, תאריך, שעה, מספר טלפון והתשובות לשאלות של העסק) נרשם ביומן של העסק עצמו.',
          'פניות תמיכה של OKAI ‏(Google Sheets) — כשעסק שמשתמש בבוט שלנו פונה לקו של OKAI לעזרה, סיכום קצר של הפנייה (תאריך, שם העסק או מספר הטלפון שממנו פנה, ומה התבקש) נשמר בקובץ Google Sheets של OKAI, כדי שאפשר יהיה לטפל בה.',
        ],
        after: [
          'קבעתם שיחה עם OKAI דרך הבוט? השם, מספר הטלפון ומה שסיפרתם לבוט על העסק נשמרים גם ברשימת הפניות של OKAI ב-Google Sheets, כדי שנוכל לחזור אליכם. הם נמחקים 12 חודשים אחרי הקשר האחרון, או קודם אם תבקשו.',
          'איפה המידע מעובד: מסד הנתונים שלנו נמצא בגרמניה (פרנקפורט); האירוח, מודל ה-AI והמרת ההודעות הקוליות פועלים בארצות הברית; שירות היומן של העסק שומר את נתוני היומן במרכזי הנתונים שלו; קובץ פניות התמיכה ורשימת הפניות של OKAI נשמרים אצל Google ‏(Google LLC, חברה מארצות הברית) במרכזי הנתונים שלה.',
          'מעבר לספקים האלה ולעסק שאתם מדברים איתו, אנחנו לא משתפים מידע אישי עם אף גורם אחר.',
        ],
      },
      {
        heading: 'פניות מרשויות ציבוריות',
        paras: ['אם רשות ציבורית מבקשת מאיתנו מידע אישי:'],
        list: [
          'אנחנו בודקים כל בקשה כזו לפני שאנחנו עונים, כדי לוודא שהיא חוקית.',
          'על בקשה שנראית לנו לא חוקית אנחנו מערערים, או מסרבים לה.',
          'אנחנו מוסרים רק את המינימום הנדרש כדי לעמוד בבקשה.',
          'אנחנו מתעדים כל בקשה כזו: את הבקשה עצמה, את התשובה שלנו, את הנימוק המשפטי, ואת מי שהיה מעורב בטיפול.',
        ],
      },
      {
        heading: 'כמה זמן אנחנו שומרים את המידע',
        paras: [
          'שיחות נמחקות 90 יום אחרי ההודעה האחרונה. תור נמחק 12 חודשים אחרי המועד שלו. שם ומספר טלפון נמחקים 12 חודשים אחרי הפנייה או התור האחרונים. אם ביקשתם מחיקה, המידע נמחק תוך 30 יום.',
          'מספר ברשימה שהבוט לא עונה לה נשמר עד שהעסק מסיר אותו, או עד שמתקבלת בקשת מחיקה.',
          'כשעסק מפסיק להשתמש בשירות, או כשמתקבלת בקשת מחיקה תקינה, אנחנו מוחקים את המידע האישי הקשור.',
        ],
      },
      {
        heading: 'גישה למידע שלכם',
        paras: [
          `אפשר לבקש מאיתנו עותק של המידע שאנחנו מחזיקים עליכם, או לבקש לתקן אותו. שלחו מייל ל-${CONTACT_EMAIL} וציינו את מספר הוואטסאפ שממנו פניתם ואת שם העסק שאליו שלחתם הודעות, כדי שנוכל לאתר את המידע.`,
        ],
      },
      {
        id: 'data-deletion',
        heading: 'מחיקת מידע',
        paras: ['אפשר לבקש מאיתנו למחוק את המידע שלכם בכל רגע:'],
        list: [
          `שלחו מייל ל-${CONTACT_EMAIL} עם מספר הוואטסאפ שממנו פניתם ושם העסק שאליו שלחתם הודעות.`,
          'נאשר את קבלת הבקשה ונמחק את היסטוריית השיחה, רשומות התורים ופרטי הקשר שלכם מהמערכות שלנו בתוך 30 יום.',
          'אם יש לכם תור קרוב, נבדוק אתכם לפני שנבטל אותו.',
        ],
        after: [
          'אפשר גם להפנות את הבקשה לעסק שקבעתם אצלו, ואנחנו נבצע את המחיקה עבורו.',
        ],
      },
      {
        heading: 'האתר הזה',
        paras: [
          'באתר אין טפסים, והוא לא מבקש מכם שום פרט אישי. הכפתורים באתר פותחים שיחת וואטסאפ עם העוזר של OKAI, והמדיניות הזו חלה גם על השיחה הזו. אנחנו סופרים כניסות לאתר עם Vercel Web Analytics: איזה עמוד נפתח, מאיזה אתר הגיעו אליו, אם נלחץ כפתור הוואטסאפ, אזור משוער, וסוג המכשיר והדפדפן. אין בזה עוגיות, והנתונים לא מזהים אתכם. אין באתר מעקב פרסומי.',
        ],
      },
      {
        heading: 'שינויים במדיניות',
        paras: [
          `אם הנהלים שלנו ישתנו, נעדכן את העמוד הזה ואת תאריך העדכון שלו. משהו לא ברור? כתבו לנו: ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
};
