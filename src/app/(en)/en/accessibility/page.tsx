import NoticePage from '@/components/policy/NoticePage';
import { noticeMetadata } from '@/lib/noticeMetadata';

export const metadata = noticeMetadata('en');

/** The accessibility notice in English, at /en/accessibility. */
export default function Accessibility() {
  return <NoticePage lang="en" />;
}
