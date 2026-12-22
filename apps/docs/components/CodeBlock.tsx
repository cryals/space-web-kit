import { useState } from 'react';
import { SwkIcon } from '@swk/components';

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
  const [activeTabId, setActiveTabId] = useState(tabs?.[0]?.id ?? 'default');
  const [copied, setCopied] = useState(false);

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
        <div className="docs-code__tabs">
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
        <button type="button" className="docs-code__copy" onClick={handleCopy}>
          <SwkIcon name={copied ? 'check' : 'content_copy'} size={14} />
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="docs-code__pre">
        <code>{activeCode}</code>
      </pre>
    </div>
  );
}
