'use client';

import { motion } from 'framer-motion';
import { useLang } from '@/context/LangContext';

const content = {
  en: {
    label: 'About OKAI',
    h2: 'We build advantages',
    h2b: 'not just websites',
    p: 'OKAI is a boutique AI agency. We work with ambitious businesses to deliver websites, automations, and AI systems that create real competitive edges — fast.',
  },
  he: {
    label: 'אודות OKAI',
    h2: 'אנחנו בונים יתרון תחרותי',
    h2b: 'לא רק אתרים',
    p: 'OKAI היא סוכנות AI בוטיק. אנחנו עובדים עם עסקים שאפתניים כדי לספק אתרים, אוטומציות ומערכות AI שיוצרות יתרון תחרותי אמיתי — מהר.',
  },
};

export default function About() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <section id="about" className="py-28">
      <div className="max-w-[1600px] mx-auto px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto"
        >
          <div className="label mb-5">{t.label}</div>
          <h2 style={{ fontFamily: 'var(--font-display)', lineHeight: 1.15 }} className="text-5xl lg:text-6xl font-bold text-white mb-6">
            {t.h2}
            <br />
            <span className="italic" style={{ color: 'var(--blue-light)' }}>{t.h2b}</span>
          </h2>
          <p className="text-white/55 leading-relaxed max-w-xl" style={{ fontFamily: 'var(--font-body)' }}>{t.p}</p>
        </motion.div>
      </div>
    </section>
  );
}
