import { useState } from 'react';
import {
  evaluateM3Spring,
  SWK_MOTION_EXPRESSIVE,
  SWK_MOTION_STANDARD,
  type SwkMotionTokenSpec,
} from '@swk/design-system';
import {
  Animation,
  Background,
  Button,
  Cover,
  Drop,
  Dropbar,
  Dropdown,
  FEATURED_MATERIAL_ICONS,
  Icon,
  Image,
  Label,
  Lightbox,
  Marker,
  Modal,
  Offcanvas,
  Overlay,
  Parallax,
  Scrollspy,
  ScrollTrigger,
  Slider,
  Slideshow,
  Svg,
  Tile,
  Tooltip,
  Transition,
  Video,
  type SwkAnimationType,
} from '@swk/components';
import { PreviewStage } from '../components/PreviewStage';
import type { ComponentDemoEntry } from './types';

export const OVERLAYS_MEDIA_DEMOS: Record<string, ComponentDemoEntry> = {
  modal: ({ viewport }) => {
    const [open, setOpen] = useState(false);
    const [size, setSize] = useState<'default' | 'large' | 'full'>('default');
    return (
      <PreviewStage
        title="Modal — Interactive Dialog (Esc / Backdrop Close)"
        viewport={viewport}
        code={`<Modal open={open} size="${size}" title="Confirm Reactor Purge" onClose={() => setOpen(false)}>...</Modal>`}
      >
        <div className="docs-row-wrap">
          <Button variant="primary" icon="open_in_new" onClick={() => { setSize('default'); setOpen(true); }}>
            Open Modal
          </Button>
          <Button variant="secondary" onClick={() => { setSize('large'); setOpen(true); }}>
            Large Modal
          </Button>
          <Button variant="default" onClick={() => { setSize('full'); setOpen(true); }}>
            Fullscreen Modal
          </Button>
        </div>
        <Modal
          open={open}
          size={size}
          title="Confirm Airlock Override"
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="danger" icon="warning" onClick={() => setOpen(false)}>Confirm Override</Button>
            </>
          }
        >
          Вы действительно хотите принудительно разблокировать внешний шлюз сектора 04?
          Убедитесь, что давление в камере выровнено.
        </Modal>
      </PreviewStage>
    );
  },

  offcanvas: ({ viewport }) => {
    const [open, setOpen] = useState(false);
    const [side, setSide] = useState<'left' | 'right'>('right');
    return (
      <PreviewStage
        title="Off-canvas — Slide-Over Drawer Panel"
        viewport={viewport}
        code={`<Offcanvas open={open} side="${side}" title="Inspector Drawer" onClose={() => setOpen(false)}>...</Offcanvas>`}
      >
        <div className="docs-row-wrap">
          <Button variant="primary" icon="menu" onClick={() => { setSide('left'); setOpen(true); }}>
            Open Left Drawer
          </Button>
          <Button variant="secondary" icon="tune" onClick={() => { setSide('right'); setOpen(true); }}>
            Open Right Drawer
          </Button>
        </div>
        <Offcanvas open={open} side={side} title="Subsystem Inspector" onClose={() => setOpen(false)}>
          <p style={{ marginTop: 0 }}>
            Боковая выдвижная панель для фильтров, инспектора свойств или навигации.
          </p>
          <Button variant="primary" fullWidth icon="check" onClick={() => setOpen(false)}>
            Apply Settings
          </Button>
        </Offcanvas>
      </PreviewStage>
    );
  },

  dropdown: ({ viewport }) => {
    const [last, setLast] = useState('None');
    const [mode, setMode] = useState<'click' | 'hover' | 'click, hover'>('click');
    const [size, setSize] = useState<'default' | 'large'>('default');
    const [anim, setAnim] = useState<'fade' | 'slide-top' | 'scale-up'>('fade');

    const baseItems = [
      { id: 'h1', type: 'header' as const, label: 'Reactor' },
      { id: 'sync', label: 'Sync Telemetry', icon: 'refresh', shortcut: 'F5', active: true },
      { id: 'config', label: 'Configure Valves', icon: 'tune', description: 'Pressure & flow limits' },
      { id: 'd1', type: 'divider' as const },
      { id: 'purge', label: 'Emergency Purge', icon: 'delete', danger: true, shortcut: 'Ctrl+P' },
    ];

    return (
      <div className="docs-examples-stack">
        <PreviewStage
          title="Dropdown — Modes, Positions, Large Modifier & Multi-Column Grid"
          description="Вариативность UIkit Dropdown: клик / наведение с hover-мостом, 12 позиций, многоколоночная сетка и горячие клавиши."
          viewport={viewport}
          code={`<Dropdown mode="${mode}" size="${size}" animation="${anim}" position="bottom-left" trigger={<Button>Console Actions</Button>} items={items} />`}
          footer={<span className="docs-muted">Action triggered: <code>{last}</code></span>}
        >
          <div className="docs-col-stack">
            <div className="docs-row-wrap">
              {(['click', 'hover', 'click, hover'] as const).map((m) => (
                <Button key={m} size="small" selected={mode === m} onClick={() => setMode(m)}>
                  mode: {m}
                </Button>
              ))}
              {(['default', 'large'] as const).map((sz) => (
                <Button key={sz} size="small" variant="secondary" selected={size === sz} onClick={() => setSize(sz)}>
                  size: {sz}
                </Button>
              ))}
              {(['fade', 'slide-top', 'scale-up'] as const).map((a) => (
                <Button key={a} size="small" variant="ghost" selected={anim === a} onClick={() => setAnim(a)}>
                  {a}
                </Button>
              ))}
            </div>
            <div className="docs-row-wrap" style={{ gap: 12 }}>
              <Dropdown
                mode={mode}
                size={size}
                animation={anim}
                position="bottom-left"
                trigger={<Button variant="primary" icon="expand_more" iconPosition="right">Console Actions</Button>}
                onSelect={setLast}
                items={baseItems}
              />
              <Dropdown
                mode={mode}
                size={size}
                animation={anim}
                position="bottom-center"
                trigger={<Button variant="secondary" icon="grid_view">2-Column Grid</Button>}
                onSelect={setLast}
                columns={[
                  {
                    title: 'Subsystems',
                    items: [
                      { id: 'smes', label: 'SMES Array', icon: 'bolt', active: true },
                      { id: 'vents', label: 'Air Vents', icon: 'sensors' },
                    ],
                  },
                  {
                    title: 'Overrides',
                    items: [
                      { id: 'bolts', label: 'Door Bolts', icon: 'lock' },
                      { id: 'scram', label: 'SCRAM Core', icon: 'warning', danger: true },
                    ],
                  },
                ]}
              />
              <Dropdown
                mode={mode}
                size={size}
                animation={anim}
                position="top-right"
                trigger={<Button variant="default">Top Right</Button>}
                onSelect={setLast}
                items={baseItems}
              />
              <Dropdown
                mode={mode}
                size={size}
                animation={anim}
                position="right-top"
                trigger={<Button variant="default">Right Top</Button>}
                onSelect={setLast}
                items={baseItems}
              />
            </div>
          </div>
        </PreviewStage>
      </div>
    );
  },

  drop: ({ viewport }) => {
    const [width, setWidth] = useState<'default' | 'medium' | 'large'>('default');
    return (
      <PreviewStage
        title="Drop — Click/Hover Modes, 12 Positions & Widths"
        description="Свободная всплывающая панель с защитным hover-мостом, фиксацией клика и выбором ширины (UIkit Drop)."
        viewport={viewport}
        code={`<Drop mode="click" position="bottom-left" width="${width}" trigger={<Button>Click Drop</Button>}>...</Drop>
<Drop mode="hover" position="bottom-center" trigger={<Button variant="secondary">Hover Drop</Button>}>...</Drop>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['default', 'medium', 'large'] as const).map((w) => (
              <Button key={w} size="small" selected={width === w} onClick={() => setWidth(w)}>
                width: {w}
              </Button>
            ))}
          </div>
          <div className="docs-row-wrap" style={{ gap: 12 }}>
            <Drop mode="click" position="bottom-left" width={width} trigger={<Button variant="primary">Click Drop</Button>}>
              <strong>Diagnostics Card</strong>
              <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--swk-text-secondary)' }}>
                Остаётся открытым при отведении мыши; закрывается кликом снаружи или Esc.
              </p>
            </Drop>
            <Drop mode="hover" position="bottom-center" width={width} trigger={<Button variant="secondary">Hover Drop (Bottom Center)</Button>}>
              <strong>Quick Telemetry</strong>
              <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--swk-text-secondary)' }}>
                Hover-мост и задержка delayHide позволяют свободно навести курсор внутрь панели.
              </p>
            </Drop>
            <Drop mode="click, hover" position="top-right" width="default" trigger={<Button variant="default">Top Right</Button>}>
              <strong>Top-Right Drop</strong>
              <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--swk-text-secondary)' }}>
                Открывается над триггером без обрезки границами Stage.
              </p>
            </Drop>
            <Drop mode="click, hover" position="right-top" width="default" trigger={<Button variant="default">Right Top</Button>}>
              <strong>Right-Top Drop</strong>
              <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--swk-text-secondary)' }}>
                Боковое позиционирование справа от кнопки.
              </p>
            </Drop>
          </div>
        </div>
      </PreviewStage>
    );
  },

  dropbar: ({ viewport }) => {
    const [open, setOpen] = useState(true);
    const [direction, setDirection] = useState<'top' | 'bottom' | 'left' | 'right'>('top');
    const [size, setSize] = useState<'default' | 'large'>('default');
    return (
      <PreviewStage
        title="Dropbar — Directions (Top/Bottom/Left/Right) & Large Modifier"
        viewport={viewport}
        code={`<Dropbar open={open} direction="${direction}" size="${size}" title="Station Quick Access" onClose={() => setOpen(false)}>...</Dropbar>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button variant="primary" size="small" icon="expand_more" iconPosition="right" onClick={() => setOpen((v) => !v)}>
              {open ? 'Hide Dropbar' : 'Open Dropbar'}
            </Button>
            {(['top', 'bottom', 'left', 'right'] as const).map((d) => (
              <Button key={d} size="small" selected={direction === d} onClick={() => { setDirection(d); setOpen(true); }}>
                dir: {d}
              </Button>
            ))}
            <Button size="small" variant="secondary" selected={size === 'large'} onClick={() => setSize(size === 'default' ? 'large' : 'default')}>
              size: {size}
            </Button>
          </div>
          <Dropbar open={open} direction={direction} size={size} title={`Station Quick Access (${direction})`} onClose={() => setOpen(false)}>
            <div className="docs-row-wrap">
              <Button size="small" icon="bolt">Power Grid</Button>
              <Button size="small" icon="sensors">Atmospherics</Button>
              <Button size="small" icon="security">Security</Button>
              <Button size="small" icon="rocket_launch">Shuttle Bay</Button>
            </div>
          </Dropbar>
        </div>
      </PreviewStage>
    );
  },

  tooltip: ({ viewport }) => {
    const [delay, setDelay] = useState(0);
    const [variant, setVariant] = useState<'default' | 'primary' | 'danger'>('default');
    return (
      <PreviewStage
        title="Tooltip — All 8 UIkit Positions, Show Delay & Viewport Clamping"
        description="Наведите курсор или перейдите Tab-фокусом. Подсказки автоматически удерживаются в пределах окна и не обрезаются."
        viewport={viewport}
        code={`<Tooltip content="Top tooltip message" position="top" delay={${delay}} variant="${variant}">
  <Button variant="primary">Top</Button>
</Tooltip>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {([0, 250, 500] as const).map((d) => (
              <Button key={d} size="small" selected={delay === d} onClick={() => setDelay(d)}>
                delay: {d}ms
              </Button>
            ))}
            {(['default', 'primary', 'danger'] as const).map((v) => (
              <Button key={v} size="small" variant="secondary" selected={variant === v} onClick={() => setVariant(v)}>
                variant: {v}
              </Button>
            ))}
          </div>
          <div className="docs-row-wrap" style={{ padding: '26px 12px', justifyContent: 'center', gap: 10 }}>
            <Tooltip content="Top tooltip message" position="top" delay={delay} variant={variant}><Button>Top</Button></Tooltip>
            <Tooltip content="Top-left aligned" position="top-left" delay={delay} variant={variant}><Button>Top Left</Button></Tooltip>
            <Tooltip content="Top-right aligned" position="top-right" delay={delay} variant={variant}><Button>Top Right</Button></Tooltip>
            <Tooltip content="Bottom tooltip message" position="bottom" delay={delay} variant={variant}><Button>Bottom</Button></Tooltip>
            <Tooltip content="Bottom-left aligned" position="bottom-left" delay={delay} variant={variant}><Button>Bottom Left</Button></Tooltip>
            <Tooltip content="Bottom-right aligned" position="bottom-right" delay={delay} variant={variant}><Button>Bottom Right</Button></Tooltip>
            <Tooltip content="Left side tooltip" position="left" delay={delay} variant={variant}><Button>Left</Button></Tooltip>
            <Tooltip content="Right side tooltip" position="right" delay={delay} variant={variant}><Button>Right</Button></Tooltip>
          </div>
        </div>
      </PreviewStage>
    );
  },

  overlay: ({ viewport }) => (
    <PreviewStage
      title="Overlay — Content Scrim Layers"
      viewport={viewport}
      code={`<Overlay variant="dark" position="bottom">Sector 04 · Pressurized</Overlay>`}
    >
      <div className="docs-two-col">
        <div style={{ position: 'relative', height: 150, border: '1px solid var(--swk-border-default)', background: 'var(--swk-bg-elevated)' }}>
          <Overlay variant="dark" position="bottom">
            <strong>Bottom Dark Overlay</strong> — Sector telemetry readout
          </Overlay>
        </div>
        <div style={{ position: 'relative', height: 150, border: '1px solid var(--swk-border-default)', background: 'var(--swk-bg-elevated)' }}>
          <Overlay variant="primary" position="cover">
            <strong>Full Primary Overlay</strong>
          </Overlay>
        </div>
      </div>
    </PreviewStage>
  ),

  lightbox: ({ viewport }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const slides = [
      { id: 's1', title: 'Engineering Reactor Bay', caption: 'Primary antimatter containment deck and coolant manifold.', accent: '#6f76ab', icon: 'bolt' },
      { id: 's2', title: 'Bridge Tactical Map', caption: 'Real-time station sector integrity and crew tracking.', accent: '#54ab65', icon: 'radar' },
      { id: 's3', title: 'Emergency Lockdown Bulkhead', caption: 'Blast doors sealed under Code Red protocol.', accent: '#d94e52', icon: 'security' },
    ];
    return (
      <PreviewStage
        title="Lightbox — Interactive Fullscreen Viewer"
        description="Кликните на любую карточку; внутри работают стрелки клавиатуры и Esc."
        viewport={viewport}
        code={`<Lightbox slides={slides} openIndex={openIndex} onChangeIndex={setOpenIndex} />`}
      >
        <div className="docs-row-wrap">
          {slides.map((s, idx) => (
            <Button key={s.id} variant="default" icon={s.icon} onClick={() => setOpenIndex(idx)}>
              View: {s.title}
            </Button>
          ))}
        </div>
        <Lightbox slides={slides} openIndex={openIndex} onChangeIndex={setOpenIndex} />
      </PreviewStage>
    );
  },

  icon: ({ viewport }) => {
    const [filled, setFilled] = useState(false);
    const [weight, setWeight] = useState<300 | 400 | 500 | 600>(400);
    const [picked, setPicked] = useState('power_settings_new');
    return (
      <PreviewStage
        title="Icon — Google Material Symbols Sharp (Рубленые)"
        description="Локальный бандл Material Symbols Sharp: острые 90° углы, управление FILL и толщиной штриха."
        viewport={viewport}
        code={`<Icon name="${picked}" size={20} filled={${filled}} weight={${weight}} />`}
        footer={<span className="docs-muted">Selected glyph: <code>{picked}</code></span>}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" selected={filled} onClick={() => setFilled((f) => !f)}>
              Fill: {filled ? 'On' : 'Off'}
            </Button>
            {([300, 400, 500, 600] as const).map((w) => (
              <Button key={w} size="small" selected={weight === w} onClick={() => setWeight(w)}>
                wght {w}
              </Button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))', gap: 6 }}>
            {FEATURED_MATERIAL_ICONS.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setPicked(name)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                  padding: '10px 6px',
                  border: `1px solid ${picked === name ? 'var(--swk-focus-border)' : 'var(--swk-border-subtle)'}`,
                  background: picked === name ? 'var(--swk-primary-tint)' : 'var(--swk-bg-surface)',
                  color: 'var(--swk-text-primary)',
                  cursor: 'pointer',
                }}
              >
                <Icon name={name} size={22} filled={filled} weight={weight} />
                <span style={{ fontSize: 10, fontFamily: 'var(--swk-font-mono)', color: 'var(--swk-text-muted)', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </PreviewStage>
    );
  },

  svg: ({ viewport }) => (
    <PreviewStage
      title="SVG — Color-Inheriting Vector Slot"
      viewport={viewport}
      code={`<Svg width={32} height={32} color="var(--swk-highlight)">
  <polygon points="12,2 22,8 22,16 12,22 2,16 2,8" />
</Svg>`}
    >
      <div className="docs-row-wrap" style={{ gap: 20 }}>
        <Svg width={32} height={32} color="var(--swk-primary-top)">
          <polygon points="12,2 22,8 22,16 12,22 2,16 2,8" />
          <circle cx="12" cy="12" r="3" />
        </Svg>
        <Svg width={32} height={32} color="var(--swk-highlight)">
          <rect x="3" y="3" width="18" height="18" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="12" y1="3" x2="12" y2="21" />
        </Svg>
        <Svg width={32} height={32} color="var(--swk-positive-border)">
          <polyline points="2,14 7,14 10,5 14,19 17,12 22,12" />
        </Svg>
      </div>
    </PreviewStage>
  ),

  image: ({ viewport }) => (
    <PreviewStage
      title="Image — Aspect Ratios & Fallback Frame"
      viewport={viewport}
      code={`<Image alt="Sector 04 Blueprint" aspect="16-9" caption="Engineering Deck Overview" />`}
    >
      <div className="docs-two-col">
        <Image alt="Sector 04 Schematic" aspect="16-9" caption="16:9 viewport frame with graceful fallback" fallbackIcon="radar" />
        <Image alt="Module Bay Snapshot" aspect="4-3" caption="4:3 hardware frame" fallbackIcon="memory" />
      </div>
    </PreviewStage>
  ),

  background: ({ viewport }) => (
    <PreviewStage
      title="Background — Surface & Blueprint Grid Patterns"
      viewport={viewport}
      code={`<Background variant="grid">Blueprint Grid Canvas</Background>`}
    >
      <div className="docs-two-col">
        <Background variant="grid">Technical Grid Background</Background>
        <Background variant="primary">SS14 Primary Navy Background</Background>
      </div>
    </PreviewStage>
  ),

  cover: ({ viewport }) => (
    <PreviewStage
      title="Cover — Media Container with Scrim Overlay"
      viewport={viewport}
      code={`<Cover height={160} overlay={<strong>Orbital Station NT-14</strong>}>...</Cover>`}
    >
      <Cover
        height={160}
        overlay={
          <>
            <Label variant="highlight">Sector 01</Label>
            <strong style={{ marginTop: 6, fontSize: 16 }}>Orbital Station NT-14</strong>
          </>
        }
      >
        <Background variant="grid" className="swk-height--full">
          <span />
        </Background>
      </Cover>
    </PreviewStage>
  ),

  marker: ({ viewport }) => {
    const [active, setActive] = useState<string>('reactor');
    const points = [
      { id: 'reactor', x: 26, y: 42, label: 'Reactor Core — 1.82 MW' },
      { id: 'bridge', x: 56, y: 28, label: 'Command Bridge — Code Green' },
      { id: 'cargo', x: 74, y: 68, label: 'Cargo Shuttle Bay — Docked' },
    ];
    const current = points.find((p) => p.id === active);
    return (
      <PreviewStage
        title="Marker — Interactive Station Map Hotspots"
        description="Кликните на маркеры поверх схемы для инспекции точки."
        viewport={viewport}
        code={`<Marker xPercent={26} yPercent={42} label="Reactor Core" active onClick={...} />`}
        footer={current && <span className="docs-muted">Active Marker: <strong>{current.label}</strong></span>}
      >
        <div style={{ position: 'relative', height: 180, border: '1px solid var(--swk-border-default)', background: 'var(--swk-bg-surface)' }}>
          <Background variant="grid" className="swk-height--full"><span /></Background>
          {points.map((p) => (
            <Marker
              key={p.id}
              xPercent={p.x}
              yPercent={p.y}
              label={p.label}
              active={active === p.id}
              onClick={() => setActive(p.id)}
            />
          ))}
        </div>
      </PreviewStage>
    );
  },

  video: ({ viewport }) => {
    const [autoplayMode, setAutoplayMode] = useState<'always' | 'hover' | 'inview' | 'manual'>('always');
    const [restartOnPause, setRestartOnPause] = useState(false);
    return (
      <PreviewStage
        title="Video — Autoplay Modes (Always / Hover / InView / Manual) & Seekable Timeline"
        description="Кликните по экрану или перетащите ползунок шкалы времени, переключайте скорость воспроизведения и звук."
        viewport={viewport}
        code={`<Video title="CAM-04 · ENGINEERING DECK" autoplayMode="${autoplayMode}" restartOnPause={${restartOnPause}} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['always', 'hover', 'inview', 'manual'] as const).map((m) => (
              <Button key={m} size="small" selected={autoplayMode === m} onClick={() => setAutoplayMode(m)}>
                autoplay: {m}
              </Button>
            ))}
            <Button size="small" variant="secondary" selected={restartOnPause} onClick={() => setRestartOnPause((v) => !v)}>
              restartOnPause: {restartOnPause ? 'on' : 'off'}
            </Button>
          </div>
          <Video title="CAM-04 · ENGINEERING DECK" autoplayMode={autoplayMode} restartOnPause={restartOnPause} />
        </div>
      </PreviewStage>
    );
  },

  slider: ({ viewport }) => (
    <PreviewStage
      title="Slider — Multi-Card Horizontal Carousel"
      viewport={viewport}
      code={`<Slider items={modules} />`}
    >
      <Slider
        items={[
          { id: '1', title: 'SMES Array', subtitle: 'Power storage', icon: 'bolt' },
          { id: '2', title: 'Atmos Loop', subtitle: '101.3 kPa', icon: 'sensors' },
          { id: '3', title: 'R&D Fabricator', subtitle: 'Ready', icon: 'science' },
          { id: '4', title: 'Security Grid', subtitle: 'Code Green', icon: 'security' },
          { id: '5', title: 'Shuttle Pad', subtitle: 'Docked', icon: 'rocket_launch' },
        ]}
      />
    </PreviewStage>
  ),

  slideshow: ({ viewport }) => (
    <PreviewStage
      title="Slideshow — Single-Frame Showcase"
      viewport={viewport}
      code={`<Slideshow slides={slides} />`}
    >
      <Slideshow
        slides={[
          { id: '1', title: 'Nanotrasen Engineering', description: 'Мониторинг питания и систем жизнеобеспечения.', icon: 'bolt', tone: 'primary' },
          { id: '2', title: 'Atmospherics Nominal', description: 'Все сектора в норме по O₂ и давлению.', icon: 'check_circle', tone: 'positive' },
          { id: '3', title: 'Emergency Containment', description: 'Протокол мгновенной изоляции при разгерметизации.', icon: 'warning', tone: 'danger' },
        ]}
      />
    </PreviewStage>
  ),

  animation: ({ viewport }) => {
    const [selectedTokenId, setSelectedTokenId] = useState<SwkMotionTokenSpec['id']>('spatial-fast');
    const [raced, setRaced] = useState(false);
    const [type, setType] = useState<SwkAnimationType>('spring-pop');
    const [speed, setSpeed] = useState<'fast' | 'default' | 'slow'>('default');
    const [playKey, setPlayKey] = useState(0);

    const expTok =
      SWK_MOTION_EXPRESSIVE.find((t) => t.id === selectedTokenId) ?? SWK_MOTION_EXPRESSIVE[0];
    const stdTok =
      SWK_MOTION_STANDARD.find((t) => t.id === selectedTokenId) ?? SWK_MOTION_STANDARD[0];

    // Analytical M3 spring curve geometry (viewBox 0 0 420 150)
    const maxSec = Math.max(expTok.durationMs, stdTok.durationMs) / 1000;
    const samples = 64;
    const plotLeft = 36;
    const plotRight = 404;
    const plotBottom = 130;
    const plotTop = 18;
    const yScale = (v: number) => plotBottom - (Math.min(1.25, Math.max(0, v)) / 1.25) * (plotBottom - plotTop);

    const buildPath = (damping: number, stiffness: number) => {
      let peak = 0;
      const pts: string[] = [];
      for (let i = 0; i <= samples; i++) {
        const ratio = i / samples;
        const t = ratio * maxSec;
        const val = evaluateM3Spring(damping, stiffness, t);
        if (val > peak) peak = val;
        const x = plotLeft + ratio * (plotRight - plotLeft);
        const y = yScale(val);
        pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return { d: pts.join(' '), peak };
    };

    const expCurve = buildPath(expTok.damping, expTok.stiffness);
    const stdCurve = buildPath(stdTok.damping, stdTok.stiffness);
    const targetY = yScale(1.0);
    const overshootPct = Math.max(0, Math.round((expCurve.peak - 1) * 1000) / 10);

    const types: SwkAnimationType[] = [
      'spring-pop',
      'scale-up',
      'scale-down',
      'slide-top',
      'slide-bottom',
      'slide-left',
      'slide-right',
      'fade',
      'shake',
    ];

    return (
      <div className="docs-examples-stack">
        <PreviewStage
          title="Material Design 3 Expressive - Motion Physics & Spring Lab"
          description="Сравнение физики M3 Expressive (spatial overshoot при ζ = 0.6/0.8, effects без overshoot при ζ = 1.0) против M3 Standard."
          viewport={viewport}
          code={`/* ${expTok.label}: damping=${expTok.damping}, stiffness=${expTok.stiffness} */
transition: ${expTok.kind === 'spatial' ? 'transform' : 'opacity, background-color'} var(${expTok.cssDurationVar}) var(${expTok.cssCurveVar});
/* Web fallback: ${expTok.durationMs}ms ${expTok.curve} */`}
        >
          <div className="docs-motion-lab">
            <div className="docs-row-wrap">
              {SWK_MOTION_EXPRESSIVE.map((tok) => (
                <Button
                  key={tok.id}
                  size="small"
                  variant={tok.kind === 'spatial' ? 'default' : 'secondary'}
                  selected={selectedTokenId === tok.id}
                  onClick={() => {
                    setSelectedTokenId(tok.id);
                    setRaced((r) => !r);
                  }}
                >
                  {tok.id}
                </Button>
              ))}
              <Button
                size="small"
                variant="primary"
                icon="play_arrow"
                onClick={() => setRaced((r) => !r)}
              >
                Launch Race
              </Button>
            </div>

            <div className="docs-motion-grid">
              <div className="docs-motion-chart">
                <div className="docs-motion-chart__head">
                  <strong>Analytical Spring Response (0 - {Math.round(maxSec * 1000)}ms)</strong>
                  <span className="docs-pill docs-pill--review">
                    {expTok.kind === 'spatial'
                      ? `Overshoot +${overshootPct}%`
                      : 'Critically Damped (0%)'}
                  </span>
                </div>
                <svg
                  viewBox="0 0 420 150"
                  className="docs-motion-svg"
                  role="img"
                  aria-label={`${expTok.label} spring curve`}
                >
                  <line x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} className="docs-motion-axis" />
                  <line x1={plotLeft} y1={plotTop} x2={plotLeft} y2={plotBottom} className="docs-motion-axis" />
                  <line
                    x1={plotLeft}
                    y1={targetY}
                    x2={plotRight}
                    y2={targetY}
                    className="docs-motion-target-line"
                  />
                  <text x="6" y={targetY + 3} className="docs-motion-label">1.0</text>
                  <text x="6" y={plotBottom + 3} className="docs-motion-label">0.0</text>
                  <text x="6" y={plotTop + 4} className="docs-motion-label">1.25</text>
                  <text x={plotRight - 32} y="145" className="docs-motion-label">
                    {Math.round(maxSec * 1000)}ms
                  </text>
                  <path d={stdCurve.d} className="docs-motion-curve docs-motion-curve--standard" />
                  <path d={expCurve.d} className="docs-motion-curve docs-motion-curve--expressive" />
                </svg>
                <div className="docs-motion-legend">
                  <span>
                    <i className="docs-motion-dot docs-motion-dot--exp" />
                    Expressive (ζ={expTok.damping}, k={expTok.stiffness}, {expTok.durationMs}ms)
                  </span>
                  <span>
                    <i className="docs-motion-dot docs-motion-dot--std" />
                    Standard (ζ={stdTok.damping}, k={stdTok.stiffness}, {stdTok.durationMs}ms)
                  </span>
                </div>
              </div>

              <div className="docs-motion-race">
                <div className="docs-motion-lane">
                  <div className="docs-motion-lane__head">
                    <strong>M3 Expressive</strong>
                    <code>{expTok.durationMs}ms · {expTok.curve}</code>
                  </div>
                  <div
                    className={`docs-motion-track docs-motion-track--${expTok.kind}`}
                    onClick={() => setRaced((r) => !r)}
                  >
                    {expTok.kind === 'spatial' ? (
                      <>
                        <span className="docs-motion-target-marker" aria-hidden="true" />
                        <div
                          className={`docs-motion-puck docs-motion-puck--exp ${raced ? 'is-raced' : ''}`}
                          style={{
                            transition: `transform ${expTok.durationMs}ms ${expTok.curve}`,
                          }}
                        >
                          EXP
                        </div>
                      </>
                    ) : (
                      <div
                        className={`docs-motion-effect-bar docs-motion-effect-bar--exp ${raced ? 'is-raced' : ''}`}
                        style={{
                          transition: `opacity ${expTok.durationMs}ms ${expTok.curve}, background-color ${expTok.durationMs}ms ${expTok.curve}`,
                        }}
                      >
                        {raced ? 'EFFECTS ACTIVE (ζ = 1.0)' : 'IDLE STATE'}
                      </div>
                    )}
                  </div>
                </div>

                <div className="docs-motion-lane">
                  <div className="docs-motion-lane__head">
                    <strong>M3 Standard</strong>
                    <code>{stdTok.durationMs}ms · {stdTok.curve}</code>
                  </div>
                  <div
                    className={`docs-motion-track docs-motion-track--${stdTok.kind}`}
                    onClick={() => setRaced((r) => !r)}
                  >
                    {stdTok.kind === 'spatial' ? (
                      <>
                        <span className="docs-motion-target-marker" aria-hidden="true" />
                        <div
                          className={`docs-motion-puck docs-motion-puck--std ${raced ? 'is-raced' : ''}`}
                          style={{
                            transition: `transform ${stdTok.durationMs}ms ${stdTok.curve}`,
                          }}
                        >
                          STD
                        </div>
                      </>
                    ) : (
                      <div
                        className={`docs-motion-effect-bar docs-motion-effect-bar--std ${raced ? 'is-raced' : ''}`}
                        style={{
                          transition: `opacity ${stdTok.durationMs}ms ${stdTok.curve}, background-color ${stdTok.durationMs}ms ${stdTok.curve}`,
                        }}
                      >
                        {raced ? 'EFFECTS ACTIVE (ζ = 1.0)' : 'IDLE STATE'}
                      </div>
                    )}
                  </div>
                </div>

                <div className="docs-motion-meta-row">
                  <code className="docs-inline-code">{expTok.cssCurveVar}</code>
                  <code className="docs-inline-code">{expTok.cssDurationVar}</code>
                </div>
              </div>
            </div>
          </div>
        </PreviewStage>

        <PreviewStage
          title="Animation - Declarative M3 Expressive Keyframe Presets"
          description="Выберите пресет и скорость (fast / default / slow): transform использует spatial-пружину с overshoot, а opacity - effects без overshoot."
          viewport={viewport}
          code={`<Animation type="${type}" speed="${speed}">
  <Tile variant="primary">Animated Panel</Tile>
</Animation>`}
        >
          <div className="docs-col-stack">
            <div className="docs-row-wrap">
              {types.map((t) => (
                <Button
                  key={t}
                  size="small"
                  selected={type === t}
                  onClick={() => {
                    setType(t);
                    setPlayKey((k) => k + 1);
                  }}
                >
                  {t}
                </Button>
              ))}
            </div>
            <div className="docs-row-wrap">
              {(['fast', 'default', 'slow'] as const).map((sp) => (
                <Button
                  key={sp}
                  size="small"
                  variant="secondary"
                  selected={speed === sp}
                  onClick={() => {
                    setSpeed(sp);
                    setPlayKey((k) => k + 1);
                  }}
                >
                  speed: {sp}
                </Button>
              ))}
              <Button
                size="small"
                variant="primary"
                icon="refresh"
                onClick={() => setPlayKey((k) => k + 1)}
              >
                Replay
              </Button>
            </div>
            <Animation type={type} speed={speed} playKey={playKey}>
              <Tile variant="primary" size="small">
                Preset: <strong>{type}</strong> · speed: <strong>{speed}</strong> (M3 Expressive split spatial/effects)
              </Tile>
            </Animation>
          </div>
        </PreviewStage>
      </div>
    );
  },

  transition: ({ viewport }) => (
    <PreviewStage
      title="Transition — Hover Overlay Transitions"
      description="Наведите курсор на любую карточку ниже."
      viewport={viewport}
      code={`<Transition effect="slide-bottom" overlay={<Button size="small" variant="primary">Inspect</Button>}>...</Transition>`}
    >
      <div className="docs-three-col">
        {(['fade', 'scale-up', 'slide-bottom'] as const).map((eff) => (
          <Transition
            key={eff}
            effect={eff}
            overlay={<Button size="small" variant="primary">Effect: {eff}</Button>}
          >
            <Tile variant="default" size="medium">Hover ({eff})</Tile>
          </Transition>
        ))}
      </div>
    </PreviewStage>
  ),

  scroll: ({ viewport }) => (
    <PreviewStage
      title="Scroll — Smooth Anchor Jump"
      viewport={viewport}
      code={`<ScrollTrigger targetId="scroll-anchor-end" label="Jump to Bottom" />`}
    >
      <div className="docs-col-stack">
        <div className="docs-row-wrap">
          <ScrollTrigger targetId="demo-scroll-end" label="Scroll to Bottom" />
          <ScrollTrigger targetId="demo-scroll-start" label="Scroll to Top" />
        </div>
        <div style={{ height: 140, overflowY: 'auto', border: '1px solid var(--swk-border-default)', padding: 12, background: 'var(--swk-bg-surface)' }}>
          <div id="demo-scroll-start" style={{ paddingBottom: 140 }}><strong>Top Anchor</strong></div>
          <div id="demo-scroll-end"><strong>Bottom Anchor Reached</strong></div>
        </div>
      </div>
    </PreviewStage>
  ),

  scrollspy: ({ viewport }) => (
    <PreviewStage
      title="Scrollspy — Viewport Active Section Tracking"
      description="Прокрутите контейнер или кликайте по вкладкам - активная секция подсвечивается через IntersectionObserver."
      viewport={viewport}
      code={`<Scrollspy sections={[...]} />`}
    >
      <Scrollspy
        sections={[
          { id: 'sec-1', title: '01. Power', body: 'Состояние генераторов и SMES-накопителей.' },
          { id: 'sec-2', title: '02. Atmos', body: 'Контуры фильтрации, охлаждения и давления.' },
          { id: 'sec-3', title: '03. Security', body: 'Журнал доступов, камер и аварийных заслонок.' },
        ]}
      />
    </PreviewStage>
  ),

  parallax: ({ viewport }) => (
    <PreviewStage
      title="Parallax — Scroll-Linked Depth Shift"
      description="Прокрутите область ниже, чтобы увидеть смещение слоёв и масштаба."
      viewport={viewport}
      code={`<Parallax title="SECTOR 07 · ORBITAL ARRAY" />`}
    >
      <Parallax />
    </PreviewStage>
  ),
};
