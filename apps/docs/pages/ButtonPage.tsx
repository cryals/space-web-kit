import { useMemo, useState } from 'react';
import { getButtonSpec, getCategoryLabel } from '@swk/design-system';
import {
  Button,
  ButtonGroup,
  Icon,
  type SwkButtonVariant,
  type SwkControlSize,
  type SwkForcedButtonState,
  type SwkIconName,
  type SwkIconPosition,
} from '@swk/components';
import { PreviewStage, type ViewportPreset } from '../components/PreviewStage';
import { SpecTable } from '../components/SpecTable';
import { useLocale } from '../i18n';

interface ButtonPageProps {
  viewport: ViewportPreset;
}

const PLAYGROUND_ICONS: Array<{ value: '' | SwkIconName; label: string }> = [
  { value: '', label: 'None' },
  { value: 'power_settings_new', label: 'power_settings_new' },
  { value: 'bolt', label: 'bolt' },
  { value: 'shield', label: 'shield' },
  { value: 'warning', label: 'warning' },
  { value: 'settings', label: 'settings' },
  { value: 'terminal', label: 'terminal' },
  { value: 'refresh', label: 'refresh' },
  { value: 'arrow_forward', label: 'arrow_forward' },
  { value: 'download', label: 'download' },
  { value: 'delete', label: 'delete' },
  { value: 'lock', label: 'lock' },
  { value: 'check', label: 'check' },
];

const VARIANTS: SwkButtonVariant[] = [
  'primary',
  'secondary',
  'default',
  'danger',
  'ghost',
  'link',
];

const SIZES: SwkControlSize[] = ['small', 'medium', 'large'];

export function ButtonPage({ viewport }: ButtonPageProps) {
  const { locale, tr } = useLocale();
  const buttonSpec = useMemo(() => getButtonSpec(locale), [locale]);

  const [variant, setVariant] = useState<SwkButtonVariant>('primary');
  const [size, setSize] = useState<SwkControlSize>('medium');
  const [customLabel, setCustomLabel] = useState<string | null>(null);
  const [icon, setIcon] = useState<'' | SwkIconName>('power_settings_new');
  const [iconPosition, setIconPosition] = useState<SwkIconPosition>('left');
  const [disabled, setDisabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);
  const [square, setSquare] = useState(false);
  const [forceState, setForceState] = useState<SwkForcedButtonState>('default');
  const [lastClickLog, setLastClickLog] = useState<string | null>(null);

  const [airlockMode, setAirlockMode] = useState<'open' | 'cycle' | 'bolt'>('cycle');
  const [verticalNav, setVerticalNav] = useState<'atmos' | 'power' | 'comms'>('atmos');
  const [asyncLoading, setAsyncLoading] = useState(false);

  const label = customLabel ?? tr('Запустить двигатели', 'Engage Thrusters');
  const eventLog =
    lastClickLog ??
    tr(
      'Нажмите кнопку в Live Preview, чтобы увидеть событие click.',
      'Click the button in Live Preview to observe the click event.'
    );

  const handlePlaygroundClick = () => {
    const stamp = new Date().toLocaleTimeString(locale === 'ru' ? 'ru-RU' : 'en-US', {
      hour12: false,
    });
    setLastClickLog(
      `[${stamp}] click · variant="${variant}" size="${size}"${icon ? ` icon="${icon}"` : ''}`
    );
  };

  const playgroundCodeTabs = useMemo(() => {
    const props: string[] = [];
    if (variant !== 'default') props.push(`variant="${variant}"`);
    if (size !== 'medium') props.push(`size="${size}"`);
    if (icon) props.push(`icon="${icon}"`);
    if (icon && iconPosition !== 'left') props.push(`iconPosition="${iconPosition}"`);
    if (disabled) props.push('disabled');
    if (loading) props.push('loading');
    if (selected) props.push('selected');
    if (fullWidth) props.push('fullWidth');
    if (square) props.push('square');
    if (!label && icon) props.push(`ariaLabel="${icon}"`);

    const propStr = props.length > 0 ? ' ' + props.join(' ') : '';
    const tsxCode = label
      ? `<Button${propStr} onClick={handleAction}>\n  ${label}\n</Button>`
      : `<Button${propStr} onClick={handleAction} />`;

    const razorProps: string[] = [`Variant="SwkButtonVariant.${capitalize(variant)}"`];
    if (size !== 'medium') razorProps.push(`Size="SwkControlSize.${capitalize(size)}"`);
    if (icon) razorProps.push(`Icon="${icon}"`);
    if (icon && iconPosition !== 'left') razorProps.push('IconPosition="SwkIconPosition.Right"');
    if (disabled) razorProps.push('Disabled="@true"');
    if (loading) razorProps.push('Loading="@true"');
    if (selected) razorProps.push('Selected="@true"');
    if (fullWidth) razorProps.push('FullWidth="@true"');
    if (square) razorProps.push('Square="@true"');
    razorProps.push('OnClick="@HandleAction"');

    const razorCode = label
      ? `<SwkButton ${razorProps.join(' ')}>\n    ${label}\n</SwkButton>`
      : `<SwkButton ${razorProps.join(' ')} />`;

    return [
      { id: 'tsx', label: 'Browser (TSX)', code: tsxCode },
      { id: 'razor', label: 'S&box Razor (Spec)', code: razorCode },
    ];
  }, [variant, size, label, icon, iconPosition, disabled, loading, selected, fullWidth, square]);

  const handleAsyncDemo = () => {
    if (asyncLoading) return;
    setAsyncLoading(true);
    window.setTimeout(() => setAsyncLoading(false), 1200);
  };

  return (
    <div className="docs-page">
      <header className="docs-page-header">
        <div className="docs-page-header__meta">
          <span className="docs-pill">{getCategoryLabel('actions', locale)}</span>
          <span className="docs-pill">SS14 + TGUI</span>
          <a
            href={buttonSpec.uikitReference}
            target="_blank"
            rel="noreferrer"
            className="docs-ext-link"
          >
            {tr('Референс UIkit', 'UIkit Reference')}
            <Icon name="open_in_new" size={13} />
          </a>
        </div>
        <h1 className="docs-h1">Button</h1>
        <p className="docs-lead">{buttonSpec.purpose}</p>
      </header>

      <PreviewStage
        title={tr('Интерактивная песочница', 'Interactive Playground')}
        description={tr(
          'Меняйте свойства справа, нажимайте кнопку, переключайте геометрию (Chamfer / Sharp) и палитру в верхней панели.',
          'Adjust properties on the right, click the button, and toggle geometry (Chamfer / Sharp) or palette in the top bar.'
        )}
        viewport={viewport}
        codeTabs={playgroundCodeTabs}
        footer={
          <div className="docs-event-log">
            <span className="docs-event-log__tag">{tr('СОБЫТИЕ', 'EVENT')}</span>
            <code>{eventLog}</code>
          </div>
        }
        controls={
          <div className="docs-controls">
            <div className="docs-controls__title">{tr('Свойства', 'Properties')}</div>

            <label className="docs-field">
              <span>variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as SwkButtonVariant)}
              >
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label className="docs-field">
              <span>size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as SwkControlSize)}
              >
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label className="docs-field">
              <span>{tr('подпись (пусто = только иконка)', 'label (empty = icon-only)')}</span>
              <input
                type="text"
                value={label}
                onChange={(e) => setCustomLabel(e.target.value)}
                placeholder={tr('Оставьте пустым для icon-only', 'Empty for icon-only')}
              />
            </label>

            <div className="docs-field-row">
              <label className="docs-field">
                <span>icon (Material Sharp)</span>
                <select
                  value={icon}
                  onChange={(e) => setIcon(e.target.value as '' | SwkIconName)}
                >
                  {PLAYGROUND_ICONS.map((ic) => (
                    <option key={ic.value || 'none'} value={ic.value}>
                      {ic.value ? ic.label : tr('Нет', 'None')}
                    </option>
                  ))}
                </select>
              </label>

              <label className="docs-field">
                <span>iconPosition</span>
                <select
                  value={iconPosition}
                  onChange={(e) => setIconPosition(e.target.value as SwkIconPosition)}
                  disabled={!icon}
                >
                  <option value="left">left</option>
                  <option value="right">right</option>
                </select>
              </label>
            </div>

            <label className="docs-field">
              <span>{tr('состояние превью', 'preview state')}</span>
              <select
                value={forceState}
                onChange={(e) => setForceState(e.target.value as SwkForcedButtonState)}
              >
                <option value="default">{tr('интерактивно (авто)', 'interactive (auto)')}</option>
                <option value="hover">forced :hover</option>
                <option value="active">forced :active</option>
                <option value="focus">forced :focus</option>
              </select>
            </label>

            <div className="docs-checks">
              <label className="docs-check">
                <input
                  type="checkbox"
                  checked={disabled}
                  onChange={(e) => setDisabled(e.target.checked)}
                />
                <span>disabled</span>
              </label>
              <label className="docs-check">
                <input
                  type="checkbox"
                  checked={loading}
                  onChange={(e) => setLoading(e.target.checked)}
                />
                <span>loading</span>
              </label>
              <label className="docs-check">
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={(e) => setSelected(e.target.checked)}
                />
                <span>selected</span>
              </label>
              <label className="docs-check">
                <input
                  type="checkbox"
                  checked={fullWidth}
                  onChange={(e) => setFullWidth(e.target.checked)}
                />
                <span>fullWidth</span>
              </label>
              <label className="docs-check">
                <input
                  type="checkbox"
                  checked={square}
                  onChange={(e) => setSquare(e.target.checked)}
                />
                <span>square</span>
              </label>
            </div>
          </div>
        }
      >
        <div className="docs-playground-stage">
          <Button
            variant={variant}
            size={size}
            icon={icon || undefined}
            iconPosition={iconPosition}
            disabled={disabled}
            loading={loading}
            selected={selected}
            fullWidth={fullWidth}
            square={square}
            forceState={forceState === 'default' ? undefined : forceState}
            ariaLabel={!label ? icon || tr('Действие', 'Action') : undefined}
            onClick={handlePlaygroundClick}
          >
            {label}
          </Button>
        </div>
      </PreviewStage>

      <div className="docs-examples-stack">
        <PreviewStage
          title={tr(
            'Варианты (Палитра SS14 + тонкий 1px контур)',
            'Variants (SS14 Palette + 1px Thin Perimeter)'
          )}
          description={tr(
            'Тонкая 1px обводка проходит по всему периметру, включая 45° фаски SS14.',
            'A crisp 1px border wraps the entire 6-sided perimeter, including 45° chamfers.'
          )}
          viewport={viewport}
          code={buttonSpec.usageExamples[0].code}
        >
          <div className="docs-row-wrap">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="default">Default</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </PreviewStage>

        <PreviewStage
          title={tr('Состояния и аккуратный фокус', 'States & Refined Focus')}
          description={tr(
            'Аккуратный фокус через подсветку тонкой рамки --swk-focus-border и мягкий ореол по контуру без грубого внешнего outline.',
            'Refined focus via thin --swk-focus-border highlight and a tight contour halo without a bulky outer outline.'
          )}
          viewport={viewport}
          code={`<Button variant="primary">Default</Button>
<Button variant="primary" disabled>Disabled</Button>
<Button variant="primary" loading>Loading</Button>
<Button variant="default" selected>Selected</Button>`}
        >
          <div className="docs-row-wrap">
            <Button variant="primary">Default</Button>
            <Button variant="primary" forceState="hover">
              Hover
            </Button>
            <Button variant="primary" forceState="active">
              Active
            </Button>
            <Button variant="primary" forceState="focus">
              Focus
            </Button>
            <Button variant="default" forceState="focus">
              Focus Default
            </Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
            <Button variant="primary" loading>
              Loading
            </Button>
            <Button variant="default" selected>
              Selected
            </Button>
            <Button
              variant="secondary"
              icon="upload"
              loading={asyncLoading}
              onClick={handleAsyncDemo}
            >
              {asyncLoading
                ? tr('Синхронизация...', 'Syncing...')
                : tr('Тест загрузки', 'Test Async')}
            </Button>
          </div>
        </PreviewStage>

        <PreviewStage
          title={tr(
            'Размеры, иконки Material Symbols Sharp и полная ширина',
            'Sizes, Material Symbols Sharp Icons & Full Width'
          )}
          description={tr(
            'Рубленые иконки Google Material Symbols Sharp, квадратные icon-only контролы и полноширинный режим.',
            'Sharp Google Material Symbols icons, square icon-only controls, and full-width layout mode.'
          )}
          viewport={viewport}
          code={buttonSpec.usageExamples[1].code}
        >
          <div className="docs-col-stack">
            <div className="docs-row-wrap">
              <Button variant="primary" size="small">
                Small
              </Button>
              <Button variant="primary" size="medium">
                Medium
              </Button>
              <Button variant="primary" size="large">
                Large
              </Button>
            </div>
            <div className="docs-row-wrap">
              <Button variant="primary" icon="power_settings_new">
                {tr('Активировать реактор', 'Activate Reactor')}
              </Button>
              <Button variant="default" icon="arrow_forward" iconPosition="right">
                {tr('Следующий сектор', 'Next Sector')}
              </Button>
              <Button variant="danger" icon="delete">
                {tr('Сброс', 'Purge')}
              </Button>
              <span className="docs-specimen-divider" />
              <Button variant="default" icon="settings" ariaLabel={tr('Настройки', 'Settings')} />
              <Button variant="primary" icon="bolt" ariaLabel={tr('Ускорение', 'Boost')} />
              <Button variant="ghost" icon="refresh" ariaLabel={tr('Обновить', 'Refresh')} />
              <Button variant="danger" icon="lock" ariaLabel={tr('Блокировка', 'Lock')} />
            </div>
            <Button variant="secondary" icon="terminal" fullWidth>
              {tr('Выполнить команду консольного узла', 'Execute Station Console Command')}
            </Button>
          </div>
        </PreviewStage>

        <PreviewStage
          title={tr(
            'Сцепленная группа ButtonGroup (OpenRight / OpenBoth / OpenLeft)',
            'ButtonGroup (SS14 OpenRight / OpenBoth / OpenLeft)'
          )}
          description={tr(
            'Кнопки стыкуются с общей 1px границей; крайние сохраняют диагональные фаски, внутренние становятся прямоугольными.',
            'Buttons join along a shared 1px seam; outer edges preserve diagonal chamfers while inner seams stay square.'
          )}
          viewport={viewport}
          code={buttonSpec.usageExamples[2].code}
        >
          <div className="docs-row-wrap docs-row-wrap--start">
            <ButtonGroup>
              <Button
                variant="default"
                icon="lock_open"
                selected={airlockMode === 'open'}
                onClick={() => setAirlockMode('open')}
              >
                {tr('Открыть', 'Open')}
              </Button>
              <Button
                variant="default"
                icon="refresh"
                selected={airlockMode === 'cycle'}
                onClick={() => setAirlockMode('cycle')}
              >
                {tr('Цикл', 'Cycle')}
              </Button>
              <Button
                variant="danger"
                icon="lock"
                selected={airlockMode === 'bolt'}
                onClick={() => setAirlockMode('bolt')}
              >
                {tr('Болты', 'Bolt')}
              </Button>
            </ButtonGroup>

            <ButtonGroup>
              <Button variant="default" size="small" icon="remove" ariaLabel={tr('Уменьшить', 'Decrease')} />
              <Button variant="default" size="small">
                {tr('101.3 кПа', '101.3 kPa')}
              </Button>
              <Button variant="default" size="small" icon="add" ariaLabel={tr('Увеличить', 'Increase')} />
            </ButtonGroup>

            <ButtonGroup orientation="vertical">
              <Button
                variant="default"
                size="small"
                icon="sensors"
                selected={verticalNav === 'atmos'}
                onClick={() => setVerticalNav('atmos')}
              >
                {tr('Атмосферика', 'Atmospherics')}
              </Button>
              <Button
                variant="default"
                size="small"
                icon="bolt"
                selected={verticalNav === 'power'}
                onClick={() => setVerticalNav('power')}
              >
                {tr('Энергосеть', 'Power Grid')}
              </Button>
              <Button
                variant="default"
                size="small"
                icon="terminal"
                selected={verticalNav === 'comms'}
                onClick={() => setVerticalNav('comms')}
              >
                {tr('Связь', 'Comms Relay')}
              </Button>
            </ButtonGroup>
          </div>
        </PreviewStage>
      </div>

      <SpecTable spec={buttonSpec} />
    </div>
  );
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
