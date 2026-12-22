import { useState, type ReactNode } from 'react';
import { SwkIcon } from '@swk/components';
import { CodeBlock, type CodeTab } from './CodeBlock';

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
  const [mode, setMode] = useState<'preview' | 'code'>(defaultMode);
  const hasCode = Boolean(code || (codeTabs && codeTabs.length > 0));

  return (
    <section className="docs-stage">
      <div className="docs-stage__header">
        <div>
          <h3 className="docs-stage__title">{title}</h3>
          {description && <p className="docs-stage__desc">{description}</p>}
        </div>
        {hasCode && (
          <div className="docs-segmented">
            <button
              type="button"
              className={`docs-segmented__btn ${mode === 'preview' ? 'is-active' : ''}`}
              onClick={() => setMode('preview')}
            >
              <SwkIcon name="visibility" size={14} />
              <span>Preview</span>
            </button>
            <button
              type="button"
              className={`docs-segmented__btn ${mode === 'code' ? 'is-active' : ''}`}
              onClick={() => setMode('code')}
            >
              <SwkIcon name="code" size={14} />
              <span>Code</span>
            </button>
          </div>
        )}
      </div>

      {mode === 'preview' ? (
        <div className={`docs-stage__body ${controls ? 'has-controls' : ''}`}>
          <div className="docs-stage__canvas-wrap">
            <div
              className="docs-stage__canvas"
              style={{ maxWidth: VIEWPORT_WIDTH_MAP[viewport] }}
            >
              {viewport !== 'full' && (
                <div className="docs-stage__viewport-tag">{viewport}px viewport</div>
              )}
              {children}
            </div>
            {footer && <div className="docs-stage__footer">{footer}</div>}
          </div>
          {controls && <aside className="docs-stage__controls">{controls}</aside>}
        </div>
      ) : (
        <div className="docs-stage__code">
          <CodeBlock code={code} tabs={codeTabs} />
        </div>
      )}
    </section>
  );
}
