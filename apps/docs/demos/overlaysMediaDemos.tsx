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
import { useLocale } from '../i18n';
import type { ComponentDemoEntry } from './types';

export const OVERLAYS_MEDIA_DEMOS: Record<string, ComponentDemoEntry> = {
  modal: ({ viewport }) => {
    const { tr } = useLocale();
    const [open, setOpen] = useState(false);
    const [size, setSize] = useState<'default' | 'large' | 'full'>('default');
    return (
      <PreviewStage
        title={tr('Modal - интерактивный диалог (закрытие по Esc и фону)', 'Modal - Interactive Dialog (Esc / Backdrop Close)')}
        viewport={viewport}
        code={`<Modal open={open} size="${size}" title="Confirm Reactor Purge" onClose={() => setOpen(false)}>...</Modal>`}
      >
        <div className="docs-row-wrap">
          <Button variant="primary" icon="open_in_new" onClick={() => { setSize('default'); setOpen(true); }}>
            {tr('Открыть Modal', 'Open Modal')}
          </Button>
          <Button variant="secondary" onClick={() => { setSize('large'); setOpen(true); }}>
            {tr('Большой Modal', 'Large Modal')}
          </Button>
          <Button variant="default" onClick={() => { setSize('full'); setOpen(true); }}>
            {tr('Полноэкранный Modal', 'Fullscreen Modal')}
          </Button>
        </div>
        <Modal
          open={open}
          size={size}
          title={tr('Подтвердите разблокировку шлюза', 'Confirm Airlock Override')}
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>{tr('Отмена', 'Cancel')}</Button>
              <Button variant="danger" icon="warning" onClick={() => setOpen(false)}>{tr('Подтвердить разблокировку', 'Confirm Override')}</Button>
            </>
          }
        >
          {tr(
            'Вы действительно хотите принудительно разблокировать внешний шлюз сектора 04? Убедитесь, что давление в камере выровнено.',
            'Are you sure you want to force-override the Sector 04 external airlock? Make sure chamber pressure is equalized.'
          )}
        </Modal>
      </PreviewStage>
    );
  },

  offcanvas: ({ viewport }) => {
    const { tr } = useLocale();
    const [open, setOpen] = useState(false);
    const [side, setSide] = useState<'left' | 'right'>('right');
    return (
      <PreviewStage
        title={tr('Offcanvas - выдвижная боковая панель', 'Offcanvas - Slide-Over Drawer Panel')}
        viewport={viewport}
        code={`<Offcanvas open={open} side="${side}" title="Inspector Drawer" onClose={() => setOpen(false)}>...</Offcanvas>`}
      >
        <div className="docs-row-wrap">
          <Button variant="primary" icon="menu" onClick={() => { setSide('left'); setOpen(true); }}>
            {tr('Открыть слева', 'Open Left Drawer')}
          </Button>
          <Button variant="secondary" icon="tune" onClick={() => { setSide('right'); setOpen(true); }}>
            {tr('Открыть справа', 'Open Right Drawer')}
          </Button>
        </div>
        <Offcanvas open={open} side={side} title={tr('Инспектор подсистем', 'Subsystem Inspector')} onClose={() => setOpen(false)}>
          <p style={{ marginTop: 0 }}>
            {tr(
              'Боковая выдвижная панель для фильтров, инспектора свойств или навигации.',
              'Slide-over side drawer for filters, property inspectors, or navigation.'
            )}
          </p>
          <Button variant="primary" fullWidth icon="check" onClick={() => setOpen(false)}>
            {tr('Применить настройки', 'Apply Settings')}
          </Button>
        </Offcanvas>
      </PreviewStage>
    );
  },

  dropdown: ({ viewport }) => {
    const { tr } = useLocale();
    const [last, setLast] = useState<string | null>(null);
    const [mode, setMode] = useState<'click' | 'hover' | 'click, hover'>('click');
    const [size, setSize] = useState<'default' | 'large'>('default');
    const [anim, setAnim] = useState<'fade' | 'slide-top' | 'scale-up'>('fade');

    const baseItems = [
      { id: 'h1', type: 'header' as const, label: tr('Реактор', 'Reactor') },
      { id: 'sync', label: tr('Синхронизировать телеметрию', 'Sync Telemetry'), icon: 'refresh', shortcut: 'F5', active: true },
      { id: 'config', label: tr('Настроить клапаны', 'Configure Valves'), icon: 'tune', description: tr('Пределы давления и потока', 'Pressure & flow limits') },
      { id: 'd1', type: 'divider' as const },
      { id: 'purge', label: tr('Аварийная продувка', 'Emergency Purge'), icon: 'delete', danger: true, shortcut: 'Ctrl+P' },
    ];

    return (
      <div className="docs-examples-stack">
        <PreviewStage
          title={tr('Dropdown - режимы, позиции, размер large и многоколоночная сетка', 'Dropdown - Modes, Positions, Large Modifier & Multi-Column Grid')}
          description={tr(
            'Вариативность UIkit Dropdown: клик и наведение с защитным hover-мостом, 12 позиций, многоколоночная сетка и горячие клавиши.',
            'UIkit Dropdown versatility: click and hover with a protective hover bridge, 12 positions, multi-column grid, and keyboard shortcuts.'
          )}
          viewport={viewport}
          code={`<Dropdown mode="${mode}" size="${size}" animation="${anim}" position="bottom-left" trigger={<Button>Console Actions</Button>} items={items} />`}
          footer={<span className="docs-muted">{tr('Выбранное действие:', 'Action triggered:')} <code>{last ?? tr('нет', 'none')}</code></span>}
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
                trigger={<Button variant="primary" icon="expand_more" iconPosition="right">{tr('Действия консоли', 'Console Actions')}</Button>}
                onSelect={setLast}
                items={baseItems}
              />
              <Dropdown
                mode={mode}
                size={size}
                animation={anim}
                position="bottom-center"
                trigger={<Button variant="secondary" icon="grid_view">{tr('Сетка в 2 колонки', '2-Column Grid')}</Button>}
                onSelect={setLast}
                columns={[
                  {
                    title: tr('Подсистемы', 'Subsystems'),
                    items: [
                      { id: 'smes', label: tr('Массив SMES', 'SMES Array'), icon: 'bolt', active: true },
                      { id: 'vents', label: tr('Вентклапаны', 'Air Vents'), icon: 'sensors' },
                    ],
                  },
                  {
                    title: tr('Блокировки', 'Overrides'),
                    items: [
                      { id: 'bolts', label: tr('Засовы дверей', 'Door Bolts'), icon: 'lock' },
                      { id: 'scram', label: tr('Аварийный SCRAM', 'SCRAM Core'), icon: 'warning', danger: true },
                    ],
                  },
                ]}
              />
              <Dropdown
                mode={mode}
                size={size}
                animation={anim}
                position="top-right"
                trigger={<Button variant="default">{tr('Сверху справа', 'Top Right')}</Button>}
                onSelect={setLast}
                items={baseItems}
              />
              <Dropdown
                mode={mode}
                size={size}
                animation={anim}
                position="right-top"
                trigger={<Button variant="default">{tr('Справа сверху', 'Right Top')}</Button>}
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
    const { tr } = useLocale();
    const [width, setWidth] = useState<'default' | 'medium' | 'large'>('default');
    return (
      <PreviewStage
        title={tr('Drop - режимы клика и наведения, 12 позиций и ширина', 'Drop - Click/Hover Modes, 12 Positions & Widths')}
        description={tr(
          'Свободная всплывающая панель с защитным hover-мостом, фиксацией клика и выбором ширины (UIkit Drop).',
          'Floating container panel with a protective hover bridge, click pinning, and configurable widths (UIkit Drop).'
        )}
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
            <Drop mode="click" position="bottom-left" width={width} trigger={<Button variant="primary">{tr('Drop по клику', 'Click Drop')}</Button>}>
              <strong>{tr('Карточка диагностики', 'Diagnostics Card')}</strong>
              <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--swk-text-secondary)' }}>
                {tr(
                  'Остаётся открытым при отведении мыши; закрывается кликом снаружи или по Esc.',
                  'Stays open when the pointer leaves; closes on outside click or Esc.'
                )}
              </p>
            </Drop>
            <Drop mode="hover" position="bottom-center" width={width} trigger={<Button variant="secondary">{tr('Drop по наведению (снизу по центру)', 'Hover Drop (Bottom Center)')}</Button>}>
              <strong>{tr('Быстрая телеметрия', 'Quick Telemetry')}</strong>
              <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--swk-text-secondary)' }}>
                {tr(
                  'Hover-мост и задержка delayHide позволяют свободно навести курсор внутрь панели.',
                  'The hover bridge and delayHide timer let you move the pointer smoothly into the panel.'
                )}
              </p>
            </Drop>
            <Drop mode="click, hover" position="top-right" width="default" trigger={<Button variant="default">{tr('Сверху справа', 'Top Right')}</Button>}>
              <strong>{tr('Drop сверху справа', 'Top-Right Drop')}</strong>
              <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--swk-text-secondary)' }}>
                {tr(
                  'Открывается над триггером без обрезки границами области предпросмотра.',
                  'Opens above the trigger without being clipped by the stage bounds.'
                )}
              </p>
            </Drop>
            <Drop mode="click, hover" position="right-top" width="default" trigger={<Button variant="default">{tr('Справа сверху', 'Right Top')}</Button>}>
              <strong>{tr('Drop справа сверху', 'Right-Top Drop')}</strong>
              <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--swk-text-secondary)' }}>
                {tr(
                  'Боковое позиционирование справа от кнопки.',
                  'Side positioning to the right of the trigger button.'
                )}
              </p>
            </Drop>
          </div>
        </div>
      </PreviewStage>
    );
  },

  dropbar: ({ viewport }) => {
    const { tr } = useLocale();
    const [open, setOpen] = useState(true);
    const [direction, setDirection] = useState<'top' | 'bottom' | 'left' | 'right'>('top');
    const [size, setSize] = useState<'default' | 'large'>('default');
    return (
      <PreviewStage
        title={tr('Dropbar - направления (сверху/снизу/слева/справа) и размер large', 'Dropbar - Directions (Top/Bottom/Left/Right) & Large Modifier')}
        viewport={viewport}
        code={`<Dropbar open={open} direction="${direction}" size="${size}" title="Station Quick Access" onClose={() => setOpen(false)}>...</Dropbar>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button variant="primary" size="small" icon="expand_more" iconPosition="right" onClick={() => setOpen((v) => !v)}>
              {open ? tr('Скрыть Dropbar', 'Hide Dropbar') : tr('Открыть Dropbar', 'Open Dropbar')}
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
          <Dropbar open={open} direction={direction} size={size} title={tr(`Быстрый доступ станции (${direction})`, `Station Quick Access (${direction})`)} onClose={() => setOpen(false)}>
            <div className="docs-row-wrap">
              <Button size="small" icon="bolt">{tr('Электросеть', 'Power Grid')}</Button>
              <Button size="small" icon="sensors">{tr('Атмосфера', 'Atmospherics')}</Button>
              <Button size="small" icon="security">{tr('Охрана', 'Security')}</Button>
              <Button size="small" icon="rocket_launch">{tr('Шаттл-док', 'Shuttle Bay')}</Button>
            </div>
          </Dropbar>
        </div>
      </PreviewStage>
    );
  },

  tooltip: ({ viewport }) => {
    const { tr } = useLocale();
    const [delay, setDelay] = useState(0);
    const [variant, setVariant] = useState<'default' | 'primary' | 'danger'>('default');
    return (
      <PreviewStage
        title={tr('Tooltip - все 8 позиций UIkit, задержка и удержание в окне', 'Tooltip - All 8 UIkit Positions, Show Delay & Viewport Clamping')}
        description={tr(
          'Наведите курсор или перейдите Tab-фокусом. Подсказки автоматически удерживаются в пределах окна и не обрезаются.',
          'Hover with a pointer or move focus via Tab. Tooltips automatically clamp within the viewport so they never clip.'
        )}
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
            <Tooltip content={tr('Подсказка сверху', 'Top tooltip message')} position="top" delay={delay} variant={variant}><Button>{tr('Сверху', 'Top')}</Button></Tooltip>
            <Tooltip content={tr('Выравнивание сверху слева', 'Top-left aligned')} position="top-left" delay={delay} variant={variant}><Button>{tr('Сверху слева', 'Top Left')}</Button></Tooltip>
            <Tooltip content={tr('Выравнивание сверху справа', 'Top-right aligned')} position="top-right" delay={delay} variant={variant}><Button>{tr('Сверху справа', 'Top Right')}</Button></Tooltip>
            <Tooltip content={tr('Подсказка снизу', 'Bottom tooltip message')} position="bottom" delay={delay} variant={variant}><Button>{tr('Снизу', 'Bottom')}</Button></Tooltip>
            <Tooltip content={tr('Выравнивание снизу слева', 'Bottom-left aligned')} position="bottom-left" delay={delay} variant={variant}><Button>{tr('Снизу слева', 'Bottom Left')}</Button></Tooltip>
            <Tooltip content={tr('Выравнивание снизу справа', 'Bottom-right aligned')} position="bottom-right" delay={delay} variant={variant}><Button>{tr('Снизу справа', 'Bottom Right')}</Button></Tooltip>
            <Tooltip content={tr('Подсказка слева', 'Left side tooltip')} position="left" delay={delay} variant={variant}><Button>{tr('Слева', 'Left')}</Button></Tooltip>
            <Tooltip content={tr('Подсказка справа', 'Right side tooltip')} position="right" delay={delay} variant={variant}><Button>{tr('Справа', 'Right')}</Button></Tooltip>
          </div>
        </div>
      </PreviewStage>
    );
  },

  overlay: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Overlay - слои затемнения поверх контента', 'Overlay - Content Scrim Layers')}
        viewport={viewport}
        code={`<Overlay variant="dark" position="bottom">Sector 04 · Pressurized</Overlay>`}
      >
        <div className="docs-two-col">
          <div style={{ position: 'relative', height: 150, border: '1px solid var(--swk-border-default)', background: 'var(--swk-bg-elevated)' }}>
            <Overlay variant="dark" position="bottom">
              <strong>{tr('Нижний тёмный Overlay', 'Bottom Dark Overlay')}</strong> - {tr('сводка телеметрии сектора', 'Sector telemetry readout')}
            </Overlay>
          </div>
          <div style={{ position: 'relative', height: 150, border: '1px solid var(--swk-border-default)', background: 'var(--swk-bg-elevated)' }}>
            <Overlay variant="primary" position="cover">
              <strong>{tr('Полный основной Overlay', 'Full Primary Overlay')}</strong>
            </Overlay>
          </div>
        </div>
      </PreviewStage>
    );
  },

  lightbox: ({ viewport }) => {
    const { tr } = useLocale();
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const slides = [
      { id: 's1', title: tr('Отсек реактора', 'Engineering Reactor Bay'), caption: tr('Основная палуба удержания антиматерии и коллектор охлаждения.', 'Primary antimatter containment deck and coolant manifold.'), accent: '#6f76ab', icon: 'bolt' },
      { id: 's2', title: tr('Тактическая карта мостика', 'Bridge Tactical Map'), caption: tr('Целостность секторов станции и отслеживание экипажа в реальном времени.', 'Real-time station sector integrity and crew tracking.'), accent: '#54ab65', icon: 'radar' },
      { id: 's3', title: tr('Переборка аварийной блокировки', 'Emergency Lockdown Bulkhead'), caption: tr('Взрывозащитные двери запечатаны по протоколу Код Красный.', 'Blast doors sealed under Code Red protocol.'), accent: '#d94e52', icon: 'security' },
    ];
    return (
      <PreviewStage
        title={tr('Lightbox - интерактивный полноэкранный просмотрщик', 'Lightbox - Interactive Fullscreen Viewer')}
        description={tr(
          'Кликните на любую кнопку; внутри работают стрелки клавиатуры и Esc.',
          'Click any item below; keyboard arrow keys and Esc work inside the viewer.'
        )}
        viewport={viewport}
        code={`<Lightbox slides={slides} openIndex={openIndex} onChangeIndex={setOpenIndex} />`}
      >
        <div className="docs-row-wrap">
          {slides.map((s, idx) => (
            <Button key={s.id} variant="default" icon={s.icon} onClick={() => setOpenIndex(idx)}>
              {tr('Открыть:', 'View:')} {s.title}
            </Button>
          ))}
        </div>
        <Lightbox slides={slides} openIndex={openIndex} onChangeIndex={setOpenIndex} />
      </PreviewStage>
    );
  },

  icon: ({ viewport }) => {
    const { tr } = useLocale();
    const [filled, setFilled] = useState(false);
    const [weight, setWeight] = useState<300 | 400 | 500 | 600>(400);
    const [picked, setPicked] = useState('power_settings_new');
    return (
      <PreviewStage
        title={tr('Icon - Google Material Symbols Sharp (рубленые)', 'Icon - Google Material Symbols Sharp')}
        description={tr(
          'Локальный бандл Material Symbols Sharp: острые углы 90°, управление FILL и толщиной штриха.',
          'Local Material Symbols Sharp bundle: crisp 90° corners with FILL and stroke weight controls.'
        )}
        viewport={viewport}
        code={`<Icon name="${picked}" size={20} filled={${filled}} weight={${weight}} />`}
        footer={<span className="docs-muted">{tr('Выбранный глиф:', 'Selected glyph:')} <code>{picked}</code></span>}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" selected={filled} onClick={() => setFilled((f) => !f)}>
              FILL: {filled ? tr('Вкл', 'On') : tr('Выкл', 'Off')}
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

  svg: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('SVG - векторный слот с наследованием цвета', 'SVG - Color-Inheriting Vector Slot')}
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
    );
  },

  image: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Image - соотношения сторон и резервная рамка', 'Image - Aspect Ratios & Fallback Frame')}
        viewport={viewport}
        code={`<Image alt="Sector 04 Blueprint" aspect="16-9" caption="Engineering Deck Overview" />`}
      >
        <div className="docs-two-col">
          <Image
            alt={tr('Схема сектора 04', 'Sector 04 Schematic')}
            aspect="16-9"
            caption={tr('Кадр 16:9 с аккуратным резервным отображением', '16:9 viewport frame with graceful fallback')}
            fallbackIcon="radar"
          />
          <Image
            alt={tr('Снимок модульного отсека', 'Module Bay Snapshot')}
            aspect="4-3"
            caption={tr('Аппаратная рамка 4:3', '4:3 hardware frame')}
            fallbackIcon="memory"
          />
        </div>
      </PreviewStage>
    );
  },

  background: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Background - поверхности и чертёжная сетка', 'Background - Surface & Blueprint Grid Patterns')}
        viewport={viewport}
        code={`<Background variant="grid">Blueprint Grid Canvas</Background>`}
      >
        <div className="docs-two-col">
          <Background variant="grid">{tr('Техническая сетка фона', 'Technical Grid Background')}</Background>
          <Background variant="primary">{tr('Основной синий фон SS14', 'SS14 Primary Navy Background')}</Background>
        </div>
      </PreviewStage>
    );
  },

  cover: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Cover - медиа-контейнер с наложенным оверлеем', 'Cover - Media Container with Scrim Overlay')}
        viewport={viewport}
        code={`<Cover height={160} overlay={<strong>Orbital Station NT-14</strong>}>...</Cover>`}
      >
        <Cover
          height={160}
          overlay={
            <>
              <Label variant="highlight">{tr('Сектор 01', 'Sector 01')}</Label>
              <strong style={{ marginTop: 6, fontSize: 16 }}>{tr('Орбитальная станция NT-14', 'Orbital Station NT-14')}</strong>
            </>
          }
        >
          <Background variant="grid" className="swk-height--full">
            <span />
          </Background>
        </Cover>
      </PreviewStage>
    );
  },

  marker: ({ viewport }) => {
    const { tr } = useLocale();
    const [active, setActive] = useState<string>('reactor');
    const points = [
      { id: 'reactor', x: 26, y: 42, label: tr('Ядро реактора - 1.82 МВт', 'Reactor Core - 1.82 MW') },
      { id: 'bridge', x: 56, y: 28, label: tr('Командный мостик - Код Зелёный', 'Command Bridge - Code Green') },
      { id: 'cargo', x: 74, y: 68, label: tr('Грузовой шаттл-док - стыковка', 'Cargo Shuttle Bay - Docked') },
    ];
    const current = points.find((p) => p.id === active);
    return (
      <PreviewStage
        title={tr('Marker - интерактивные метки на схеме станции', 'Marker - Interactive Station Map Hotspots')}
        description={tr('Кликните на маркеры поверх схемы для инспекции точки.', 'Click the markers on the schematic to inspect each hotspot.')}
        viewport={viewport}
        code={`<Marker xPercent={26} yPercent={42} label="Reactor Core" active onClick={...} />`}
        footer={current && <span className="docs-muted">{tr('Активный маркер:', 'Active Marker:')} <strong>{current.label}</strong></span>}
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
    const { tr } = useLocale();
    const [autoplayMode, setAutoplayMode] = useState<'always' | 'hover' | 'inview' | 'manual'>('always');
    const [restartOnPause, setRestartOnPause] = useState(false);
    return (
      <PreviewStage
        title={tr('Video - режимы автозапуска (always / hover / inview / manual) и шкала перемотки', 'Video - Autoplay Modes (Always / Hover / InView / Manual) & Seekable Timeline')}
        description={tr(
          'Кликните по экрану или перетащите ползунок шкалы времени, переключайте скорость воспроизведения и звук.',
          'Click the viewport or drag the timeline scrubber; toggle playback speed and audio mute.'
        )}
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
              restartOnPause: {restartOnPause ? tr('вкл', 'on') : tr('выкл', 'off')}
            </Button>
          </div>
          <Video
            title={tr('КАМ-04 · ИНЖЕНЕРНАЯ ПАЛУБА', 'CAM-04 · ENGINEERING DECK')}
            autoplayMode={autoplayMode}
            restartOnPause={restartOnPause}
          />
        </div>
      </PreviewStage>
    );
  },

  slider: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Slider - горизонтальная карусель карточек', 'Slider - Multi-Card Horizontal Carousel')}
        viewport={viewport}
        code={`<Slider items={modules} />`}
      >
        <Slider
          items={[
            { id: '1', title: tr('Массив SMES', 'SMES Array'), subtitle: tr('Хранение энергии', 'Power storage'), icon: 'bolt' },
            { id: '2', title: tr('Контур атмосферы', 'Atmos Loop'), subtitle: tr('101.3 кПа', '101.3 kPa'), icon: 'sensors' },
            { id: '3', title: tr('Фабрикатор НИО', 'R&D Fabricator'), subtitle: tr('Готов', 'Ready'), icon: 'science' },
            { id: '4', title: tr('Сеть охраны', 'Security Grid'), subtitle: tr('Код Зелёный', 'Code Green'), icon: 'security' },
            { id: '5', title: tr('Площадка шаттла', 'Shuttle Pad'), subtitle: tr('Пристыкован', 'Docked'), icon: 'rocket_launch' },
          ]}
        />
      </PreviewStage>
    );
  },

  slideshow: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Slideshow - покадровая витрина слайдов', 'Slideshow - Single-Frame Showcase')}
        viewport={viewport}
        code={`<Slideshow slides={slides} />`}
      >
        <Slideshow
          slides={[
            { id: '1', title: tr('Инженерный отдел Nanotrasen', 'Nanotrasen Engineering'), description: tr('Мониторинг питания и систем жизнеобеспечения.', 'Power distribution and life-support monitoring.'), icon: 'bolt', tone: 'primary' },
            { id: '2', title: tr('Атмосфера в норме', 'Atmospherics Nominal'), description: tr('Все сектора в норме по O₂ и давлению.', 'All sectors nominal for O₂ and pressure.'), icon: 'check_circle', tone: 'positive' },
            { id: '3', title: tr('Аварийная герметизация', 'Emergency Containment'), description: tr('Протокол мгновенной изоляции при разгерметизации.', 'Instant isolation protocol triggered on hull breach.'), icon: 'warning', tone: 'danger' },
          ]}
        />
      </PreviewStage>
    );
  },

  animation: ({ viewport }) => {
    const { tr } = useLocale();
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
          title={tr('Material Design 3 Expressive - лаборатория физики движения и пружин', 'Material Design 3 Expressive - Motion Physics & Spring Lab')}
          description={tr(
            'Сравнение физики M3 Expressive (Spatial с перелётом при ζ = 0.6/0.8, Effects без перелёта при ζ = 1.0) против M3 Standard.',
            'Comparing M3 Expressive physics (Spatial overshoot at ζ = 0.6/0.8, critically damped Effects at ζ = 1.0) against M3 Standard.'
          )}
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
                {tr('Запустить тест', 'Launch Race')}
              </Button>
            </div>

            <div className="docs-motion-grid">
              <div className="docs-motion-chart">
                <div className="docs-motion-chart__head">
                  <strong>
                    {tr(
                      `Аналитический отклик пружины (0 - ${Math.round(maxSec * 1000)} мс)`,
                      `Analytical Spring Response (0 - ${Math.round(maxSec * 1000)}ms)`
                    )}
                  </strong>
                  <span className="docs-pill docs-pill--review">
                    {expTok.kind === 'spatial'
                      ? tr(`Перелёт +${overshootPct}%`, `Overshoot +${overshootPct}%`)
                      : tr('Критическое демпфирование (0%)', 'Critically Damped (0%)')}
                  </span>
                </div>
                <svg
                  viewBox="0 0 420 150"
                  className="docs-motion-svg"
                  role="img"
                  aria-label={tr(`Кривая пружины ${expTok.label}`, `${expTok.label} spring curve`)}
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
                    {Math.round(maxSec * 1000)}{tr('мс', 'ms')}
                  </text>
                  <path d={stdCurve.d} className="docs-motion-curve docs-motion-curve--standard" />
                  <path d={expCurve.d} className="docs-motion-curve docs-motion-curve--expressive" />
                </svg>
                <div className="docs-motion-legend">
                  <span>
                    <i className="docs-motion-dot docs-motion-dot--exp" />
                    M3 Expressive (ζ={expTok.damping}, k={expTok.stiffness}, {expTok.durationMs}{tr(' мс', 'ms')})
                  </span>
                  <span>
                    <i className="docs-motion-dot docs-motion-dot--std" />
                    M3 Standard (ζ={stdTok.damping}, k={stdTok.stiffness}, {stdTok.durationMs}{tr(' мс', 'ms')})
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
                        {raced ? tr('EFFECTS АКТИВНЫ (ζ = 1.0)', 'EFFECTS ACTIVE (ζ = 1.0)') : tr('ОЖИДАНИЕ', 'IDLE STATE')}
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
                        {raced ? tr('EFFECTS АКТИВНЫ (ζ = 1.0)', 'EFFECTS ACTIVE (ζ = 1.0)') : tr('ОЖИДАНИЕ', 'IDLE STATE')}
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
          title={tr('Animation - декларативные пресеты анимации M3 Expressive', 'Animation - Declarative M3 Expressive Keyframe Presets')}
          description={tr(
            'Выберите пресет и скорость (fast / default / slow): transform использует Spatial-пружину с перелётом, а opacity - Effects без перелёта.',
            'Choose a preset and speed (fast / default / slow): transform uses a Spatial spring with overshoot, while opacity uses critically damped Effects with zero overshoot.'
          )}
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
                {tr('Повторить', 'Replay')}
              </Button>
            </div>
            <Animation type={type} speed={speed} playKey={playKey}>
              <Tile variant="primary" size="small">
                {tr('Пресет:', 'Preset:')} <strong>{type}</strong> · {tr('скорость:', 'speed:')} <strong>{speed}</strong> ({tr('разделение Spatial/Effects в M3 Expressive', 'M3 Expressive split Spatial/Effects')})
              </Tile>
            </Animation>
          </div>
        </PreviewStage>
      </div>
    );
  },

  transition: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Transition - переходы оверлея при наведении', 'Transition - Hover Overlay Transitions')}
        description={tr('Наведите курсор на любую карточку ниже.', 'Hover over any card below to preview the transition.')}
        viewport={viewport}
        code={`<Transition effect="slide-bottom" overlay={<Button size="small" variant="primary">Inspect</Button>}>...</Transition>`}
      >
        <div className="docs-three-col">
          {(['fade', 'scale-up', 'slide-bottom'] as const).map((eff) => (
            <Transition
              key={eff}
              effect={eff}
              overlay={<Button size="small" variant="primary">{tr('Эффект:', 'Effect:')} {eff}</Button>}
            >
              <Tile variant="default" size="medium">{tr('Наведите', 'Hover')} ({eff})</Tile>
            </Transition>
          ))}
        </div>
      </PreviewStage>
    );
  },

  scroll: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Scroll - плавный переход к якорю', 'Scroll - Smooth Anchor Jump')}
        viewport={viewport}
        code={`<ScrollTrigger targetId="scroll-anchor-end" label="Jump to Bottom" />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <ScrollTrigger targetId="demo-scroll-end" label={tr('Прокрутить вниз', 'Scroll to Bottom')} />
            <ScrollTrigger targetId="demo-scroll-start" label={tr('Прокрутить вверх', 'Scroll to Top')} />
          </div>
          <div style={{ height: 140, overflowY: 'auto', border: '1px solid var(--swk-border-default)', padding: 12, background: 'var(--swk-bg-surface)' }}>
            <div id="demo-scroll-start" style={{ paddingBottom: 140 }}><strong>{tr('Верхний якорь', 'Top Anchor')}</strong></div>
            <div id="demo-scroll-end"><strong>{tr('Достигнут нижний якорь', 'Bottom Anchor Reached')}</strong></div>
          </div>
        </div>
      </PreviewStage>
    );
  },

  scrollspy: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Scrollspy - отслеживание активной секции в области просмотра', 'Scrollspy - Viewport Active Section Tracking')}
        description={tr(
          'Прокрутите контейнер или кликайте по вкладкам - активная секция подсвечивается через IntersectionObserver.',
          'Scroll the container or click the tabs - the active section highlights automatically via IntersectionObserver.'
        )}
        viewport={viewport}
        code={`<Scrollspy sections={[...]} />`}
      >
        <Scrollspy
          sections={[
            { id: 'sec-1', title: tr('01. Питание', '01. Power'), body: tr('Состояние генераторов и SMES-накопителей.', 'Generator telemetry and SMES battery array status.') },
            { id: 'sec-2', title: tr('02. Атмосфера', '02. Atmos'), body: tr('Контуры фильтрации, охлаждения и давления.', 'Filtration, cooling, and pressure regulation loops.') },
            { id: 'sec-3', title: tr('03. Охрана', '03. Security'), body: tr('Журнал доступов, камер и аварийных заслонок.', 'Access logs, surveillance cameras, and emergency shutters.') },
          ]}
        />
      </PreviewStage>
    );
  },

  parallax: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Parallax - сдвиг глубины при прокрутке', 'Parallax - Scroll-Linked Depth Shift')}
        description={tr(
          'Прокрутите область ниже, чтобы увидеть смещение слоёв и масштаба.',
          'Scroll the container below to observe the depth shift and subtle scale change.'
        )}
        viewport={viewport}
        code={`<Parallax title="SECTOR 07 · ORBITAL ARRAY" />`}
      >
        <Parallax
          title={tr('СЕКТОР 07 · ОРБИТАЛЬНАЯ РЕШЁТКА', 'SECTOR 07 · ORBITAL ARRAY')}
          subtitle={tr('Прокрутите этот контейнер, чтобы увидеть параллакс-смещение глубины', 'Scroll this container to observe parallax depth shift')}
        />
      </PreviewStage>
    );
  },
};
