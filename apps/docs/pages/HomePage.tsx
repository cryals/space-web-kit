import { useState } from 'react';
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  SWK_MOTION_SCHEMES,
  SWK_PALETTES,
  type ComponentCategoryId,
  type SwkColorMode,
  type SwkMotionScheme,
  type SwkPaletteId,
  type SwkShapeMode,
} from '@swk/design-system';
import {
  Alert,
  Badge,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  Countdown,
  getStaggerStyle,
  Icon,
  Iconnav,
  Input,
  Label,
  Modal,
  Progress,
  Range,
  Tab,
  Table,
  Tooltip,
} from '@swk/components';
import { CodeBlock } from '../components/CodeBlock';
import type { AppRoute } from '../router';

interface HomePageProps {
  palette: SwkPaletteId;
  onPaletteChange: (palette: SwkPaletteId) => void;
  colorMode: SwkColorMode;
  onColorModeChange: (mode: SwkColorMode) => void;
  shape: SwkShapeMode;
  onShapeChange: (shape: SwkShapeMode) => void;
  motionScheme: SwkMotionScheme;
  onMotionSchemeChange: (scheme: SwkMotionScheme) => void;
  onNavigate: (route: AppRoute) => void;
}

const SAMPLE_UNITS = [
  { id: 'u1', unit: 'SMES-01', sector: 'Engineering', load: '640 kW', status: 'Online' },
  { id: 'u2', unit: 'ATMOS-04', sector: 'Atmospherics', load: '215 kW', status: 'Online' },
  { id: 'u3', unit: 'SHIELD-02', sector: 'Bridge', load: '890 kW', status: 'Warning' },
];

export function HomePage({
  palette,
  onPaletteChange,
  colorMode,
  onColorModeChange,
  shape,
  onShapeChange,
  motionScheme,
  onMotionSchemeChange,
  onNavigate,
}: HomePageProps) {
  const paletteLabel = SWK_PALETTES.find((p) => p.id === palette)?.name ?? 'Navy';
  // Interactive Hero Collage state
  const [reactorMode, setReactorMode] = useState<'safe' | 'override' | 'lockdown'>('safe');
  const [powerDraw, setPowerDraw] = useState(74);
  const [callsign, setCallsign] = useState('NT-14-ALPHA');
  const [autoVent, setAutoVent] = useState(true);
  const [heroTool, setHeroTool] = useState('terminal');
  const [copiedCmd, setCopiedCmd] = useState(false);

  // Interactive Playground section state
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<string | null>('u1');

  // Interactive 81-component directory filter
  const [activeCategory, setActiveCategory] = useState<'all' | ComponentCategoryId>('all');

  const visibleCatalog =
    activeCategory === 'all'
      ? COMPONENT_CATALOG
      : COMPONENT_CATALOG.filter((c) => c.category === activeCategory);

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText('pnpm add space-web-kit material-symbols');
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1600);
    } catch {
      setCopiedCmd(false);
    }
  };

  const reactorProgress =
    reactorMode === 'safe' ? 68 : reactorMode === 'override' ? 92 : 24;
  const reactorVariant =
    reactorMode === 'safe' ? 'success' : reactorMode === 'override' ? 'warning' : 'danger';
  const reactorLabel =
    reactorMode === 'safe' ? 'NOMINAL' : reactorMode === 'override' ? 'OVERRIDE' : 'LOCKDOWN';

  return (
    <div className="home-root">
      {/* ====================================================================
          1. HERO SECTION — HeroUI-inspired Split Composition + Live Collage
         ==================================================================== */}
      <section className="home-hero">
        <div className="home-hero__glow" aria-hidden="true" />
        <div className="home-container home-hero__grid">
          <div className="home-hero__copy">
            <button
              type="button"
              className="home-eyebrow"
              onClick={() => onNavigate({ type: 'docs-overview' })}
            >
              <span className="home-eyebrow__dot" />
              <span>v1.0 · 81 Components · S&amp;box Razor Ready</span>
              <Icon name="arrow_forward" size={14} />
            </button>

            <h1 className="home-hero__title">
              Make <span className="home-hero__accent">tactical</span> interfaces fast, crisp, and engine-ready.
            </h1>

            <p className="home-hero__lead">
              <strong>SPACE-WEB-KIT</strong> объединяет палитру Space Station 14, высокую плотность TGstation TGUI,
              рубленые иконки Google Material Symbols Sharp и тонкую 1px геометрию - готовый UI Kit для браузера
              и будущего переноса на S&amp;box Razor Panels.
            </p>

            <div className="home-hero__actions">
              <Button
                variant="primary"
                size="large"
                icon="arrow_forward"
                iconPosition="right"
                onClick={() => onNavigate({ type: 'docs-overview' })}
              >
                Get Started
              </Button>
              <Button
                variant="default"
                size="large"
                icon="grid_view"
                onClick={() => onNavigate({ type: 'docs-component', id: 'button' })}
              >
                Explore Components
              </Button>
              <button
                type="button"
                className="home-cli-pill"
                onClick={handleCopyInstall}
                title="Copy install command"
              >
                <span className="home-cli-pill__prompt">$</span>
                <code>pnpm add space-web-kit</code>
                <Icon name={copiedCmd ? 'check' : 'content_copy'} size={14} />
              </button>
            </div>

            <div className="home-hero__metrics">
              <div className="home-metric">
                <strong>81</strong>
                <span>UIkit-aligned components</span>
              </div>
              <div className="home-metric">
                <strong>2</strong>
                <span>Geometry modes (Chamfer / Sharp)</span>
              </div>
              <div className="home-metric">
                <strong>0</strong>
                <span>Inset shadows (S&amp;box safe)</span>
              </div>
            </div>
          </div>

          {/* Right: Real Interactive Floating Component Collage */}
          <div className="home-collage" aria-label="Interactive component preview">
            <div className="home-collage__col">
              {/* Live Reactor Control Card */}
              <Card
                title="Reactor Console"
                size="small"
                badge={
                  <Label variant={reactorVariant} icon={reactorMode === 'lockdown' ? 'lock' : 'bolt'}>
                    {reactorLabel}
                  </Label>
                }
                className="home-collage__card"
              >
                <div className="home-stack-sm">
                  <ButtonGroup fullWidth>
                    <Button
                      size="small"
                      icon="shield"
                      selected={reactorMode === 'safe'}
                      onClick={() => setReactorMode('safe')}
                    >
                      Safe
                    </Button>
                    <Button
                      size="small"
                      icon="bolt"
                      selected={reactorMode === 'override'}
                      onClick={() => setReactorMode('override')}
                    >
                      Override
                    </Button>
                    <Button
                      size="small"
                      variant="danger"
                      icon="warning"
                      selected={reactorMode === 'lockdown'}
                      onClick={() => setReactorMode('lockdown')}
                    >
                      Lock
                    </Button>
                  </ButtonGroup>

                  <Progress
                    value={reactorProgress}
                    variant={reactorVariant}
                    label="Core Output"
                    showValue
                  />

                  <div className="home-inline-meta">
                    <span>Click buttons above to drive live state</span>
                    <Badge variant={reactorVariant}>{reactorProgress * 20} kW</Badge>
                  </div>
                </div>
              </Card>

              {/* Live Shift Timer + Quick Tools Card */}
              <Card title="Shift Telemetry" size="small" className="home-collage__card">
                <div className="home-stack-sm">
                  <Countdown initialSeconds={5420} showDays={false} />
                  <div className="home-toolbar-split">
                    <Iconnav
                      activeId={heroTool}
                      onSelect={setHeroTool}
                      items={[
                        { id: 'terminal', icon: 'terminal', label: 'Terminal' },
                        { id: 'sensors', icon: 'sensors', label: 'Atmos' },
                        { id: 'security', icon: 'security', label: 'Security' },
                        { id: 'settings', icon: 'settings', label: 'Settings' },
                      ]}
                    />
                    <Tooltip content="Material Symbols Sharp" position="top">
                      <Label variant="highlight" icon="memory">
                        {heroTool}
                      </Label>
                    </Tooltip>
                  </div>
                </div>
              </Card>
            </div>

            <div className="home-collage__col home-collage__col--offset">
              {/* Live Form & Tabs Card */}
              <Card
                title="Transponder Config"
                size="small"
                badge={<Badge variant="primary">LIVE</Badge>}
                className="home-collage__card"
              >
                <div className="home-stack-sm">
                  <Input
                    value={callsign}
                    icon="terminal"
                    size="small"
                    onChange={setCallsign}
                    placeholder="Station callsign..."
                  />
                  <div className="home-slider-block">
                    <span className="home-micro-label">GRID ALLOCATION</span>
                    <Range value={powerDraw} min={10} max={100} unit="%" onChange={setPowerDraw} />
                  </div>
                  <Checkbox
                    label="Auto-seal sector firelocks"
                    checked={autoVent}
                    onChange={setAutoVent}
                  />
                  <div className="home-btn-row">
                    <Button
                      size="small"
                      variant="primary"
                      icon="check"
                      onClick={() => onNavigate({ type: 'docs-component', id: 'form' })}
                    >
                      Inspect Form
                    </Button>
                    <Button
                      size="small"
                      variant="ghost"
                      icon="refresh"
                      onClick={() => {
                        setCallsign('NT-14-ALPHA');
                        setPowerDraw(74);
                        setAutoVent(true);
                      }}
                    >
                      Reset
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Live Tabbed Status Card */}
              <div className="home-collage__card home-collage__tabs">
                <Tab
                  items={[
                    {
                      id: 'p1',
                      label: 'Status',
                      icon: 'sensors',
                      content: (
                        <div className="home-stack-xs">
                          <div className="home-kv-line">
                            <span>Atmosphere</span>
                            <code>101.3 kPa</code>
                          </div>
                          <div className="home-kv-line">
                            <span>Callsign</span>
                            <code>{callsign || 'UNSET'}</code>
                          </div>
                          <div className="home-kv-line">
                            <span>Draw</span>
                            <code>{powerDraw * 24} kW</code>
                          </div>
                        </div>
                      ),
                    },
                    {
                      id: 'p2',
                      label: 'Alerts',
                      icon: 'notifications',
                      content: (
                        <Alert variant="success" title="All Sectors Nominal">
                          No breaches detected across decks A-D.
                        </Alert>
                      ),
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. CAPABILITY PILLARS — 4 Crisp Engineering Highlights
         ==================================================================== */}
      <section className="home-section">
        <div className="home-container">
          <div className="home-pillars">
            <article className="home-pillar">
              <div className="home-pillar__icon">
                <Icon name="palette" size={20} />
              </div>
              <h3>SS14 Palette &amp; TGUI Density</h3>
              <p>
                Семантические цвета NanotrasenStylesheet и SystemStylesheet с компактными размерами контролов для сложных консолей.
              </p>
            </article>

            <article className="home-pillar">
              <div className="home-pillar__icon">
                <Icon name="crop_square" size={20} />
              </div>
              <h3>Thin 1px Chamfer Perimeter</h3>
              <p>
                Точная 1px обводка по всему 6-гранному контуру включая 45° фаски и мгновенный переход в строгий режим Sharp.
              </p>
            </article>

            <article className="home-pillar">
              <div className="home-pillar__icon">
                <Icon name="bolt" size={20} />
              </div>
              <h3>Material Symbols Sharp</h3>
              <p>
                Рубленые векторные иконки Google с острыми углами встроены локально - никаких внешних CDN и мягких скруглений.
              </p>
            </article>

            <article className="home-pillar">
              <div className="home-pillar__icon">
                <Icon name="code" size={20} />
              </div>
              <h3>S&amp;box Razor Architecture</h3>
              <p>
                Flexbox (Yoga), CSS-переменные <code>--swk-*</code>, ноль <code>box-shadow: inset</code> и готовые спецификации переноса в <code>.razor</code>.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. LIVE THEME & GEOMETRY PLAYGROUND — HeroUI "Customize" Section
         ==================================================================== */}
      <section className="home-section home-section--tinted">
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <span className="home-kicker">DESIGN SYSTEM</span>
              <h2 className="home-h2">Switch theme and geometry in real time.</h2>
              <p className="home-sub">
                Все 81 компонент читают один слой токенов. Попробуйте переключить палитру SS14 и форму граней прямо здесь.
              </p>
            </div>
            <Button
              variant="default"
              icon="tune"
              onClick={() => onNavigate({ type: 'docs-tokens' })}
            >
              Open Token Inspector
            </Button>
          </div>

          <div className="home-customizer">
            <div className="home-customizer__controls">
              <div className="home-control-group">
                <span className="home-micro-label">PALETTE &amp; MODE</span>
                <div className="home-choice-row">
                  {SWK_PALETTES.map((p) => (
                    <Button
                      key={p.id}
                      size="small"
                      selected={palette === p.id}
                      onClick={() => onPaletteChange(p.id)}
                    >
                      {p.name}
                    </Button>
                  ))}
                  <Button
                    size="small"
                    icon={colorMode === 'dark' ? 'dark_mode' : 'light_mode'}
                    onClick={() => onColorModeChange(colorMode === 'dark' ? 'light' : 'dark')}
                  >
                    {colorMode === 'dark' ? 'Dark' : 'Light'}
                  </Button>
                </div>
              </div>

              <div className="home-control-group">
                <span className="home-micro-label">SURFACE GEOMETRY</span>
                <div className="home-choice-row">
                  <Button
                    size="small"
                    selected={shape === 'nano'}
                    onClick={() => onShapeChange('nano')}
                  >
                    Chamfer
                  </Button>
                  <Button
                    size="small"
                    selected={shape === 'tgui'}
                    onClick={() => onShapeChange('tgui')}
                  >
                    Sharp
                  </Button>
                </div>
              </div>

              <div className="home-control-group">
                <span className="home-micro-label">M3E MOTION PROFILE</span>
                <div className="home-choice-row">
                  {SWK_MOTION_SCHEMES.map((m) => (
                    <Button
                      key={m.id}
                      size="small"
                      selected={motionScheme === m.id}
                      onClick={() => onMotionSchemeChange(m.id)}
                    >
                      {m.shortLabel}
                    </Button>
                  ))}
                </div>
              </div>

              <CodeBlock
                tabs={[
                  {
                    id: 'tsx',
                    label: 'Browser (TSX)',
                    code: `import { Button, ButtonGroup, Card, Progress } from '@swk/components';

export function ReactorPanel() {
  return (
    <Card title="Reactor Core" badge={<Label variant="success">ONLINE</Label>}>
      <ButtonGroup>
        <Button icon="shield" selected>Safe</Button>
        <Button icon="bolt">Override</Button>
        <Button variant="danger" icon="warning">Lock</Button>
      </ButtonGroup>
      <Progress value={84} variant="primary" showValue />
    </Card>
  );
}`,
                  },
                  {
                    id: 'razor',
                    label: 'S&box Razor (Spec)',
                    code: `@namespace SpaceWebKit.UI
@inherits Panel

<SwkCard Title="Reactor Core">
    <SwkButtonGroup>
        <SwkButton Icon="shield" Selected="@true">Safe</SwkButton>
        <SwkButton Icon="bolt">Override</SwkButton>
        <SwkButton Variant="SwkButtonVariant.Danger" Icon="warning">Lock</SwkButton>
    </SwkButtonGroup>
    <SwkProgress Value="@84" ShowValue="@true" />
</SwkCard>`,
                  },
                ]}
              />
            </div>

            <div className="home-customizer__preview">
              <Card
                title="Live Station Console"
                badge={<Label variant="primary">Interactive</Label>}
                footer={
                  <div className="home-btn-row">
                    <Button
                      size="small"
                      variant="primary"
                      icon="open_in_new"
                      onClick={() => setDemoModalOpen(true)}
                    >
                      Test Modal
                    </Button>
                    <Button
                      size="small"
                      variant="default"
                      icon="arrow_forward"
                      iconPosition="right"
                      onClick={() => onNavigate({ type: 'docs-component', id: 'table' })}
                    >
                      Table Docs
                    </Button>
                  </div>
                }
              >
                <div className="home-stack-sm">
                  <Table
                    compact
                    selectable
                    selectedId={selectedRow}
                    onSelectRow={(row) => setSelectedRow(row.id)}
                    columns={[
                      { key: 'unit', header: 'Unit', sortable: true },
                      { key: 'sector', header: 'Sector', sortable: true },
                      { key: 'load', header: 'Load', align: 'right', sortable: true },
                      {
                        key: 'status',
                        header: 'Status',
                        render: (v) => (
                          <Label variant={v === 'Online' ? 'success' : 'warning'}>
                            {String(v)}
                          </Label>
                        ),
                      },
                    ]}
                    rows={SAMPLE_UNITS}
                  />
                  <Alert variant="primary" title="Unified Token Layer">
                    Палитра: <code>{paletteLabel}</code> · режим: <code>{colorMode}</code> · геометрия: <code>{shape === 'nano' ? 'Chamfer' : 'Sharp'}</code> · motion: <code>{motionScheme}</code>.
                  </Alert>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. COMPLETE 81-COMPONENT EXPLORER
         ==================================================================== */}
      <section className="home-section">
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <span className="home-kicker">CATALOG</span>
              <h2 className="home-h2">All {COMPONENT_CATALOG.length} components, ready to inspect.</h2>
              <p className="home-sub">
                Выберите категорию и откройте любую страницу документации с Live Preview, кодом и S&amp;box спецификацией.
              </p>
            </div>
            <Button
              variant="primary"
              icon="menu_book"
              onClick={() => onNavigate({ type: 'docs-overview' })}
            >
              Open Full /docs
            </Button>
          </div>

          <div className="home-cat-tabs">
            <button
              type="button"
              className={`home-cat-tab ${activeCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All ({COMPONENT_CATALOG.length})
            </button>
            {COMPONENT_CATEGORIES.map((cat) => {
              const count = COMPONENT_CATALOG.filter((c) => c.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`home-cat-tab ${activeCategory === cat.id ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="home-catalog-grid">
            {visibleCatalog.map((item, idx) => (
              <button
                key={`${activeCategory}-${item.id}`}
                type="button"
                style={getStaggerStyle(idx, 10)}
                className="home-catalog-card"
                onClick={() => onNavigate({ type: 'docs-component', id: item.id })}
              >
                <div className="home-catalog-card__top">
                  <strong>{item.name}</strong>
                  <Icon name="arrow_forward" size={14} className="home-catalog-card__arrow" />
                </div>
                <p>{item.summary}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. FOOTER
         ==================================================================== */}
      <footer className="home-footer">
        <div className="home-container home-footer__inner">
          <div className="home-footer__brand">
            <span className="docs-brand__mark">SWK</span>
            <span className="docs-brand__name">SPACE-WEB-KIT</span>
            <span className="home-footer__note">
              SS14 + TGUI + UIkit · Architected for S&amp;box Razor Panels
            </span>
          </div>
          <div className="home-footer__links">
            <button type="button" onClick={() => onNavigate({ type: 'docs-overview' })}>
              /docs
            </button>
            <button type="button" onClick={() => onNavigate({ type: 'docs-component', id: 'button' })}>
              Button
            </button>
            <button type="button" onClick={() => onNavigate({ type: 'docs-tokens' })}>
              Design System
            </button>
            <a href="https://getuikit.com/docs/" target="_blank" rel="noreferrer">
              UIkit Reference
            </a>
          </div>
        </div>
      </footer>

      <Modal
        open={demoModalOpen}
        title="Station Telemetry Confirmation"
        onClose={() => setDemoModalOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setDemoModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              icon="arrow_forward"
              iconPosition="right"
              onClick={() => {
                setDemoModalOpen(false);
                onNavigate({ type: 'docs-component', id: 'modal' });
              }}
            >
              Open Modal Docs
            </Button>
          </>
        }
      >
        Модальное окно работает прямо с главной страницы, наследует активную палитру (<code>{paletteLabel} · {colorMode}</code>) и
        геометрию кнопок (<code>{shape === 'nano' ? 'Chamfer' : 'Sharp'}</code>), и закрывается по кнопке, клику по фону или <code>Esc</code>.
      </Modal>
    </div>
  );
}
