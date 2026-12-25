import NoticePage from '@/components/policy/NoticePage';
import { noticeMetadata } from '@/lib/noticeMetadata';

export const metadata = noticeMetadata('he');

/** The accessibility notice in Hebrew, at /accessibility. */
export default function AccessibilityHebrew() {
  return <NoticePage lang="he" />;
}
