import PolicyPage from '@/components/policy/PolicyPage';
import { policyMetadata } from '@/lib/policyMetadata';

export const metadata = policyMetadata('en');

/** The privacy policy in English, at /privacy: the address on file with Meta. */
export default function PrivacyPolicy() {
  return <PolicyPage lang="en" />;
}
