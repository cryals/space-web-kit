import { useState } from 'react';
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  getCategoryLabel,
} from '@swk/design-system';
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
import { useLocale } from '../i18n';
import type { AppRoute } from '../router';

interface OverviewPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  const { locale, tr } = useLocale();
  const [mode, setMode] = useState<'safe' | 'override'>('safe');

  return (
    <div className="docs-page">
      <header className="docs-page-header">
        <div className="docs-page-header__meta">
          <span className="docs-pill">/docs</span>
          <span className="docs-pill">
            {COMPONENT_CATALOG.length} {tr('компонентов', 'Components')}
          </span>
          <span className="docs-pill">
            {tr('SS14 + TGUI + Спецификация S&box', 'SS14 + TGUI + S&box Spec')}
          </span>
        </div>
        <h1 className="docs-h1">
          {tr('Обзор документации', 'Documentation Overview')}
        </h1>
        <p className="docs-lead">
          {locale === 'ru' ? (
            <>
              Полная документация разработчика для <strong>SPACE-WEB-KIT</strong>: трехслойная
              дизайн-система в палитре Space Station 14, эргономика TGstation TGUI, рубленые иконки
              Google Material Symbols Sharp, физика анимаций M3E и спецификации под перенос на
              S&amp;box Razor Panels (Source 2).
            </>
          ) : (
            <>
              Complete developer documentation for <strong>SPACE-WEB-KIT</strong>: a three-layer
              design system built on the Space Station 14 palette, TGstation TGUI density, crisp
              Google Material Symbols Sharp icons, M3E motion physics, and S&amp;box Razor Panels
              (Source 2) porting specs.
            </>
          )}
        </p>
      </header>

      <section className="docs-section">
        <h2 className="docs-h2">
          {tr('Интерактивный пример компонентов', 'Live Component Sampler')}
        </h2>
        <div className="docs-two-col">
          <Card
            title={tr('Консоль управления станцией', 'Station Control Console')}
            badge={
              <Label variant="success" icon="check_circle">
                {tr('В сети', 'Online')}
              </Label>
            }
            footer={
              <div className="docs-row-wrap">
                <Button
                  size="small"
                  variant="primary"
                  icon="power_settings_new"
                  onClick={() => onNavigate({ type: 'docs-component', id: 'button' })}
                >
                  {tr('Документация Button', 'Button Docs')}
                </Button>
                <Button
                  size="small"
                  variant="default"
                  icon="tune"
                  onClick={() => onNavigate({ type: 'docs-tokens' })}
                >
                  {tr('Дизайн-токены', 'Design Tokens')}
                </Button>
              </div>
            }
          >
            <div className="docs-col-stack">
              <div className="docs-row-wrap">
                <ButtonGroup>
                  <Button
                    size="small"
                    icon="shield"
                    selected={mode === 'safe'}
                    onClick={() => setMode('safe')}
                  >
                    {tr('Штатный', 'Safe')}
                  </Button>
                  <Button
                    size="small"
                    icon="bolt"
                    selected={mode === 'override'}
                    onClick={() => setMode('override')}
                  >
                    {tr('Форсаж', 'Override')}
                  </Button>
                </ButtonGroup>
                <Badge variant="primary">81</Badge>
                <Label variant="highlight">
                  {tr('Палитра SS14', 'SS14 Palette')}
                </Label>
              </div>
              <Progress
                value={mode === 'safe' ? 84 : 98}
                variant={mode === 'safe' ? 'primary' : 'warning'}
                label={tr('Нагрузка реактора', 'Reactor Load')}
                showValue
              />
              <Input defaultValue="NT-14-ALPHA" icon="terminal" />
            </div>
          </Card>

          <div className="docs-col-stack">
            <Alert
              variant="primary"
              title={tr('Совместимость с S&box Razor Panels', 'S&box Razor Panels Compatible')}
            >
              {locale === 'ru' ? (
                <>
                  Вся библиотека построена на Flexbox, CSS-переменных <code>--swk-*</code>, тонких
                  1px рамках и без <code>box-shadow: inset</code>.
                </>
              ) : (
                <>
                  The entire library uses Flexbox, <code>--swk-*</code> CSS variables, crisp 1px
                  borders, and zero <code>box-shadow: inset</code> rules.
                </>
              )}
            </Alert>
            <Tab
              items={[
                {
                  id: 'a',
                  label: tr('Слой A · Дизайн-система', 'Layer A · Design System'),
                  icon: 'layers',
                  content: tr(
                    'Примитивы JSON, 2 палитры (Navy / Cyan) с Dark/Light режимом, глобальный переключатель геометрии Chamfer / Sharp и 4 профиля M3E.',
                    'JSON primitives, 2 palettes (Navy / Cyan) with Dark/Light modes, global Chamfer / Sharp geometry switch, and 4 M3E motion profiles.'
                  ),
                },
                {
                  id: 'b',
                  label: tr('Слой B · Веб-документация', 'Layer B · Browser Docs'),
                  icon: 'visibility',
                  content: tr(
                    '81 рабочий интерактивный компонент, Live Preview, тестер ширины экрана, TSX и S&box Razor код.',
                    '81 interactive components, Live Preview, viewport width tester, and side-by-side TSX & S&box Razor code.'
                  ),
                },
                {
                  id: 'c',
                  label: tr('Слой C · Спецификации S&box', 'Layer C · S&box Specs'),
                  icon: 'code',
                  content: tr(
                    'Единые спецификации API, событий, состояний и правил переноса в .razor + .razor.scss.',
                    'Unified API, event, state, and porting specifications for .razor + .razor.scss.'
                  ),
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2 className="docs-h2">
          {tr(
            `Каталог компонентов (${COMPONENT_CATALOG.length})`,
            `Component Directory (${COMPONENT_CATALOG.length})`
          )}
        </h2>
        <div className="docs-three-col">
          {COMPONENT_CATEGORIES.map((cat) => {
            const items = COMPONENT_CATALOG.filter((c) => c.category === cat.id);
            return (
              <div key={cat.id} className="docs-panel">
                <div className="docs-section-head">
                  <h3 className="docs-h3" style={{ margin: 0 }}>
                    {getCategoryLabel(cat.id, locale)}
                  </h3>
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
