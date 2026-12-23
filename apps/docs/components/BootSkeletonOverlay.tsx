import { useEffect, useState } from 'react';
import { getActiveMotionScheme } from '@swk/components';

interface BootSkeletonOverlayProps {
  /** Whether the initial route is the landing page or docs workspace */
  variant: 'home' | 'docs';
}

/**
 * Non-blocking tactical background skeleton wireframe shown briefly on page boot/refresh
 * while the shell, cards, and buttons draw in with M3E staggered choreography.
 * Immediately bypassed when `data-swk-motion="off"`.
 */
export function BootSkeletonOverlay({ variant }: BootSkeletonOverlayProps) {
  const [phase, setPhase] = useState<'active' | 'exiting' | 'done'>(() => {
    return getActiveMotionScheme() === 'off' ? 'done' : 'active';
  });

  useEffect(() => {
    if (phase === 'done') return;
    const scheme = getActiveMotionScheme();
    if (scheme === 'off') {
      setPhase('done');
      return;
    }

    const holdMs = scheme === 'reduced' ? 120 : 250;
    const fadeMs = scheme === 'reduced' ? 160 : 340;

    const exitTimer = window.setTimeout(() => setPhase('exiting'), holdMs);
    const doneTimer = window.setTimeout(() => setPhase('done'), holdMs + fadeMs);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={[
        'docs-boot-skeleton',
        `docs-boot-skeleton--${variant}`,
        phase === 'exiting' && 'is-exiting',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden="true"
    >
      <div className="docs-boot-skeleton__grid" />
      <div className="docs-boot-skeleton__shimmer" />
      {variant === 'docs' ? (
        <div className="docs-boot-skeleton__docs-wire">
          <div className="docs-boot-skeleton__sidebar">
            <span className="docs-boot-skeleton__bar docs-boot-skeleton__bar--search" />
            <span className="docs-boot-skeleton__bar docs-boot-skeleton__bar--sm" />
            <span className="docs-boot-skeleton__bar" />
            <span className="docs-boot-skeleton__bar" />
            <span className="docs-boot-skeleton__bar docs-boot-skeleton__bar--md" />
            <span className="docs-boot-skeleton__bar" />
          </div>
          <div className="docs-boot-skeleton__content">
            <span className="docs-boot-skeleton__bar docs-boot-skeleton__bar--title" />
            <span className="docs-boot-skeleton__bar docs-boot-skeleton__bar--lead" />
            <div className="docs-boot-skeleton__card" />
            <div className="docs-boot-skeleton__row">
              <span className="docs-boot-skeleton__chip" />
              <span className="docs-boot-skeleton__chip" />
              <span className="docs-boot-skeleton__chip" />
            </div>
          </div>
        </div>
      ) : (
        <div className="docs-boot-skeleton__home-wire">
          <div className="docs-boot-skeleton__home-col">
            <span className="docs-boot-skeleton__chip" />
            <span className="docs-boot-skeleton__bar docs-boot-skeleton__bar--hero" />
            <span className="docs-boot-skeleton__bar docs-boot-skeleton__bar--lead" />
            <div className="docs-boot-skeleton__row">
              <span className="docs-boot-skeleton__chip docs-boot-skeleton__chip--lg" />
              <span className="docs-boot-skeleton__chip docs-boot-skeleton__chip--lg" />
            </div>
          </div>
          <div className="docs-boot-skeleton__home-cards">
            <div className="docs-boot-skeleton__card" />
            <div className="docs-boot-skeleton__card" />
          </div>
        </div>
      )}
    </div>
  );
}
