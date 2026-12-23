import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { getMotionExitMs } from '@swk/design-system';
import { getActiveMotionScheme, SwkIcon } from '@swk/components';
import { useLocale } from '../i18n';
import { CodeBlock, type CodeTab } from './CodeBlock';
import { SegmentedControl, type SegmentedOption } from './SegmentedControl';

export type ViewportPreset = 'full' | '1024' | '768' | '390';

interface PreviewStageProps {
  title: string;
  description?: string;
  children: ReactNode;
  code?: string;
  codeTabs?: CodeTab[];
  viewport?: ViewportPreset;
  controls?: ReactNode;
  footer?: ReactNode;
  defaultMode?: 'preview' | 'code';
}

const VIEWPORT_WIDTH_MAP: Record<ViewportPreset, string> = {
  full: '100%',
  '1024': '1024px',
  '768': '768px',
  '390': '390px',
};

export function PreviewStage({
  title,
  description,
  children,
  code,
  codeTabs,
  viewport = 'full',
  controls,
  footer,
  defaultMode = 'preview',
}: PreviewStageProps) {
  const { tr } = useLocale();
  const [mode, setMode] = useState<'preview' | 'code'>(defaultMode);
  const [displayedMode, setDisplayedMode] = useState<'preview' | 'code'>(defaultMode);
  const [switchPhase, setSwitchPhase] = useState<'idle' | 'exiting' | 'entering'>('idle');
  const [switchDir, setSwitchDir] = useState<'to-code' | 'to-preview'>('to-code');
  const [shellHeight, setShellHeight] = useState<number | undefined>(undefined);

  const modeOptions = useMemo<readonly SegmentedOption<'preview' | 'code'>[]>(
    () => [
      {
        id: 'preview',
        label: (
          <>
            <SwkIcon name="visibility" size={14} />
            <span>{tr('Превью', 'Preview')}</span>
          </>
        ),
      },
      {
        id: 'code',
        label: (
          <>
            <SwkIcon name="code" size={14} />
            <span>{tr('Код', 'Code')}</span>
          </>
        ),
      },
    ],
    [tr]
  );

  const shellRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const exitTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const hasCode = Boolean(code || (codeTabs && codeTabs.length > 0));

  const clearTimers = () => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => () => clearTimers(), []);

  const handleModeChange = (nextMode: 'preview' | 'code') => {
    if (nextMode === mode) return;
    clearTimers();
    setMode(nextMode);

    const scheme = getActiveMotionScheme();
    const exitMs = getMotionExitMs('fast', scheme);
    if (exitMs <= 0) {
      setDisplayedMode(nextMode);
      setSwitchPhase('idle');
      setShellHeight(undefined);
      return;
    }

    const fromH = shellRef.current?.getBoundingClientRect().height;
    if (fromH && fromH > 0) {
      setShellHeight(Math.round(fromH));
    }

    setSwitchDir(nextMode === 'code' ? 'to-code' : 'to-preview');
    setSwitchPhase('exiting');

    const snappyExit = Math.min(exitMs, 115);
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      setDisplayedMode(nextMode);
      setSwitchPhase('entering');
    }, snappyExit);
  };

  useLayoutEffect(() => {
    if (switchPhase !== 'entering') return;
    const inner = innerRef.current;
    if (!inner) return;

    const targetH = Math.round(inner.scrollHeight);
    const scheme = getActiveMotionScheme();
    const settleMs = scheme === 'reduced' ? 200 : 480;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      if (targetH > 0) {
        setShellHeight(targetH);
      }
      settleTimerRef.current = window.setTimeout(() => {
        settleTimerRef.current = null;
        setShellHeight(undefined);
        setSwitchPhase('idle');
      }, settleMs);
    });
  }, [switchPhase, displayedMode]);

  const animClass =
    switchPhase === 'exiting'
      ? switchDir === 'to-code'
        ? 'is-stage-exiting-left'
        : 'is-stage-exiting-right'
      : switchPhase === 'entering'
        ? switchDir === 'to-code'
          ? 'is-stage-entering-from-right'
          : 'is-stage-entering-from-left'
        : '';

  return (
    <section className="docs-stage">
      <div className="docs-stage__header">
        <div>
          <h3 className="docs-stage__title">{title}</h3>
          {description && <p className="docs-stage__desc">{description}</p>}
        </div>
        {hasCode && (
          <SegmentedControl
            options={modeOptions}
            value={mode}
            onChange={handleModeChange}
            ariaLabel={tr('Переключение превью и кода', 'Preview or code view')}
          />
        )}
      </div>

      <div
        ref={shellRef}
        className={[
          'docs-stage__content-shell',
          shellHeight !== undefined && 'is-animating-height',
        ]
          .filter(Boolean)
          .join(' ')}
        style={shellHeight !== undefined ? { height: `${shellHeight}px` } : undefined}
      >
        <div ref={innerRef} className="docs-stage__content-inner">
          {displayedMode === 'preview' ? (
            <div
              key="preview"
              className={[
                'docs-stage__body',
                controls && 'has-controls',
                animClass,
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <div className="docs-stage__canvas-wrap">
                <div
                  className="docs-stage__canvas"
                  style={{ maxWidth: VIEWPORT_WIDTH_MAP[viewport] }}
                >
                  {viewport !== 'full' && (
                    <div className="docs-stage__viewport-tag">
                      {tr(`Ширина ${viewport}px`, `${viewport}px viewport`)}
                    </div>
                  )}
                  {children}
                </div>
                {footer && <div className="docs-stage__footer">{footer}</div>}
              </div>
              {controls && <aside className="docs-stage__controls">{controls}</aside>}
            </div>
          ) : (
            <div
              key="code"
              className={['docs-stage__code', animClass].filter(Boolean).join(' ')}
            >
              <CodeBlock code={code} tabs={codeTabs} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
