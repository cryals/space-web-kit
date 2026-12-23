import { useState } from 'react';
import { COMPONENT_CATALOG, COMPONENT_CATEGORIES } from '@swk/design-system';
import {
  Alert,
  Badge,
  Button,
  ButtonGroup,
  Card,
  Input,
  Label,
  Progress,
  Tab,
} from '@swk/components';
import type { AppRoute } from '../router';

interface OverviewPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  const [mode, setMode] = useState<'safe' | 'override'>('safe');

  return (
    <div className="docs-page">
      <header className="docs-page-header">
        <div className="docs-page-header__meta">
          <span className="docs-pill">/docs</span>
          <span className="docs-pill">{COMPONENT_CATALOG.length} Components</span>
          <span className="docs-pill">SS14 + TGUI + S&amp;box Spec</span>
        </div>
        <h1 className="docs-h1">Documentation Overview</h1>
        <p className="docs-lead">
          Полная документация разработчика для <strong>SPACE-WEB-KIT</strong>: трёхслойная дизайн-система в палитре Space Station 14, эргономика TGstation TGUI, рубленые иконки Google Material Symbols Sharp и спецификации под будущий перенос на S&amp;box Razor Panels (Source 2).
        </p>
      </header>

      <section className="docs-section">
        <h2 className="docs-h2">Live Component Sampler</h2>
        <div className="docs-two-col">
          <Card
            title="Station Control Console"
            badge={<Label variant="success" icon="check_circle">Online</Label>}
            footer={
              <div className="docs-row-wrap">
                <Button
                  size="small"
                  variant="primary"
                  icon="power_settings_new"
                  onClick={() => onNavigate({ type: 'docs-component', id: 'button' })}
                >
                  Button Docs
                </Button>
                <Button
                  size="small"
                  variant="default"
                  icon="tune"
                  onClick={() => onNavigate({ type: 'docs-tokens' })}
                >
                  Design Tokens
                </Button>
              </div>
            }
          >
            <div className="docs-col-stack">
              <div className="docs-row-wrap">
                <ButtonGroup>
                  <Button size="small" icon="shield" selected={mode === 'safe'} onClick={() => setMode('safe')}>
                    Safe
                  </Button>
                  <Button size="small" icon="bolt" selected={mode === 'override'} onClick={() => setMode('override')}>
                    Override
                  </Button>
                </ButtonGroup>
                <Badge variant="primary">81</Badge>
                <Label variant="highlight">SS14 Palette</Label>
              </div>
              <Progress
                value={mode === 'safe' ? 84 : 98}
                variant={mode === 'safe' ? 'primary' : 'warning'}
                label="Reactor Load"
                showValue
              />
              <Input defaultValue="NT-14-ALPHA" icon="terminal" />
            </div>
          </Card>

          <div className="docs-col-stack">
            <Alert variant="primary" title="S&box Razor Panels Compatible">
              Вся библиотека построена на Flexbox, CSS-переменных <code>--swk-*</code>, тонких 1px рамках и без <code>box-shadow: inset</code>.
            </Alert>
            <Tab
              items={[
                {
                  id: 'a',
                  label: 'Layer A · Design System',
                  icon: 'layers',
                  content: 'Примитивы JSON, 2 палитры (Navy / Cyan) с Dark/Light режимом, глобальный переключатель геометрии Chamfer / Sharp.',
                },
                {
                  id: 'b',
                  label: 'Layer B · Browser Docs',
                  icon: 'visibility',
                  content: '81 рабочий интерактивный компонент, Live Preview, тестер ширины экрана, TSX и S&box Razor код.',
                },
                {
                  id: 'c',
                  label: 'Layer C · S&box Specs',
                  icon: 'code',
                  content: 'Единые спецификации API, событий, состояний и правил переноса в .razor + .razor.scss.',
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2 className="docs-h2">Component Directory ({COMPONENT_CATALOG.length})</h2>
        <div className="docs-three-col">
          {COMPONENT_CATEGORIES.map((cat) => {
            const items = COMPONENT_CATALOG.filter((c) => c.category === cat.id);
            return (
              <div key={cat.id} className="docs-panel">
                <div className="docs-section-head">
                  <h3 className="docs-h3" style={{ margin: 0 }}>{cat.label}</h3>
                  <Badge variant="default">{items.length}</Badge>
                </div>
                <div className="docs-row-wrap" style={{ gap: 6 }}>
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="docs-dir-chip"
                      onClick={() => onNavigate({ type: 'docs-component', id: item.id })}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
