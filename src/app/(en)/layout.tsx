import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { heebo } from '@/lib/fonts';
import { botMetadata } from '@/lib/botMetadata';
import '../bot.css';

export const metadata = botMetadata('en');
export const viewport: Viewport = { themeColor: '#0b0c11' };

/** The English version of the bot page, at /en. */
export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={heebo.variable}>
      <body>{children}</body>
    </html>
  );
}
