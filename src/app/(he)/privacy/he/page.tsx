import PolicyPage from '@/components/policy/PolicyPage';
import { policyMetadata } from '@/lib/policyMetadata';

export const metadata = policyMetadata('he');

/** The privacy policy in Hebrew, at /privacy/he. */
export default function PrivacyPolicyHebrew() {
  return <PolicyPage lang="he" />;
}
