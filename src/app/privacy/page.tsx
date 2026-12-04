import type { Metadata } from 'next';
import PrivacyClient from './PrivacyClient';

export const metadata: Metadata = {
  title: 'Privacy Policy — OKAI',
  description:
    'How OKAI handles personal data in its WhatsApp booking assistants and on this website: what we process, why, who receives it, and how to request access or deletion.',
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
