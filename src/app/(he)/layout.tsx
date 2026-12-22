import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import VisitCounter from '@/components/VisitCounter';
import { fontVariables } from '@/lib/fonts';
import { botMetadata } from '@/lib/botMetadata';
import '../bot.css';

export const metadata = botMetadata('he');
export const viewport: Viewport = { themeColor: '#0b0c11' };

/** The Hebrew bot page: the site's front door. */
export default function HebrewLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={fontVariables}>
      <body>
        {children}
        <VisitCounter />
      </body>
    </html>
  );
}
