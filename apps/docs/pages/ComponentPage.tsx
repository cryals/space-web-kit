import { getComponentSpec } from '@swk/design-system';
import { Icon } from '@swk/components';
import type { ViewportPreset } from '../components/PreviewStage';
import { SpecTable } from '../components/SpecTable';
import { COMPONENT_DEMOS } from '../demos';

interface ComponentPageProps {
  componentId: string;
  viewport: ViewportPreset;
}

export function ComponentPage({ componentId, viewport }: ComponentPageProps) {
  const spec = getComponentSpec(componentId);
  const Demo = COMPONENT_DEMOS[componentId];

  return (
    <div className="docs-page">
      <header className="docs-page-header">
        <div className="docs-page-header__meta">
          <span className="docs-pill">{spec.category}</span>
          <span className="docs-pill">S&amp;box Ready Spec</span>
          <a
            href={spec.uikitReference}
            target="_blank"
            rel="noreferrer"
            className="docs-ext-link"
          >
            UIkit Reference
            <Icon name="open_in_new" size={13} />
          </a>
        </div>
        <h1 className="docs-h1">{spec.name}</h1>
        <p className="docs-lead">{spec.purpose}</p>
      </header>

      {Demo && <Demo viewport={viewport} />}

      <SpecTable spec={spec} />
    </div>
  );
}
