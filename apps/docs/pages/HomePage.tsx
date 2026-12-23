import { useState } from 'react';
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  getCatalogSummary,
  getCategoryLabel,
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
import { useLocale } from '../i18n';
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
  const { locale, tr } = useLocale();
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

  const sampleUnits = [
    {
      id: 'u1',
      unit: 'SMES-01',
      sector: tr('Инженерный', 'Engineering'),
      load: tr('640 кВт', '640 kW'),
      status: 'online',
    },
    {
      id: 'u2',
      unit: 'ATMOS-04',
      sector: tr('Атмосферика', 'Atmospherics'),
      load: tr('215 кВт', '215 kW'),
      status: 'online',
    },
    {
      id: 'u3',
      unit: 'SHIELD-02',
      sector: tr('Мостик', 'Bridge'),
      load: tr('890 кВт', '890 kW'),
      status: 'warning',
    },
  ];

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
    reactorMode === 'safe'
      ? tr('НОРМА', 'NOMINAL')
      : reactorMode === 'override'
        ? tr('ФОРСАЖ', 'OVERRIDE')
        : tr('БЛОКИРОВКА', 'LOCKDOWN');

  const heroToolLabel =
    heroTool === 'terminal'
      ? tr('терминал', 'terminal')
      : heroTool === 'sensors'
        ? tr('датчики', 'sensors')
        : heroTool === 'security'
          ? tr('охрана', 'security')
          : tr('настройки', 'settings');

  const modeLabel = colorMode === 'dark' ? tr('темная', 'dark') : tr('светлая', 'light');

  return (
    <div className="home-root">
      {/* ====================================================================
          1. HERO SECTION - Split Composition + Live Interactive Collage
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
              <span>
                {tr(
                  'v1.0 · 81 компонент · Готов к S&box Razor',
                  'v1.0 · 81 Components · S&box Razor Ready'
                )}
              </span>
              <Icon name="arrow_forward" size={14} />
            </button>

            <h1 className="home-hero__title">
              {locale === 'ru' ? (
                <>
                  Создавайте <span className="home-hero__accent">тактические</span> интерфейсы
                  быстро, четко и для движка.
                </>
              ) : (
                <>
                  Make <span className="home-hero__accent">tactical</span> interfaces fast, crisp,
                  and engine-ready.
                </>
              )}
            </h1>

            <p className="home-hero__lead">
              {locale === 'ru' ? (
                <>
                  <strong>SPACE-WEB-KIT</strong> объединяет палитру Space Station 14, высокую
                  плотность TGstation TGUI, рубленые иконки Google Material Symbols Sharp, пружинную
                  физику M3E и тонкую 1px геометрию - готовый UI Kit для веба и переноса на S&amp;box
                  Razor Panels.
                </>
              ) : (
                <>
                  <strong>SPACE-WEB-KIT</strong> combines the Space Station 14 palette, TGstation
                  TGUI density, sharp Google Material Symbols icons, M3E spring physics, and crisp
                  1px geometry - a production UI Kit for the web and S&amp;box Razor Panels.
                </>
              )}
            </p>

            <div className="home-hero__actions">
              <Button
                variant="primary"
                size="large"
                icon="arrow_forward"
                iconPosition="right"
                onClick={() => onNavigate({ type: 'docs-overview' })}
              >
                {tr('Начать работу', 'Get Started')}
              </Button>
              <Button
                variant="default"
                size="large"
                icon="grid_view"
                onClick={() => onNavigate({ type: 'docs-component', id: 'button' })}
              >
                {tr('Все компоненты', 'Explore Components')}
              </Button>
              <button
                type="button"
                className="home-cli-pill"
                onClick={handleCopyInstall}
                title={tr('Скопировать команду установки', 'Copy install command')}
              >
                <span className="home-cli-pill__prompt">$</span>
                <code>pnpm add space-web-kit</code>
                <Icon name={copiedCmd ? 'check' : 'content_copy'} size={14} />
              </button>
            </div>

            <div className="home-hero__metrics">
              <div className="home-metric">
                <strong>81</strong>
                <span>{tr('компонент по базе UIkit', 'UIkit-aligned components')}</span>
              </div>
              <div className="home-metric">
                <strong>2</strong>
                <span>{tr('режима геометрии (Chamfer / Sharp)', 'geometry modes (Chamfer / Sharp)')}</span>
              </div>
              <div className="home-metric">
                <strong>0</strong>
                <span>{tr('inset-теней (безопасно для S&box)', 'inset shadows (S&box safe)')}</span>
              </div>
            </div>
          </div>

          {/* Right: Real Interactive Floating Component Collage */}
          <div
            className="home-collage"
            aria-label={tr('Интерактивное превью компонентов', 'Interactive component preview')}
          >
            <div className="home-collage__col">
              {/* Live Reactor Control Card */}
              <Card
                title={tr('Консоль реактора', 'Reactor Console')}
                size="small"
                badge={
                  <Label
                    variant={reactorVariant}
                    icon={reactorMode === 'lockdown' ? 'lock' : 'bolt'}
                  >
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
                      {tr('Штатно', 'Safe')}
                    </Button>
                    <Button
                      size="small"
                      icon="bolt"
                      selected={reactorMode === 'override'}
                      onClick={() => setReactorMode('override')}
                    >
                      {tr('Форсаж', 'Override')}
                    </Button>
                    <Button
                      size="small"
                      variant="danger"
                      icon="warning"
                      selected={reactorMode === 'lockdown'}
                      onClick={() => setReactorMode('lockdown')}
                    >
                      {tr('Блок', 'Lock')}
                    </Button>
                  </ButtonGroup>

                  <Progress
                    value={reactorProgress}
                    variant={reactorVariant}
                    label={tr('Выход ядра', 'Core Output')}
                    showValue
                  />

                  <div className="home-inline-meta">
                    <span>
                      {tr(
                        'Нажимайте кнопки выше для смены режима',
                        'Click buttons above to drive live state'
                      )}
                    </span>
                    <Badge variant={reactorVariant}>
                      {reactorProgress * 20} {tr('кВт', 'kW')}
                    </Badge>
                  </div>
                </div>
              </Card>

              {/* Live Shift Timer + Quick Tools Card */}
              <Card
                title={tr('Телеметрия смены', 'Shift Telemetry')}
                size="small"
                className="home-collage__card"
              >
                <div className="home-stack-sm">
                  <Countdown initialSeconds={5420} showDays={false} />
                  <div className="home-toolbar-split">
                    <Iconnav
                      activeId={heroTool}
                      onSelect={setHeroTool}
                      items={[
                        { id: 'terminal', icon: 'terminal', label: tr('Терминал', 'Terminal') },
                        { id: 'sensors', icon: 'sensors', label: tr('Датчики', 'Atmos') },
                        { id: 'security', icon: 'security', label: tr('Охрана', 'Security') },
                        { id: 'settings', icon: 'settings', label: tr('Настройки', 'Settings') },
                      ]}
                    />
                    <Tooltip
                      content={tr('Иконки Material Symbols Sharp', 'Material Symbols Sharp')}
                      position="top"
                    >
                      <Label variant="highlight" icon="memory">
                        {heroToolLabel}
                      </Label>
                    </Tooltip>
                  </div>
                </div>
              </Card>
            </div>

            <div className="home-collage__col home-collage__col--offset">
              {/* Live Form & Tabs Card */}
              <Card
                title={tr('Настройка транспондера', 'Transponder Config')}
                size="small"
                badge={<Badge variant="primary">{tr('ОНЛАЙН', 'LIVE')}</Badge>}
                className="home-collage__card"
              >
                <div className="home-stack-sm">
                  <Input
                    value={callsign}
                    icon="terminal"
                    size="small"
                    onChange={setCallsign}
                    placeholder={tr('Позывной станции...', 'Station callsign...')}
                  />
                  <div className="home-slider-block">
                    <span className="home-micro-label">
                      {tr('РАСПРЕДЕЛЕНИЕ СЕТИ', 'GRID ALLOCATION')}
                    </span>
                    <Range value={powerDraw} min={10} max={100} unit="%" onChange={setPowerDraw} />
                  </div>
                  <Checkbox
                    label={tr('Автогерметизация шлюзов сектора', 'Auto-seal sector firelocks')}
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
                      {tr('Открыть Form', 'Inspect Form')}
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
                      {tr('Сброс', 'Reset')}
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
                      label: tr('Статус', 'Status'),
                      icon: 'sensors',
                      content: (
                        <div className="home-stack-xs">
                          <div className="home-kv-line">
                            <span>{tr('Атмосфера', 'Atmosphere')}</span>
                            <code>{tr('101.3 кПа', '101.3 kPa')}</code>
                          </div>
                          <div className="home-kv-line">
                            <span>{tr('Позывной', 'Callsign')}</span>
                            <code>{callsign || tr('НЕ ЗАДАН', 'UNSET')}</code>
                          </div>
                          <div className="home-kv-line">
                            <span>{tr('Нагрузка', 'Draw')}</span>
                            <code>
                              {powerDraw * 24} {tr('кВт', 'kW')}
                            </code>
                          </div>
                        </div>
                      ),
                    },
                    {
                      id: 'p2',
                      label: tr('Оповещения', 'Alerts'),
                      icon: 'notifications',
                      content: (
                        <Alert
                          variant="success"
                          title={tr('Все сектора в норме', 'All Sectors Nominal')}
                        >
                          {tr(
                            'Нарушений на палубах A-D не обнаружено.',
                            'No breaches detected across decks A-D.'
                          )}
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
          2. CAPABILITY PILLARS - 4 Crisp Engineering Highlights
         ==================================================================== */}
      <section className="home-section">
        <div className="home-container">
          <div className="home-pillars">
            <article className="home-pillar">
              <div className="home-pillar__icon">
                <Icon name="palette" size={20} />
              </div>
              <h3>{tr('Палитры SS14 и плотность TGUI', 'SS14 Palettes & TGUI Density')}</h3>
              <p>
                {tr(
                  'Семантические палитры Navy и Cyan в темном и светлом режимах с компактными пропорциями для сложных консолей.',
                  'Semantic Navy and Cyan palettes across dark and light modes with compact proportions built for dense consoles.'
                )}
              </p>
            </article>

            <article className="home-pillar">
              <div className="home-pillar__icon">
                <Icon name="crop_square" size={20} />
              </div>
              <h3>{tr('Тонкий 1px контур с фасками', 'Thin 1px Chamfer Perimeter')}</h3>
              <p>
                {tr(
                  'Точная 1px обводка по всему 6-гранному контуру включая 45° фаски и мгновенный переход в строгий режим Sharp.',
                  'Pixel-crisp 1px border around all 6 edges including 45° chamfers, with an instant switch to Sharp mode.'
                )}
              </p>
            </article>

            <article className="home-pillar">
              <div className="home-pillar__icon">
                <Icon name="bolt" size={20} />
              </div>
              <h3>{tr('Иконки Material Symbols Sharp', 'Material Symbols Sharp')}</h3>
              <p>
                {tr(
                  'Рубленые векторные иконки Google с острыми углами встроены локально - никаких внешних CDN и мягких скруглений.',
                  'Crisp sharp-corner Google Material vector icons bundled locally - zero external CDN dependency.'
                )}
              </p>
            </article>

            <article className="home-pillar">
              <div className="home-pillar__icon">
                <Icon name="code" size={20} />
              </div>
              <h3>{tr('Архитектура под S&box Razor', 'S&box Razor Architecture')}</h3>
              <p>
                {locale === 'ru' ? (
                  <>
                    Flexbox (Yoga), CSS-переменные <code>--swk-*</code>, ноль{' '}
                    <code>box-shadow: inset</code> и готовые спецификации переноса в{' '}
                    <code>.razor</code>.
                  </>
                ) : (
                  <>
                    Flexbox (Yoga), <code>--swk-*</code> CSS variables, zero{' '}
                    <code>box-shadow: inset</code>, and turnkey porting specs for{' '}
                    <code>.razor</code>.
                  </>
                )}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. LIVE THEME & GEOMETRY PLAYGROUND
         ==================================================================== */}
      <section className="home-section home-section--tinted">
        <div className="home-container">
          <div className="home-section-head">
            <div>
              <span className="home-kicker">
                {tr('ДИЗАЙН-СИСТЕМА', 'DESIGN SYSTEM')}
              </span>
              <h2 className="home-h2">
                {tr(
                  'Переключайте палитру, геометрию и физику на лету.',
                  'Switch palette, geometry, and motion in real time.'
                )}
              </h2>
              <p className="home-sub">
                {tr(
                  'Все 81 компонент читают один слой токенов. Попробуйте переключить палитру, тему и форму граней прямо здесь.',
                  'All 81 components read a single token layer. Try toggling palette, light/dark mode, and corner geometry right here.'
                )}
              </p>
            </div>
            <Button
              variant="default"
              icon="tune"
              onClick={() => onNavigate({ type: 'docs-tokens' })}
            >
              {tr('Открыть инспектор токенов', 'Open Token Inspector')}
            </Button>
          </div>

          <div className="home-customizer">
            <div className="home-customizer__controls">
              <div className="home-control-group">
                <span className="home-micro-label">
                  {tr('ПАЛИТРА И РЕЖИМ', 'PALETTE & MODE')}
                </span>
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
                    {colorMode === 'dark' ? tr('Темная', 'Dark') : tr('Светлая', 'Light')}
                  </Button>
                </div>
              </div>

              <div className="home-control-group">
                <span className="home-micro-label">
                  {tr('ГЕОМЕТРИЯ ГРАНЕЙ', 'SURFACE GEOMETRY')}
                </span>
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
                <span className="home-micro-label">
                  {tr('ПРОФИЛЬ АНИМАЦИЙ M3E', 'M3E MOTION PROFILE')}
                </span>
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
                title={tr('Интерактивная консоль станции', 'Live Station Console')}
                badge={<Label variant="primary">{tr('Интерактив', 'Interactive')}</Label>}
                footer={
                  <div className="home-btn-row">
                    <Button
                      size="small"
                      variant="primary"
                      icon="open_in_new"
                      onClick={() => setDemoModalOpen(true)}
                    >
                      {tr('Открыть Modal', 'Test Modal')}
                    </Button>
                    <Button
                      size="small"
                      variant="default"
                      icon="arrow_forward"
                      iconPosition="right"
                      onClick={() => onNavigate({ type: 'docs-component', id: 'table' })}
                    >
                      {tr('Документация Table', 'Table Docs')}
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
                      { key: 'unit', header: tr('Узел', 'Unit'), sortable: true },
                      { key: 'sector', header: tr('Сектор', 'Sector'), sortable: true },
                      {
                        key: 'load',
                        header: tr('Нагрузка', 'Load'),
                        align: 'right',
                        sortable: true,
                      },
                      {
                        key: 'status',
                        header: tr('Статус', 'Status'),
                        render: (v) => (
                          <Label variant={v === 'online' ? 'success' : 'warning'}>
                            {v === 'online'
                              ? tr('В сети', 'Online')
                              : tr('Внимание', 'Warning')}
                          </Label>
                        ),
                      },
                    ]}
                    rows={sampleUnits}
                  />
                  <Alert
                    variant="primary"
                    title={tr('Единый слой токенов', 'Unified Token Layer')}
                  >
                    {locale === 'ru' ? (
                      <>
                        Палитра: <code>{paletteLabel}</code> · тема: <code>{modeLabel}</code> ·
                        геометрия: <code>{shape === 'nano' ? 'Chamfer' : 'Sharp'}</code> · анимация:{' '}
                        <code>{motionScheme}</code>.
                      </>
                    ) : (
                      <>
                        Palette: <code>{paletteLabel}</code> · mode: <code>{colorMode}</code> ·
                        geometry: <code>{shape === 'nano' ? 'Chamfer' : 'Sharp'}</code> · motion:{' '}
                        <code>{motionScheme}</code>.
                      </>
                    )}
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
              <span className="home-kicker">{tr('КАТАЛОГ', 'CATALOG')}</span>
              <h2 className="home-h2">
                {tr(
                  `Все ${COMPONENT_CATALOG.length} компонент готовы к работе.`,
                  `All ${COMPONENT_CATALOG.length} components, ready to inspect.`
                )}
              </h2>
              <p className="home-sub">
                {tr(
                  'Выберите категорию и откройте любую страницу документации с Live Preview, кодом и S&box спецификацией.',
                  'Filter by category and open any component page with Live Preview, TSX code, and S&box Razor specs.'
                )}
              </p>
            </div>
            <Button
              variant="primary"
              icon="menu_book"
              onClick={() => onNavigate({ type: 'docs-overview' })}
            >
              {tr('Открыть /docs', 'Open Full /docs')}
            </Button>
          </div>

          <div className="home-cat-tabs">
            <button
              type="button"
              className={`home-cat-tab ${activeCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              {tr('Все', 'All')} ({COMPONENT_CATALOG.length})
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
                  {getCategoryLabel(cat.id, locale)} ({count})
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
                <p>{getCatalogSummary(item, locale)}</p>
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
              {tr(
                'SS14 + TGUI + UIkit · Спроектирован под S&box Razor Panels',
                'SS14 + TGUI + UIkit · Architected for S&box Razor Panels'
              )}
            </span>
          </div>
          <div className="home-footer__links">
            <button type="button" onClick={() => onNavigate({ type: 'docs-overview' })}>
              {tr('Документация', '/docs')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'docs-component', id: 'button' })}
            >
              Button
            </button>
            <button type="button" onClick={() => onNavigate({ type: 'docs-tokens' })}>
              {tr('Дизайн-система', 'Design System')}
            </button>
            <a href="https://getuikit.com/docs/" target="_blank" rel="noreferrer">
              {tr('Референс UIkit', 'UIkit Reference')}
            </a>
          </div>
        </div>
      </footer>

      <Modal
        open={demoModalOpen}
        title={tr('Подтверждение телеметрии станции', 'Station Telemetry Confirmation')}
        onClose={() => setDemoModalOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setDemoModalOpen(false)}>
              {tr('Отмена', 'Cancel')}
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
              {tr('Документация Modal', 'Open Modal Docs')}
            </Button>
          </>
        }
      >
        {locale === 'ru' ? (
          <>
            Модальное окно работает прямо с главной страницы, наследует активную палитру (
            <code>
              {paletteLabel} · {modeLabel}
            </code>
            ) и геометрию кнопок (<code>{shape === 'nano' ? 'Chamfer' : 'Sharp'}</code>), и
            закрывается по кнопке, клику по фону или <code>Esc</code>.
          </>
        ) : (
          <>
            This modal works directly from the homepage, inherits the active palette (
            <code>
              {paletteLabel} · {colorMode}
            </code>
            ) and button geometry (<code>{shape === 'nano' ? 'Chamfer' : 'Sharp'}</code>), and closes
            via button, backdrop click, or <code>Esc</code>.
          </>
        )}
      </Modal>
    </div>
  );
}
