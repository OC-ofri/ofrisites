import type { Benefit } from '@/content/botPage';
import type { ClipName } from '@/lib/clips';
import Clip from './Clip';
import RevealList from './RevealList';
import s from './bot.module.css';

/** The written lines, each with a checkmark that draws itself. */
function Lines({ benefits, className }: { benefits: Benefit[]; className: string }) {
  return (
    <RevealList className={className}>
      {benefits.map((b) => (
        <li key={b.lead} className={s.benefit}>
          <svg className={s.benefitCheck} aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 12.5l5 5 10-10.5" pathLength={1} />
          </svg>
          <p className={s.bodyText}>
            <strong className={s.lead}>{b.lead}</strong>
            {b.rest}
          </p>
        </li>
      ))}
    </RevealList>
  );
}

/** A line that a clip says: the clip for the eye, the same words for screen readers. */
function Shown({ benefit, clip }: { benefit: Benefit; clip: ClipName }) {
  return (
    <div className={s.shown}>
      <Clip name={clip} />
      <p className={s.unseen}>{benefit.lead + benefit.rest}</p>
    </div>
  );
}

/**
 * What a business gets. Lines that have a clip are shown by it, in two columns
 * that stand at different heights; the rest are written under the shorter one.
 * On a phone everything is one column, in the order of the list.
 * With no clips at all (the English page) it is the written list alone.
 */
export default function Benefits({ benefits }: { benefits: Benefit[] }) {
  const written = benefits.filter((b) => !b.clip);
  if (written.length === benefits.length) return <Lines benefits={benefits} className={s.benefits} />;

  const clips = benefits.flatMap((b) => (b.clip ? [<Shown key={b.lead} benefit={b} clip={b.clip} />] : []));
  return (
    <div className={s.showcase}>
      <div className={s.showcaseColumn}>{clips.filter((_, i) => i % 2 === 0)}</div>
      <div className={s.showcaseColumn}>
        {clips.filter((_, i) => i % 2 === 1)}
        <Lines benefits={written} className={s.benefitsAside} />
      </div>
    </div>
  );
}
