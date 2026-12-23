import { useRef, useState } from 'react';
import { SwkIcon, useNavigationDirection, useSlidingIndicator } from '@swk/components';
import { useLocale } from '../i18n';

export interface CodeTab {
  id: string;
  label: string;
  code: string;
}

interface CodeBlockProps {
  code?: string;
  tabs?: CodeTab[];
  language?: string;
}

export function CodeBlock({ code, tabs, language = 'tsx' }: CodeBlockProps) {
  const { tr } = useLocale();
  const [activeTabId, setActiveTabId] = useState(tabs?.[0]?.id ?? 'default');
  const [copied, setCopied] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  const activeIdx =
    tabs && tabs.length > 0
      ? Math.max(
          0,
          tabs.findIndex((t) => t.id === activeTabId)
        )
      : 0;
  const { direction, stepKey } = useNavigationDirection(activeIdx);
  const indicator = useSlidingIndicator(tabsRef, activeTabId, '.docs-code__tab.is-active', [
    tabs?.length ?? 0,
  ]);

  const activeCode =
    tabs && tabs.length > 0
      ? (tabs.find((t) => t.id === activeTabId)?.code ?? tabs[0].code)
      : (code ?? '');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="docs-code">
      <div className="docs-code__header">
        <div
          ref={tabsRef}
          className={[
            'docs-code__tabs',
            tabs && tabs.length > 1 && indicator.ready && 'has-indicator',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {tabs && tabs.length > 1 && (
            <span
              className={[
                'docs-code__tab-indicator',
                indicator.animated && 'is-animated',
              ]
                .filter(Boolean)
                .join(' ')}
              style={indicator.style}
              aria-hidden="true"
            />
          )}
          {tabs && tabs.length > 0 ? (
            tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`docs-code__tab ${tab.id === activeTabId ? 'is-active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
              </button>
            ))
          ) : (
            <span className="docs-code__lang">{language}</span>
          )}
        </div>
        <button
          type="button"
          className={`docs-code__copy ${copied ? 'is-copied' : ''}`}
          onClick={handleCopy}
        >
          <span key={copied ? 'check' : 'copy'} className="docs-code__copy-icon">
            <SwkIcon name={copied ? 'check' : 'content_copy'} size={14} />
          </span>
          <span>{copied ? tr('Скопировано', 'Copied') : tr('Копировать', 'Copy')}</span>
        </button>
      </div>
      <pre
        key={`${activeTabId}-${stepKey}`}
        className={[
          'docs-code__pre',
          direction !== 'none' && `docs-code__pre--${direction}`,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <code>{activeCode}</code>
      </pre>
    </div>
  );
}
