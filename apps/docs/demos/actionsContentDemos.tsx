import { useState } from 'react';
import {
  Article,
  Badge,
  Base,
  Button,
  Close,
  Comment,
  DescriptionList,
  Divider,
  Heading,
  Label,
  Leader,
  Link,
  List,
  Text,
  Toggle,
  Totop,
} from '@swk/components';
import { PreviewStage } from '../components/PreviewStage';
import type { ComponentDemoEntry } from './types';

export const ACTIONS_CONTENT_DEMOS: Record<string, ComponentDemoEntry> = {
  close: ({ viewport }) => {
    const [closedCount, setClosedCount] = useState(0);
    return (
      <PreviewStage
        title="Close — Sizes & Interactive Dismiss"
        description="Кнопка закрытия для окон, баннеров и карточек с Material Symbols Sharp иконкой close."
        viewport={viewport}
        code={`<Close size="small" onClick={handleClose} />
<Close size="medium" onClick={handleClose} />
<Close size="large" onClick={handleClose} />
<Close disabled />`}
        footer={<span className="docs-muted">Dismiss events triggered: <strong>{closedCount}</strong></span>}
      >
        <div className="docs-row-wrap">
          <Close size="small" onClick={() => setClosedCount((c) => c + 1)} />
          <Close size="medium" onClick={() => setClosedCount((c) => c + 1)} />
          <Close size="large" onClick={() => setClosedCount((c) => c + 1)} />
          <Close disabled />
        </div>
      </PreviewStage>
    );
  },

  link: ({ viewport }) => (
    <PreviewStage
      title="Link — Semantic Variants"
      description="Текстовые ссылки для заголовков, таблиц, метаданных и внешних ресурсов."
      viewport={viewport}
      code={`<Link variant="default">Atmospherics Console</Link>
<Link variant="muted">Muted Reference</Link>
<Link variant="heading">Heading Link</Link>
<Link variant="text">Subtle Text Link</Link>
<Link href="https://getuikit.com/docs/link" external>UIkit Spec</Link>`}
    >
      <div className="docs-row-wrap">
        <Link variant="default" onClick={(e) => e.preventDefault()}>Atmospherics Console</Link>
        <Link variant="muted" onClick={(e) => e.preventDefault()}>Muted Reference</Link>
        <Link variant="heading" onClick={(e) => e.preventDefault()}>Heading Link</Link>
        <Link variant="text" onClick={(e) => e.preventDefault()}>Subtle Text Link</Link>
        <Link href="https://getuikit.com/docs/link" external>UIkit Docs</Link>
      </div>
    </PreviewStage>
  ),

  toggle: ({ viewport }) => {
    const [mode, setMode] = useState<'click' | 'hover'>('click');
    return (
      <PreviewStage
        title="Toggle — Click & Hover Visibility Control"
        description="Переключает видимость привязанной панели по клику или наведению."
        viewport={viewport}
        code={`<Toggle
  mode="${mode}"
  trigger={({ open, toggle }) => (
    <Button variant="primary" icon="tune" onClick={toggle}>
      {open ? 'Hide Diagnostics' : 'Show Diagnostics'}
    </Button>
  )}
>
  Reactor coolant pressure nominal: 101.3 kPa.
</Toggle>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" selected={mode === 'click'} onClick={() => setMode('click')}>
              Click Mode
            </Button>
            <Button size="small" selected={mode === 'hover'} onClick={() => setMode('hover')}>
              Hover Mode
            </Button>
          </div>
          <Toggle
            mode={mode}
            defaultOpen
            trigger={({ open, toggle }) => (
              <Button variant="primary" icon="tune" onClick={toggle}>
                {open ? 'Hide Diagnostics' : 'Show Diagnostics'}
              </Button>
            )}
          >
            <Text variant="secondary">
              Coolant pressure: <strong>101.3 kPa</strong> · Core temperature: <strong>293.1 K</strong>
            </Text>
          </Toggle>
        </div>
      </PreviewStage>
    );
  },

  totop: ({ viewport }) => (
    <PreviewStage
      title="Totop — Scroll Return Control"
      description="Прокрутите контейнер вниз и нажмите кнопку возврата наверх."
      viewport={viewport}
      code={`<Totop targetSelector="#log-scroll-box" label="Top" />
<Totop targetSelector="#log-scroll-box" />`}
    >
      <div className="docs-col-stack">
        <div
          id="demo-totop-scroll"
          style={{
            height: 150,
            overflowY: 'auto',
            border: '1px solid var(--swk-border-default)',
            padding: 12,
            background: 'var(--swk-bg-surface)',
          }}
        >
          <p style={{ marginTop: 0 }}>[00:01] Station boot sequence complete.</p>
          <p>[00:04] Power grid nominal: 1.42 MW.</p>
          <p>[00:09] Cargo shuttle docked at Bay 2.</p>
          <p>[00:14] Atmospherics loop stabilized.</p>
          <p>[00:22] Communications relay synced.</p>
          <div style={{ display: 'flex', gap: 8, paddingTop: 12 }}>
            <Totop targetSelector="#demo-totop-scroll" label="Back to Top" />
            <Totop targetSelector="#demo-totop-scroll" />
          </div>
        </div>
      </div>
    </PreviewStage>
  ),

  base: ({ viewport }) => (
    <PreviewStage
      title="Base — Scoped Prose & Inline Primitives"
      description="Базовое оформление абзацев, inline-кода, клавиш kbd, выделений mark и цитат."
      viewport={viewport}
      code={`<Base>
  <p>Press <kbd>F4</kbd> to open <code>tgui-console</code> and check <mark>sector status</mark>.</p>
  <blockquote>Nanotrasen standard operating guideline #42.</blockquote>
</Base>`}
    >
      <Base>
        <p>
          Нажмите <kbd>F4</kbd> для открытия <code>swk-console</code> и проверьте{' '}
          <mark>приоритетные уведомления</mark> сектора.
        </p>
        <blockquote>
          Все визуальные значения наследуются из дизайн-системы SS14 без локальных хардкодов.
        </blockquote>
        <pre>{`swk.panel.dispatch("power.grid.sync", { voltage: 240 });`}</pre>
      </Base>
    </PreviewStage>
  ),

  heading: ({ viewport }) => (
    <PreviewStage
      title="Heading — Scale & Modifiers"
      description="Четыре размера заголовков и декоративные модификаторы divider, bullet и line."
      viewport={viewport}
      code={`<Heading size="xlarge">XLarge Heading</Heading>
<Heading size="large" modifier="divider">Divider Heading</Heading>
<Heading size="medium" modifier="bullet">Bullet Heading</Heading>
<Heading size="small" modifier="line">Line Heading</Heading>`}
    >
      <div className="docs-col-stack">
        <Heading size="xlarge">Station Telemetry</Heading>
        <Heading size="large" modifier="divider">Engineering Deck</Heading>
        <Heading size="medium" modifier="bullet">Power Distribution</Heading>
        <Heading size="small" modifier="line">Subsystem Status</Heading>
      </div>
    </PreviewStage>
  ),

  text: ({ viewport }) => (
    <PreviewStage
      title="Text — Semantic Roles & Utility Styles"
      description="Семантические цвета текста, моноширинный регистр, метаданные и обрезка truncate."
      viewport={viewport}
      code={`<Text variant="lead">Lead station briefing summary</Text>
<Text variant="meta">TIMESTAMP 00:42:18 · DECK 02</Text>
<Text variant="success">Nominal pressure</Text>
<Text variant="warning">Buffer nearing capacity</Text>
<Text variant="danger">Hull integrity breach</Text>`}
    >
      <div className="docs-col-stack">
        <Text variant="lead">Lead text for console headers and key descriptions.</Text>
        <Text variant="meta">LOG-ID #8841 · SECTOR 04 · 293.15 K</Text>
        <div className="docs-row-wrap">
          <Text as="span" variant="default">Default</Text>
          <Text as="span" variant="secondary">Secondary</Text>
          <Text as="span" variant="muted">Muted</Text>
          <Text as="span" variant="primary">Primary</Text>
          <Text as="span" variant="success">Success</Text>
          <Text as="span" variant="warning">Warning</Text>
          <Text as="span" variant="danger">Danger</Text>
        </div>
        <Text mono uppercase size="small" variant="secondary">
          Monospace uppercase telemetry label
        </Text>
      </div>
    </PreviewStage>
  ),

  article: ({ viewport }) => (
    <PreviewStage
      title="Article — Incident Report / Documentation Block"
      description="Структурированный контейнер для рапортов, сводок и технической документации."
      viewport={viewport}
      code={`<Article
  title="Shift 412 Engineering Summary"
  meta="Chief Engineer · 14 minutes ago · Engineering"
  lead="All primary SMES arrays maintained 98.6% charge across the shift."
  footer={
    <>
      <Label variant="success" shape="chamfer" icon="check_circle">Verified</Label>
      <Badge variant="primary" shape="chamfer" icon="chat">3 notes</Badge>
    </>
  }
>
  Detailed inspection notes...
</Article>`}
    >
      <Article
        title="Shift 412 Engineering Summary"
        meta="Chief Engineer · 14 minutes ago · Engineering"
        lead="Все основные массивы SMES удерживали 98.6% заряда на протяжении смены без просадок."
        footer={
          <>
            <Label variant="success" shape="chamfer" icon="check_circle">Verified</Label>
            <Badge variant="primary" shape="chamfer" icon="chat">3 notes</Badge>
            <Link variant="text" onClick={(e) => e.preventDefault()}>Read full log</Link>
          </>
        }
      >
        Автоматическая диагностика шлюзов подтвердила штатную герметичность в секторах A-D.
        Запланировано обновление прошивки терморегуляторов на следующую смену.
      </Article>
    </PreviewStage>
  ),

  comment: ({ viewport }) => (
    <PreviewStage
      title="Comment — Threaded Radio / Crew Log"
      description="Древовидные сообщения с выделением primary, метаданными и вложенными ответами."
      viewport={viewport}
      code={`<Comment author="Chief Engineer" meta="00:14 · Engineering" primary>
  Reactor output stabilized at 1.8 MW.
</Comment>`}
    >
      <Comment
        author="Chief Engineer"
        meta="00:14 · Engineering Channel"
        avatarIcon="build"
        primary
        actions={<Label variant="highlight">Command</Label>}
        replies={
          <Comment author="Atmos Tech" meta="00:16 · Engineering Channel" avatarIcon="sensors">
            Подтверждаю, контур охлаждения вышел на расчётный расход 42 mol/s.
          </Comment>
        }
      >
        Выходная мощность реактора стабилизирована на 1.8 MW. Переводим резервную линию в режим ожидания.
      </Comment>
    </PreviewStage>
  ),

  'description-list': ({ viewport }) => {
    const [horizontal, setHorizontal] = useState(true);
    return (
      <PreviewStage
        title="Description List — Telemetry Key/Value Pairs"
        description="Списки параметров для карточек объектов, инспектора и консолей."
        viewport={viewport}
        code={`<DescriptionList
  horizontal={${horizontal}}
  divider
  items={[
    { term: 'Station ID', description: 'NT-14-ALPHA' },
    { term: 'Atmosphere', description: '101.3 kPa · 21% O2 / 79% N2' },
    { term: 'Power Load', description: '1,420 kW / 2,000 kW' },
  ]}
/>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" selected={horizontal} onClick={() => setHorizontal(true)}>Horizontal</Button>
            <Button size="small" selected={!horizontal} onClick={() => setHorizontal(false)}>Stacked</Button>
          </div>
          <DescriptionList
            horizontal={horizontal}
            items={[
              { term: 'Station ID', description: <code>NT-14-ALPHA</code> },
              { term: 'Atmosphere', description: '101.3 kPa · 21% O₂ / 79% N₂' },
              { term: 'Power Load', description: '1,420 kW / 2,000 kW (Nominal)' },
              { term: 'Security Level', description: <Label variant="success">Code Green</Label> },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  list: ({ viewport }) => {
    const [style, setStyle] = useState<'divider' | 'striped' | 'disc' | 'decimal'>('divider');
    return (
      <PreviewStage
        title="List — Markers, Dividers & Striped Mode"
        description="Списки для журналов, очередей задач и перечней оборудования."
        viewport={viewport}
        code={`<List
  marker="${style === 'disc' || style === 'decimal' ? style : 'none'}"
  divider={${style === 'divider'}}
  striped={${style === 'striped'}}
  items={['SMES Cell #1', 'Cryo Mixing Loop', 'Cargo Telepad']}
/>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['divider', 'striped', 'disc', 'decimal'] as const).map((m) => (
              <Button key={m} size="small" selected={style === m} onClick={() => setStyle(m)}>
                {m}
              </Button>
            ))}
          </div>
          <List
            marker={style === 'disc' || style === 'decimal' ? style : 'none'}
            divider={style === 'divider'}
            striped={style === 'striped'}
            items={[
              'SMES Substation Cell #01 — 99.2% charged',
              'Cryogenic Coolant Pump — Active (291 K)',
              'Cargo Supply Console — 2 pending orders',
              'Communications Subspace Relay — Online',
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  leader: ({ viewport }) => (
    <PreviewStage
      title="Leader — Manifest & Specification Lines"
      description="Точечная линия-направляющая между названием и числовым значением."
      viewport={viewport}
      code={`<Leader label="Plasma Canister (x2)" value="1,200 cr" />
<Leader label="Insulated Gloves Crate" value="850 cr" />
<Leader label="Engineering Optical Mesons" value="2,400 cr" />`}
    >
      <div className="docs-col-stack">
        <Leader label="Plasma Canister (x2)" value="1,200 cr" />
        <Leader label="Insulated Gloves Crate" value="850 cr" />
        <Leader label="Engineering Optical Mesons" value="2,400 cr" />
        <Leader label="Emergency Oxygen Tank" value="320 cr" />
      </div>
    </PreviewStage>
  ),

  divider: ({ viewport }) => (
    <PreviewStage
      title="Divider — Horizontal, Small, Labeled & Vertical"
      description="Разделители секций, тулбаров и логических групп."
      viewport={viewport}
      code={`<Divider />
<Divider variant="small" />
<Divider variant="icon" icon="bolt" label="Power Bus" />
<Divider variant="vertical" />`}
    >
      <div className="docs-col-stack">
        <Divider />
        <Divider variant="small" />
        <Divider variant="icon" icon="bolt" label="Power Bus" />
        <div className="docs-row-wrap" style={{ height: 32 }}>
          <Text as="span" variant="secondary">Left Panel</Text>
          <Divider variant="vertical" />
          <Text as="span" variant="secondary">Right Panel</Text>
        </div>
      </div>
    </PreviewStage>
  ),
};
