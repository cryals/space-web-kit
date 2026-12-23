import { useState } from 'react';
import {
  Accordion,
  Alert,
  Badge,
  Breadcrumb,
  Button,
  Checkbox,
  Countdown,
  Dotnav,
  Dropnav,
  Filter,
  FormField,
  Iconnav,
  Input,
  Label,
  Nav,
  Navbar,
  NotificationStack,
  Pagination,
  Placeholder,
  Progress,
  Radio,
  Range,
  Search,
  Select,
  Slidenav,
  SlidenavContainer,
  Sortable,
  Spinner,
  Subnav,
  Switcher,
  Tab,
  Table,
  Textarea,
  Thumbnav,
  Upload,
  type NotificationItem,
} from '@swk/components';
import { PreviewStage } from '../components/PreviewStage';
import { useLocale } from '../i18n';
import type { ComponentDemoEntry } from './types';

type DemoNoticeKind = 'docking' | 'telemetry' | 'nominal' | 'alert';

interface DemoNoticeRecord {
  id: string;
  kind: DemoNoticeKind;
  variant: NonNullable<NotificationItem['variant']>;
}

export const FEEDBACK_FORMS_NAV_DEMOS: Record<string, ComponentDemoEntry> = {
  alert: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Alert - Статусные баннеры и закрытие', 'Alert — Status Banners & Dismiss')}
        viewport={viewport}
        code={`<Alert variant="primary" title="System Update" closable>Firmware synced.</Alert>
<Alert variant="success" title="Pressurization Nominal">All decks at 101.3 kPa.</Alert>
<Alert variant="warning" title="Power Draw Elevated">SMES reserve below 40%.</Alert>
<Alert variant="danger" title="Hull Breach" closable>Atmospherics alarm in Sector 3.</Alert>`}
      >
        <div className="docs-col-stack">
          <Alert variant="primary" title={tr('Обновление системы', 'System Update')} closable>
            {tr('Прошивка v4.12 установлена на кластер консолей.', 'Firmware v4.12 applied to console cluster.')}
          </Alert>
          <Alert variant="success" title={tr('Герметизация в норме', 'Pressurization Nominal')}>
            {tr('На всех палубах станции стабильное давление 101.3 кПа.', 'All station decks stable at 101.3 kPa.')}
          </Alert>
          <Alert variant="warning" title={tr('Повышенное энергопотребление', 'Power Draw Elevated')}>
            {tr('Запас основного SMES опустился ниже 40%.', 'Main SMES reserve dropped below 40%.')}
          </Alert>
          <Alert variant="danger" title={tr('Обнаружена разгерметизация', 'Hull Breach Detected')} closable>
            {tr('В грузовом отсеке 2 активированы аварийные заслонки.', 'Emergency shutters engaged in Cargo Bay 2.')}
          </Alert>
        </div>
      </PreviewStage>
    );
  },

  badge: ({ viewport }) => {
    const { tr } = useLocale();
    const [shape, setShape] = useState<'chamfer' | 'square' | 'pill'>('chamfer');
    const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
    const [outline, setOutline] = useState(false);
    return (
      <PreviewStage
        title={tr('Badge - Счётчики SS14 со скосом, прямоугольные и капсулы', 'Badge — SS14 Chamfer, Square & Pill Counters')}
        description={tr(
          'Вариативные счётчики: скошенные углы 45° в стиле SS14 (по умолчанию), строгий прямоугольник TGUI и классическая капсула UIkit.',
          'Flexible counters: 45° chamfered SS14 corners (default), sharp TGUI rectangles, and classic UIkit pills.'
        )}
        viewport={viewport}
        code={`<Badge variant="default" shape="${shape}" size="${size}"${outline ? ' outline' : ''}>0</Badge>
<Badge variant="primary" shape="${shape}" size="${size}"${outline ? ' outline' : ''}>12</Badge>
<Badge variant="success" shape="${shape}" size="${size}"${outline ? ' outline' : ''}>99+</Badge>
<Badge variant="warning" shape="${shape}" size="${size}"${outline ? ' outline' : ''}>3</Badge>
<Badge variant="danger" shape="${shape}" size="${size}"${outline ? ' outline' : ''}>7</Badge>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['chamfer', 'square', 'pill'] as const).map((s) => (
              <Button key={s} size="small" selected={shape === s} onClick={() => setShape(s)}>
                shape: {s}
              </Button>
            ))}
            {(['small', 'medium', 'large'] as const).map((sz) => (
              <Button key={sz} size="small" variant="ghost" selected={size === sz} onClick={() => setSize(sz)}>
                {sz}
              </Button>
            ))}
            <Button size="small" variant="secondary" selected={outline} onClick={() => setOutline((v) => !v)}>
              outline: {outline ? tr('вкл', 'on') : tr('выкл', 'off')}
            </Button>
          </div>
          <div className="docs-row-wrap" style={{ gap: 10 }}>
            <Badge variant="default" shape={shape} size={size} outline={outline}>0</Badge>
            <Badge variant="primary" shape={shape} size={size} outline={outline}>12</Badge>
            <Badge variant="secondary" shape={shape} size={size} outline={outline} icon="sensors">
              {tr('4 кан.', '4 ch')}
            </Badge>
            <Badge variant="success" shape={shape} size={size} outline={outline}>99+</Badge>
            <Badge variant="warning" shape={shape} size={size} outline={outline}>3</Badge>
            <Badge variant="danger" shape={shape} size={size} outline={outline}>7</Badge>
            <Badge variant="highlight" shape={shape} size={size} outline={outline}>
              {tr('КОМ', 'CMD')}
            </Badge>
          </div>
        </div>
      </PreviewStage>
    );
  },

  label: ({ viewport }) => {
    const { tr } = useLocale();
    const [shape, setShape] = useState<'square' | 'chamfer'>('chamfer');
    const [size, setSize] = useState<'small' | 'medium'>('medium');
    return (
      <PreviewStage
        title={tr('Label - Семантические теги статуса SS14 (скос и прямоугольник)', 'Label — Semantic SS14 Status Tags (Chamfer & Square)')}
        viewport={viewport}
        code={`<Label shape="${shape}" size="${size}">Default</Label>
<Label variant="primary" shape="${shape}" icon="terminal">System</Label>
<Label variant="success" shape="${shape}" icon="check_circle">Online</Label>
<Label variant="warning" shape="${shape}" icon="warning">Caution</Label>
<Label variant="danger" shape="${shape}" icon="error">Critical</Label>
<Label variant="highlight" shape="${shape}" icon="star">Command</Label>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['chamfer', 'square'] as const).map((s) => (
              <Button key={s} size="small" selected={shape === s} onClick={() => setShape(s)}>
                shape: {s}
              </Button>
            ))}
            {(['small', 'medium'] as const).map((sz) => (
              <Button key={sz} size="small" variant="ghost" selected={size === sz} onClick={() => setSize(sz)}>
                size: {sz}
              </Button>
            ))}
          </div>
          <div className="docs-row-wrap">
            <Label shape={shape} size={size}>{tr('Обычный', 'Default')}</Label>
            <Label variant="primary" shape={shape} size={size} icon="terminal">{tr('Система', 'System')}</Label>
            <Label variant="success" shape={shape} size={size} icon="check_circle">{tr('В сети', 'Online')}</Label>
            <Label variant="warning" shape={shape} size={size} icon="warning">{tr('Внимание', 'Caution')}</Label>
            <Label variant="danger" shape={shape} size={size} icon="error">{tr('Критично', 'Critical')}</Label>
            <Label variant="highlight" shape={shape} size={size} icon="star">{tr('Командование', 'Command')}</Label>
          </div>
        </div>
      </PreviewStage>
    );
  },

  notification: ({ viewport }) => {
    const { tr } = useLocale();
    const [entries, setEntries] = useState<DemoNoticeRecord[]>([
      { id: '1', kind: 'docking', variant: 'success' },
    ]);
    const push = (variant: NonNullable<NotificationItem['variant']>, kind: DemoNoticeKind) => {
      const id = String(Date.now() + Math.random());
      setEntries((prev) => [{ id, kind, variant }, ...prev.slice(0, 3)]);
    };
    const noticeCopy: Record<DemoNoticeKind, { title: string; message: string }> = {
      docking: {
        title: tr('Стыковка завершена', 'Docking Complete'),
        message: tr('Шаттл снабжения закреплён в отсеке 2.', 'Supply shuttle anchored at Bay 2.'),
      },
      telemetry: {
        title: tr('Телеметрия', 'Telemetry'),
        message: tr('Синхронизировано с центральным сервером.', 'Synced with central server.'),
      },
      nominal: {
        title: tr('В норме', 'Nominal'),
        message: tr('Давление охладителя восстановлено.', 'Coolant pressure restored.'),
      },
      alert: {
        title: tr('Тревога', 'Alert'),
        message: tr('Обнаружен принудительный взлом шлюза!', 'Airlock override detected!'),
      },
    };
    const items: NotificationItem[] = entries.map((entry) => ({
      id: entry.id,
      variant: entry.variant,
      title: noticeCopy[entry.kind].title,
      message: noticeCopy[entry.kind].message,
    }));
    return (
      <PreviewStage
        title={tr('Notification - Интерактивный стек уведомлений', 'Notification — Interactive Toast Stack')}
        description={tr(
          'Нажимайте кнопки, чтобы отправлять уведомления и закрывать их.',
          'Click the buttons below to push notifications and dismiss them.'
        )}
        viewport={viewport}
        code={`<NotificationStack items={items} position="inline" onDismiss={dismiss} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" variant="primary" onClick={() => push('primary', 'telemetry')}>
              {tr('Отправить инфо', 'Push Info')}
            </Button>
            <Button size="small" variant="default" onClick={() => push('success', 'nominal')}>
              {tr('Отправить успех', 'Push Success')}
            </Button>
            <Button size="small" variant="danger" onClick={() => push('danger', 'alert')}>
              {tr('Отправить тревогу', 'Push Danger')}
            </Button>
          </div>
          <NotificationStack
            items={items}
            position="inline"
            onDismiss={(id) => setEntries((prev) => prev.filter((x) => x.id !== id))}
          />
        </div>
      </PreviewStage>
    );
  },

  placeholder: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Placeholder - Контейнер пустого состояния', 'Placeholder — Empty State Container')}
        viewport={viewport}
        code={`<Placeholder icon="folder" title="No Active Manifests" description="Create a new order to dispatch cargo." action={<Button variant="primary" icon="add">New Order</Button>} />`}
      >
        <Placeholder
          icon="folder"
          title={tr('Нет активных накладных на груз', 'No Active Cargo Manifests')}
          description={tr(
            'Нет активных заявок на поставку. Создайте новый заказ или импортируйте шаблон.',
            'No active supply requests yet. Create a new order or import a template.'
          )}
          action={
            <Button variant="primary" size="small" icon="add">
              {tr('Создать накладную', 'Create Manifest')}
            </Button>
          }
        />
      </PreviewStage>
    );
  },

  progress: ({ viewport }) => {
    const { tr } = useLocale();
    const [val, setVal] = useState(68);
    return (
      <PreviewStage
        title={tr('Progress - Интерактивные шкалы телеметрии', 'Progress — Interactive Telemetry Bars')}
        viewport={viewport}
        code={`<Progress value={${val}} variant="primary" label="SMES Charge" showValue />
<Progress value={92} variant="success" label="O2 Tank" showValue />
<Progress value={28} variant="danger" label="Core Integrity" showValue />`}
      >
        <div className="docs-col-stack">
          <Range value={val} min={0} max={100} unit="%" onChange={setVal} />
          <Progress value={val} variant="primary" label={tr('Заряд SMES', 'SMES Charge')} showValue />
          <Progress value={92} variant="success" size="small" label={tr('Запас O₂', 'O₂ Reserve')} showValue />
          <Progress value={54} variant="warning" size="medium" label={tr('Тепловой буфер', 'Thermal Buffer')} showValue />
          <Progress value={24} variant="danger" size="large" label={tr('Конденсатор щита', 'Shield Capacitor')} showValue />
        </div>
      </PreviewStage>
    );
  },

  spinner: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Spinner - Индикаторы загрузки', 'Spinner — Loading Indicators')}
        viewport={viewport}
        code={`<Spinner size="small" />
<Spinner size="medium" label="Synchronizing..." />
<Spinner size="large" />`}
      >
        <div className="docs-row-wrap" style={{ gap: 20 }}>
          <Spinner size="small" label={tr('Малый', 'Small')} />
          <Spinner size="medium" label={tr('Синхронизация...', 'Synchronizing...')} />
          <Spinner size="large" label={tr('Крупный', 'Large')} />
        </div>
      </PreviewStage>
    );
  },

  countdown: ({ viewport }) => {
    const { tr } = useLocale();
    const [running, setRunning] = useState(true);
    const [seed, setSeed] = useState(9425);
    return (
      <PreviewStage
        title={tr('Countdown - Живой табличный таймер', 'Countdown — Live Tabular Timer')}
        viewport={viewport}
        code={`<Countdown initialSeconds={9425} running={${running}} />`}
      >
        <div className="docs-col-stack">
          <Countdown initialSeconds={seed} running={running} />
          <div className="docs-row-wrap">
            <Button size="small" variant="primary" icon={running ? 'pause' : 'play_arrow'} onClick={() => setRunning((r) => !r)}>
              {running ? tr('Пауза', 'Pause') : tr('Продолжить', 'Resume')}
            </Button>
            <Button size="small" icon="refresh" onClick={() => setSeed((s) => (s === 9425 ? 3661 : 9425))}>
              {tr('Сбросить', 'Reset')}
            </Button>
          </div>
        </div>
      </PreviewStage>
    );
  },

  table: ({ viewport }) => {
    const { tr } = useLocale();
    const [selectedId, setSelectedId] = useState<string | null>('smes-1');
    const [compact, setCompact] = useState(false);
    const statusLabels = {
      online: tr('В сети', 'Online'),
      standby: tr('Ожидание', 'Standby'),
      overload: tr('Перегрузка', 'Overload'),
    } as const;
    const rows: Array<{
      id: string;
      unit: string;
      deck: string;
      load: string;
      status: keyof typeof statusLabels;
    }> = [
      { id: 'smes-1', unit: 'SMES-01', deck: tr('Инженерия', 'Engineering'), load: tr('640 кВт', '640 kW'), status: 'online' },
      { id: 'smes-2', unit: 'SMES-02', deck: tr('Медотсек', 'Medbay'), load: tr('310 кВт', '310 kW'), status: 'online' },
      { id: 'smes-3', unit: 'SMES-03', deck: tr('Карго', 'Cargo'), load: tr('125 кВт', '125 kW'), status: 'standby' },
      { id: 'smes-4', unit: 'SMES-04', deck: tr('Наука', 'Science'), load: tr('890 кВт', '890 kW'), status: 'overload' },
    ];
    return (
      <PreviewStage
        title={tr('Table - Сортируемая и выбираемая таблица данных', 'Table — Sortable & Selectable Station Data')}
        description={tr(
          'Кликните по заголовкам колонок для сортировки или по строке для выделения.',
          'Click column headers to sort or click a row to select it.'
        )}
        viewport={viewport}
        code={`<Table columns={columns} rows={rows} striped hover compact={${compact}} selectable />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" selected={compact} onClick={() => setCompact((c) => !c)}>
              {tr('Компактный режим (плотность TGUI)', 'Compact (TGUI Density)')}
            </Button>
          </div>
          <Table
            compact={compact}
            selectable
            selectedId={selectedId}
            onSelectRow={(row) => setSelectedId(row.id)}
            columns={[
              { key: 'unit', header: tr('Узел', 'Unit'), sortable: true },
              { key: 'deck', header: tr('Сектор', 'Sector'), sortable: true },
              { key: 'load', header: tr('Нагрузка', 'Load'), align: 'right', sortable: true },
              {
                key: 'status',
                header: tr('Статус', 'Status'),
                render: (_val, row) => (
                  <Label variant={row.status === 'online' ? 'success' : row.status === 'overload' ? 'danger' : 'warning'}>
                    {statusLabels[row.status]}
                  </Label>
                ),
              },
            ]}
            rows={rows}
          />
        </div>
      </PreviewStage>
    );
  },

  accordion: ({ viewport }) => {
    const { tr } = useLocale();
    const [multiple, setMultiple] = useState(false);
    const [collapsible, setCollapsible] = useState(true);
    const [variant, setVariant] = useState<'default' | 'separated'>('default');
    return (
      <PreviewStage
        title={tr(
          'Accordion - Одиночный, множественный, несворачиваемый и раздельный режимы',
          'Accordion — Single, Multiple, Non-Collapsible & Separated Modes'
        )}
        description={tr(
          'Полный набор режимов UIkit: одиночное открытие, множественное открытие, запрет закрытия последнего элемента и раздельные секции.',
          'Full UIkit mode set: single open, multiple open, non-collapsible last item, and separated sections.'
        )}
        viewport={viewport}
        code={`<Accordion multiple={${multiple}} collapsible={${collapsible}} variant="${variant}" defaultOpenIds={['a1']} items={[...]} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" selected={multiple} onClick={() => setMultiple((v) => !v)}>
              multiple: {multiple ? 'true' : 'false'}
            </Button>
            <Button size="small" selected={!collapsible} onClick={() => setCollapsible((v) => !v)}>
              collapsible: {collapsible ? 'true' : 'false'}
            </Button>
            <Button size="small" variant="secondary" selected={variant === 'separated'} onClick={() => setVariant(variant === 'default' ? 'separated' : 'default')}>
              variant: {variant}
            </Button>
          </div>
          <Accordion
            key={`${multiple}-${collapsible}`}
            multiple={multiple}
            collapsible={collapsible}
            variant={variant}
            defaultOpenIds={['a1']}
            items={[
              {
                id: 'a1',
                title: tr('Контур атмосферы', 'Atmospherics Loop Control'),
                meta: tr('В норме', 'Nominal'),
                icon: 'sensors',
                content: tr(
                  'Основной газовый контур поддерживает 101.3 кПа и температуру 293.15 К по всей станции.',
                  'The primary gas loop maintains 101.3 kPa and 293.15 K across the station.'
                ),
              },
              {
                id: 'a2',
                title: tr('Поле сдерживания сингулярности', 'Singularity Containment Field'),
                meta: tr('4 излучателя', '4 emitters'),
                icon: 'bolt',
                content: tr(
                  'Все 4 излучателя поля синхронизированы. Потребление составляет 180 кВт.',
                  'All 4 field emitters are synchronized. Total power draw is 180 kW.'
                ),
              },
              {
                id: 'a3',
                title: tr('Аварийный эвакуационный шаттл', 'Emergency Escape Shuttle'),
                meta: tr('Пристыкован', 'Docked'),
                icon: 'rocket_launch',
                content: tr(
                  'Шаттл находится на орбитальной станции ЦентКом и готов к вызову.',
                  'The shuttle is docked at CentCom orbital station and ready for recall.'
                ),
              },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  filter: ({ viewport }) => {
    const { locale, tr } = useLocale();
    const catEng = tr('Инженерия', 'Engineering');
    const catCargo = tr('Карго', 'Cargo');
    const catSec = tr('Безопасность', 'Security');
    return (
      <PreviewStage
        title={tr('Filter - Фильтрация по категориям и сортировка', 'Filter — Live Category Filtering & Sorting')}
        viewport={viewport}
        code={`<Filter categories={['Engineering', 'Cargo', 'Security']} items={items} />`}
      >
        <Filter
          key={locale}
          categories={[catEng, catCargo, catSec]}
          items={[
            { id: '1', title: tr('Контроллер SMES', 'SMES Controller'), category: catEng, meta: tr('Приоритет 95', 'Priority 95'), priority: 95 },
            { id: '2', title: tr('Болты шлюзов', 'Airlock Bolts'), category: catSec, meta: tr('Приоритет 88', 'Priority 88'), priority: 88 },
            { id: '3', title: tr('Консоль шаттла', 'Shuttle Console'), category: catCargo, meta: tr('Приоритет 62', 'Priority 62'), priority: 62 },
            { id: '4', title: tr('Атмосферный скруббер', 'Atmos Scrubber'), category: catEng, meta: tr('Приоритет 80', 'Priority 80'), priority: 80 },
            { id: '5', title: tr('Замок оружейной', 'Armory Lock'), category: catSec, meta: tr('Приоритет 99', 'Priority 99'), priority: 99 },
            { id: '6', title: tr('Доска контрактов', 'Bounty Board'), category: catCargo, meta: tr('Приоритет 45', 'Priority 45'), priority: 45 },
          ]}
        />
      </PreviewStage>
    );
  },

  sortable: ({ viewport }) => {
    const { locale, tr } = useLocale();
    const [order, setOrder] = useState<string[]>(['p1', 'p2', 'p3', 'p4']);
    const catalog: Record<string, { label: string; meta: string }> = {
      p1: { label: tr('Жизнеобеспечение и контур O₂', 'Life Support & O₂ Loop'), meta: tr('Уровень 1', 'Tier 1') },
      p2: { label: tr('Медицинский криоотсек', 'Medical Cryo Bay'), meta: tr('Уровень 2', 'Tier 2') },
      p3: { label: tr('Связь командования', 'Command Communications'), meta: tr('Уровень 3', 'Tier 3') },
      p4: { label: tr('Освещение грузового отсека', 'Cargo Bay Lighting'), meta: tr('Уровень 4', 'Tier 4') },
    };
    const items = order.map((id) => ({ id, ...catalog[id] }));
    return (
      <PreviewStage
        title={tr('Sortable - Перетаскивание и сортировка с клавиатуры', 'Sortable — Drag-and-Drop + Keyboard Reorder')}
        description={tr(
          'Перетаскивайте строки мышью или используйте кнопки вверх/вниз справа.',
          'Drag rows with the mouse or use the up/down buttons on the right.'
        )}
        viewport={viewport}
        code={`<Sortable items={priorities} onChange={setPriorities} />`}
      >
        <Sortable
          key={locale}
          items={items}
          onChange={(next) => setOrder(next.map((item) => item.id))}
        />
      </PreviewStage>
    );
  },

  form: ({ viewport }) => {
    const { locale, tr } = useLocale();
    const [callsign, setCallsign] = useState('NT-14-ALPHA');
    const [sector, setSector] = useState('engineering');
    const [autoSeal, setAutoSeal] = useState(true);
    const [alertMode, setAlertMode] = useState('green');
    const [powerLimit, setPowerLimit] = useState(75);
    const [shieldOutput, setShieldOutput] = useState(62);
    const [thermalLimit, setThermalLimit] = useState(84);
    return (
      <PreviewStage
        title={tr(
          'Form - Поля ввода, списки, валидация, радиокнопки, чекбоксы и ползунки',
          'Form — Inputs, Select, Validation, Radio, Checkbox & Range'
        )}
        description={tr(
          'Все поля формы с тонкой обводкой 1px и мягким состоянием фокуса.',
          'All form controls with a crisp 1px border and soft focus ring.'
        )}
        viewport={viewport}
        code={`<FormField label="Station Callsign" hint="Unique transponder identifier">
  <Input value={callsign} icon="terminal" onChange={setCallsign} />
</FormField>`}
      >
        <div className="docs-col-stack" style={{ maxWidth: 520 }}>
          <FormField
            label={tr('Позывной станции', 'Station Callsign')}
            hint={tr(
              'Проверьте аккуратное состояние фокуса кликом по полю',
              'Click the field to test the refined focus state'
            )}
          >
            <Input value={callsign} icon="terminal" onChange={setCallsign} />
          </FormField>
          <div className="docs-two-col">
            <FormField label={tr('Корректное поле', 'Valid Field')}>
              <Input
                key={`valid-${locale}`}
                defaultValue={tr('101.3 кПа', '101.3 kPa')}
                state="success"
                icon="check_circle"
              />
            </FormField>
            <FormField
              label={tr('Поле с ошибкой', 'Error Field')}
              error={tr('Превышен безопасный порог', 'Exceeds safe threshold')}
            >
              <Input
                key={`err-${locale}`}
                defaultValue={tr('485.0 К', '485.0 K')}
                state="danger"
                icon="error"
              />
            </FormField>
          </div>
          <FormField label={tr('Отдел', 'Department')}>
            <Select
              value={sector}
              onChange={setSector}
              options={[
                { value: 'engineering', label: tr('Инженерия', 'Engineering') },
                { value: 'science', label: tr('Наука и НИОКР', 'Science & R&D') },
                { value: 'security', label: tr('Служба безопасности', 'Security') },
                { value: 'cargo', label: tr('Карго и логистика', 'Cargo & Logistics') },
              ]}
            />
          </FormField>
          <FormField
            label={tr('Распределение энергии (ползунок SS14 × TGUI)', 'Power Allocation (SS14 × TGUI Slider)')}
            hint={tr(
              'Перетаскивайте в любой точке или управляйте стрелками клавиатуры',
              'Drag anywhere on the bar or use keyboard arrow keys'
            )}
          >
            <Range value={powerLimit} min={0} max={100} unit="%" variant="positive" onChange={setPowerLimit} />
          </FormField>
          <div className="docs-two-col">
            <FormField label={tr('Мощность щитов (primary)', 'Shield Output (Primary)')}>
              <Range value={shieldOutput} min={0} max={100} unit="%" variant="primary" onChange={setShieldOutput} />
            </FormField>
            <FormField label={tr('Тепловой предел (danger)', 'Thermal Limit (Danger)')}>
              <Range value={thermalLimit} min={0} max={100} unit={tr(' К', ' K')} variant="danger" onChange={setThermalLimit} />
            </FormField>
          </div>
          <FormField label={tr('Заметки', 'Notes')}>
            <Textarea placeholder={tr('Введите журнал передачи смены...', 'Enter shift handover log...')} rows={2} />
          </FormField>
          <div className="docs-row-wrap">
            <Checkbox label={tr('Автозакрытие пожарных шлюзов', 'Auto-seal firelocks')} checked={autoSeal} onChange={setAutoSeal} />
            <Radio name="code" value="green" label={tr('Зелёный код', 'Code Green')} checked={alertMode === 'green'} onChange={setAlertMode} />
            <Radio name="code" value="blue" label={tr('Синий код', 'Code Blue')} checked={alertMode === 'blue'} onChange={setAlertMode} />
            <Radio name="code" value="red" label={tr('Красный код', 'Code Red')} checked={alertMode === 'red'} onChange={setAlertMode} />
          </div>
        </div>
      </PreviewStage>
    );
  },

  search: ({ viewport }) => {
    const { tr } = useLocale();
    const [q, setQ] = useState('');
    return (
      <PreviewStage
        title={tr('Search - Обычный, крупный и встроенный в Navbar режимы', 'Search — Default, Large & Navbar Modes')}
        viewport={viewport}
        code={`<Search value={query} onChange={setQuery} placeholder="Search station logs..." />`}
        footer={
          q ? (
            <span className="docs-muted">
              {tr('Запрос:', 'Query:')} <code>{q}</code>
            </span>
          ) : undefined
        }
      >
        <div className="docs-col-stack">
          <Search value={q} onChange={setQ} placeholder={tr('Поиск по списку экипажа...', 'Search crew manifest...')} />
          <Search variant="large" placeholder={tr('Крупный поиск по консоли...', 'Large console search...')} />
          <Search variant="navbar" placeholder={tr('Встроенный поиск в Navbar...', 'Navbar inline search...')} />
        </div>
      </PreviewStage>
    );
  },

  upload: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Upload - Перетаскивание и выбор файлов', 'Upload — Interactive Drag & File Picker')}
        viewport={viewport}
        code={`<Upload accept=".json,.log,.png" onFilesSelected={handleFiles} />`}
      >
        <Upload
          accept=".json,.log,.png,.txt"
          label={tr('Перетащите файлы телеметрии сюда или выберите на диске', 'Drop telemetry files here or browse')}
          hint={tr('JSON, LOG, PNG, TXT до 10 МБ', 'JSON, LOG, PNG, TXT up to 10 MB')}
        />
      </PreviewStage>
    );
  },

  breadcrumb: ({ viewport }) => {
    const { tr } = useLocale();
    const [active, setActive] = useState('airlock-3');
    return (
      <PreviewStage
        title={tr('Breadcrumb - Навигационная цепочка', 'Breadcrumb — Path Navigation')}
        viewport={viewport}
        code={`<Breadcrumb items={[...]} onSelect={handleNavigate} />`}
        footer={
          <span className="docs-muted">
            {tr('Последний выбранный пункт:', 'Last clicked crumb:')} <code>{active}</code>
          </span>
        }
      >
        <Breadcrumb
          items={[
            { id: 'station', label: 'NT-14' },
            { id: 'engineering', label: tr('Инженерия', 'Engineering') },
            { id: 'atmos', label: tr('Атмосферика', 'Atmospherics') },
            { id: 'airlock-3', label: tr('Шлюз #03', 'Airlock #03') },
          ]}
          onSelect={setActive}
        />
      </PreviewStage>
    );
  },

  nav: ({ viewport }) => {
    const { tr } = useLocale();
    const [active, setActive] = useState('power');
    const [variant, setVariant] = useState<'default' | 'primary' | 'secondary'>('default');
    const [divider, setDivider] = useState(false);
    const [center, setCenter] = useState(false);
    const [multiple, setMultiple] = useState(false);
    return (
      <PreviewStage
        title={tr(
          'Nav - Варианты default / primary / secondary, подзаголовки, разделители и аккордеон',
          'Nav — Default / Primary / Secondary, Subtitles, Divider & Accordion'
        )}
        description={tr(
          'Вариативность UIkit Nav: вложенные аккордеоны (одиночный и множественный режимы), подписи subtitle, разделители и выравнивание по центру.',
          'UIkit Nav flexibility: nested accordions (single or multiple), secondary subtitles, dividers, and centered alignment.'
        )}
        viewport={viewport}
        code={`<Nav variant="${variant}" divider={${divider}} center={${center}} multiple={${multiple}} activeId={active} items={[...]} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['default', 'primary', 'secondary'] as const).map((v) => (
              <Button key={v} size="small" selected={variant === v} onClick={() => setVariant(v)}>
                {v}
              </Button>
            ))}
            <Button size="small" variant="ghost" selected={divider} onClick={() => setDivider((d) => !d)}>
              divider
            </Button>
            <Button size="small" variant="ghost" selected={center} onClick={() => setCenter((c) => !c)}>
              center
            </Button>
            <Button size="small" variant="ghost" selected={multiple} onClick={() => setMultiple((m) => !m)}>
              multiple: {multiple ? tr('вкл', 'on') : tr('выкл', 'off')}
            </Button>
          </div>
          <Nav
            variant={variant}
            divider={divider}
            center={center}
            multiple={multiple}
            activeId={active}
            onSelect={setActive}
            items={[
              { id: 'h1', type: 'header', label: tr('Подсистемы', 'Subsystems') },
              {
                id: 'power',
                label: tr('Энергосеть', 'Power Grid'),
                subtitle: variant === 'secondary' ? tr('Основные SMES и солнечные реле', 'Main SMES and solar relays') : undefined,
                icon: 'bolt',
                badge: tr('1.8 МВт', '1.8 MW'),
              },
              {
                id: 'atmos-group',
                label: tr('Атмосферика', 'Atmospherics'),
                subtitle: variant === 'secondary' ? tr('Газовые контуры и тепловые насосы', 'Gas loops and thermal pumps') : undefined,
                icon: 'sensors',
                children: [
                  { id: 'scrubbers', label: tr('Скрубберы', 'Scrubbers') },
                  { id: 'vents', label: tr('Вентиляция', 'Air Vents') },
                ],
              },
              {
                id: 'cargo-group',
                label: tr('Логистика', 'Logistics'),
                icon: 'rocket_launch',
                children: [
                  { id: 'orders', label: tr('Заявки снабжения', 'Supply Orders') },
                  { id: 'bounties', label: tr('Контракты станции', 'Station Bounties') },
                ],
              },
              { id: 'd1', type: 'divider' },
              { id: 'security', label: tr('Журналы безопасности', 'Security Logs'), icon: 'security', badge: 4 },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  navbar: ({ viewport }) => {
    const { tr } = useLocale();
    const [active, setActive] = useState('overview');
    const [variant, setVariant] = useState<'default' | 'transparent' | 'primary'>('default');
    const [centeredBrand, setCenteredBrand] = useState(false);
    return (
      <PreviewStage
        title={tr(
          'Navbar - Варианты, подзаголовки, бренд по центру и выпадающие меню',
          'Navbar — Variants, Subtitles, Centered Brand & Dropdown Menus'
        )}
        viewport={viewport}
        code={`<Navbar brand="NT-OS 14" variant="${variant}" centeredBrand={${centeredBrand}} items={[...]} />`}
        footer={
          <span className="docs-muted">
            {tr('Активный маршрут:', 'Active route:')} <code>{active}</code>
          </span>
        }
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['default', 'transparent', 'primary'] as const).map((v) => (
              <Button key={v} size="small" selected={variant === v} onClick={() => setVariant(v)}>
                variant: {v}
              </Button>
            ))}
            <Button size="small" variant="secondary" selected={centeredBrand} onClick={() => setCenteredBrand((c) => !c)}>
              centeredBrand
            </Button>
          </div>
          <Navbar
            brand="NT-OS 14"
            variant={variant}
            centeredBrand={centeredBrand}
            activeId={active}
            onSelect={setActive}
            items={[
              { id: 'overview', label: tr('Обзор', 'Overview'), subtitle: tr('Палуба 01', 'Deck 01'), icon: 'grid_view' },
              {
                id: 'systems',
                label: tr('Системы', 'Systems'),
                subtitle: tr('3 модуля', '3 modules'),
                icon: 'bolt',
                dropdownItems: [
                  { id: 'power', label: tr('Энергосеть', 'Power Grid'), icon: 'bolt' },
                  { id: 'atmos', label: tr('Атмосферика', 'Atmospherics'), icon: 'sensors' },
                  { id: 'purge', label: tr('Аварийный сброс', 'Emergency Purge'), icon: 'warning', danger: true },
                ],
              },
              { id: 'comms', label: tr('Связь', 'Comms'), icon: 'sensors' },
              { id: 'logs', label: tr('Журналы', 'Logs'), icon: 'terminal' },
            ]}
            rightSlot={
              <Button size="small" variant={variant === 'primary' ? 'default' : 'primary'} icon="lock">
                {tr('Блокировать', 'Lock')}
              </Button>
            }
          />
        </div>
      </PreviewStage>
    );
  },

  subnav: ({ viewport }) => {
    const { tr } = useLocale();
    const [active, setActive] = useState('all');
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    const [align, setAlign] = useState<'left' | 'center' | 'right'>('left');
    const items = [
      { id: 'all', label: tr('Все палубы', 'All Decks') },
      { id: 'eng', label: tr('Инженерия', 'Engineering') },
      { id: 'sci', label: tr('Наука', 'Science') },
      { id: 'locked', label: tr('Хранилище', 'Vault'), disabled: true },
    ];
    return (
      <PreviewStage
        title={tr(
          'Subnav - Обычный, с разделителями, скошенные капсулы и выравнивание',
          'Subnav — Default, Divider, Chamfered Pill & Alignment'
        )}
        viewport={viewport}
        code={`<Subnav variant="pill" shape="${shape}" align="${align}" items={items} activeId={active} onSelect={setActive} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['chamfer', 'square'] as const).map((s) => (
              <Button key={s} size="small" selected={shape === s} onClick={() => setShape(s)}>
                shape: {s}
              </Button>
            ))}
            {(['left', 'center', 'right'] as const).map((a) => (
              <Button key={a} size="small" variant="ghost" selected={align === a} onClick={() => setAlign(a)}>
                align: {a}
              </Button>
            ))}
          </div>
          <Subnav variant="default" align={align} items={items} activeId={active} onSelect={setActive} />
          <Subnav variant="divider" align={align} items={items} activeId={active} onSelect={setActive} />
          <Subnav variant="pill" shape={shape} align={align} items={items} activeId={active} onSelect={setActive} />
        </div>
      </PreviewStage>
    );
  },

  tab: ({ viewport }) => {
    const { tr } = useLocale();
    const [pos, setPos] = useState<'top' | 'bottom' | 'left' | 'right'>('top');
    const [align, setAlign] = useState<'left' | 'center' | 'right' | 'justify'>('left');
    const [variant, setVariant] = useState<'underline' | 'chamfer'>('underline');
    return (
      <PreviewStage
        title={tr(
          'Tab - Позиционирование по 4 сторонам, выравнивание и стиль скоса SS14',
          'Tab — Top/Bottom/Left/Right, Alignment & SS14 Chamfer Style'
        )}
        description={tr(
          'Полная вариативность UIkit Tab: все 4 стороны, выравнивание (left/center/right/justify), стрелки клавиатуры и стиль со скошенными углами.',
          'Full UIkit Tab flexibility: all 4 edges, alignment (left/center/right/justify), keyboard arrow navigation, and chamfered SS14 style.'
        )}
        viewport={viewport}
        code={`<Tab position="${pos}" align="${align}" variant="${variant}" items={[...]} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['top', 'bottom', 'left', 'right'] as const).map((p) => (
              <Button key={p} size="small" selected={pos === p} onClick={() => setPos(p)}>
                {p}
              </Button>
            ))}
            {(['left', 'center', 'right', 'justify'] as const).map((a) => (
              <Button key={a} size="small" variant="ghost" selected={align === a} onClick={() => setAlign(a)}>
                align: {a}
              </Button>
            ))}
            <Button size="small" variant="secondary" selected={variant === 'chamfer'} onClick={() => setVariant(variant === 'underline' ? 'chamfer' : 'underline')}>
              variant: {variant}
            </Button>
          </div>
          <Tab
            position={pos}
            align={align}
            variant={variant}
            items={[
              {
                id: 't1',
                label: tr('Телеметрия', 'Telemetry'),
                icon: 'sensors',
                content: tr(
                  'Давление 101.3 кПа · Температура 293.1 К · Ошибок нет.',
                  'Pressure 101.3 kPa · Temperature 293.1 K · No errors.'
                ),
              },
              {
                id: 't2',
                label: tr('Энергия', 'Power'),
                icon: 'bolt',
                badge: '94%',
                content: tr(
                  'Генерация 1.82 МВт · Потребление 1.42 МВт · Запас 94%.',
                  'Generation 1.82 MW · Consumption 1.42 MW · Reserve 94%.'
                ),
              },
              {
                id: 't3',
                label: tr('Тревоги', 'Alerts'),
                icon: 'warning',
                badge: 0,
                content: tr(
                  'Активных критических событий за текущую смену не зафиксировано.',
                  'No active critical events recorded during the current shift.'
                ),
              },
              { id: 't4', label: tr('Обход', 'Override'), icon: 'lock', disabled: true },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  switcher: ({ viewport }) => {
    const { tr } = useLocale();
    const [triggerStyle, setTriggerStyle] = useState<'pill' | 'subnav' | 'tab'>('pill');
    return (
      <PreviewStage
        title={tr(
          'Switcher - Интеграция с переключателями pill, Subnav и Tab',
          'Switcher — Pill, Subnav & Tab Trigger Integrations'
        )}
        viewport={viewport}
        code={`<Switcher triggerStyle="${triggerStyle}" panels={[...]} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['pill', 'subnav', 'tab'] as const).map((t) => (
              <Button key={t} size="small" selected={triggerStyle === t} onClick={() => setTriggerStyle(t)}>
                triggerStyle: {t}
              </Button>
            ))}
          </div>
          <Switcher
            triggerStyle={triggerStyle}
            panels={[
              {
                id: 'p1',
                label: tr('Реактор A', 'Reactor A'),
                icon: 'bolt',
                content: tr(
                  'Реактор A в сети · Выход 920 кВт · Охлаждение в норме.',
                  'Reactor A online · Output 920 kW · Coolant nominal.'
                ),
              },
              {
                id: 'p2',
                label: tr('Реактор B', 'Reactor B'),
                icon: 'memory',
                content: tr(
                  'Реактор B в режиме ожидания · Прогрев катушек 310 К.',
                  'Reactor B standby · Pre-heating coils at 310 K.'
                ),
              },
              {
                id: 'p3',
                label: tr('Солнечный массив', 'Solar Array'),
                icon: 'light_mode',
                content: tr(
                  'Солнечный массив отслеживает звезду · Выход 280 кВт.',
                  'Solar array tracking star · Output 280 kW.'
                ),
              },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  pagination: ({ viewport }) => {
    const { tr } = useLocale();
    const [page, setPage] = useState(7);
    const [variant, setVariant] = useState<'attached' | 'default' | 'prev-next'>('attached');
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    const [align, setAlign] = useState<'left' | 'center' | 'right'>('left');
    return (
      <PreviewStage
        title={tr(
          'Pagination - Стыкованная полоса со скосом, раздельная, Назад/Вперёд и выравнивание',
          'Pagination — Attached Chamfer Strip, Spaced, Prev/Next & Alignment'
        )}
        viewport={viewport}
        code={`<Pagination current={${page}} total={20} variant="${variant}" shape="${shape}" align="${align}" onChange={setPage} />`}
        footer={
          <span className="docs-muted">
            {tr('Активная страница:', 'Active page:')} <strong>{page} / 20</strong>
          </span>
        }
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['attached', 'default', 'prev-next'] as const).map((v) => (
              <Button key={v} size="small" selected={variant === v} onClick={() => setVariant(v)}>
                {v}
              </Button>
            ))}
            {(['chamfer', 'square'] as const).map((s) => (
              <Button key={s} size="small" variant="secondary" selected={shape === s} onClick={() => setShape(s)}>
                {s}
              </Button>
            ))}
            {(['left', 'center', 'right'] as const).map((a) => (
              <Button key={a} size="small" variant="ghost" selected={align === a} onClick={() => setAlign(a)}>
                {a}
              </Button>
            ))}
          </div>
          <Pagination current={page} total={20} variant={variant} shape={shape} align={align} onChange={setPage} />
        </div>
      </PreviewStage>
    );
  },

  dotnav: ({ viewport }) => {
    const { tr } = useLocale();
    const [idx, setIdx] = useState(1);
    const [variant, setVariant] = useState<'circle' | 'diamond' | 'bar'>('diamond');
    return (
      <PreviewStage
        title={tr(
          'Dotnav - Индикаторы circle, diamond и bar (горизонтальные и вертикальные)',
          'Dotnav — Circle, Diamond & Bar Indicators (Horizontal & Vertical)'
        )}
        viewport={viewport}
        code={`<Dotnav count={5} activeIndex={${idx}} variant="${variant}" onChange={setIdx} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['circle', 'diamond', 'bar'] as const).map((v) => (
              <Button key={v} size="small" selected={variant === v} onClick={() => setVariant(v)}>
                variant: {v}
              </Button>
            ))}
          </div>
          <div className="docs-row-wrap" style={{ gap: 28 }}>
            <Dotnav count={5} activeIndex={idx} variant={variant} onChange={setIdx} />
            <Dotnav count={5} activeIndex={idx} variant={variant} orientation="vertical" onChange={setIdx} />
          </div>
        </div>
      </PreviewStage>
    );
  },

  iconnav: ({ viewport }) => {
    const { tr } = useLocale();
    const [active, setActive] = useState('terminal');
    const [variant, setVariant] = useState<'attached' | 'spaced'>('attached');
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
    const items = [
      { id: 'terminal', icon: 'terminal' as const, label: tr('Консоль', 'Console') },
      { id: 'bolt', icon: 'bolt' as const, label: tr('Энергия', 'Power') },
      { id: 'shield', icon: 'shield' as const, label: tr('Безопасность', 'Security'), badge: 2 },
      { id: 'settings', icon: 'settings' as const, label: tr('Настройки', 'Settings') },
    ];
    return (
      <PreviewStage
        title={tr(
          'Iconnav - Стыкованная панель SS14 и раздельная + скос / прямоугольник',
          'Iconnav — Attached SS14 Strip vs Spaced + Chamfer / Square'
        )}
        description={tr(
          'Объединённые (attached) панели скашивают только внешние углы горизонтального и вертикального блока; раздельные (spaced) могут быть скошенными или прямоугольными под контекст интерфейса.',
          'Attached strips chamfer only the outer corners of horizontal or vertical blocks; spaced groups can be chamfered or square to fit the UI context.'
        )}
        viewport={viewport}
        code={`<Iconnav variant="${variant}" shape="${shape}" size="${size}" items={items} activeId={active} onSelect={setActive} />
<Iconnav variant="${variant}" shape="${shape}" size="${size}" orientation="vertical" items={items} activeId={active} onSelect={setActive} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['attached', 'spaced'] as const).map((v) => (
              <Button key={v} size="small" selected={variant === v} onClick={() => setVariant(v)}>
                variant: {v}
              </Button>
            ))}
            {(['chamfer', 'square'] as const).map((s) => (
              <Button key={s} size="small" variant="secondary" selected={shape === s} onClick={() => setShape(s)}>
                shape: {s}
              </Button>
            ))}
            {(['small', 'medium', 'large'] as const).map((sz) => (
              <Button key={sz} size="small" variant="ghost" selected={size === sz} onClick={() => setSize(sz)}>
                {sz}
              </Button>
            ))}
          </div>
          <div className="docs-row-wrap" style={{ gap: 28, alignItems: 'flex-start' }}>
            <Iconnav items={items} activeId={active} variant={variant} shape={shape} size={size} onSelect={setActive} />
            <Iconnav items={items} activeId={active} variant={variant} shape={shape} size={size} orientation="vertical" onSelect={setActive} />
          </div>
        </div>
      </PreviewStage>
    );
  },

  thumbnav: ({ viewport }) => {
    const { tr } = useLocale();
    const [active, setActive] = useState('cam1');
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    return (
      <PreviewStage
        title={tr(
          'Thumbnav - Лента превью камер и медиа (скос и прямоугольник)',
          'Thumbnav — Camera & Media Preview Strip (Chamfer & Square)'
        )}
        viewport={viewport}
        code={`<Thumbnav shape="${shape}" items={cameras} activeId={active} onSelect={setActive} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['chamfer', 'square'] as const).map((s) => (
              <Button key={s} size="small" selected={shape === s} onClick={() => setShape(s)}>
                shape: {s}
              </Button>
            ))}
          </div>
          <Thumbnav
            activeId={active}
            shape={shape}
            onSelect={setActive}
            items={[
              { id: 'cam1', label: tr('Мостик', 'Bridge'), color: '#394066', icon: 'radar' },
              { id: 'cam2', label: tr('Атмос', 'Atmos'), color: '#344c5e', icon: 'sensors' },
              { id: 'cam3', label: tr('Реактор', 'Reactor'), color: '#2e5938', icon: 'bolt' },
              { id: 'cam4', label: tr('Хранилище', 'Vault'), color: '#6e2326', icon: 'lock' },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  slidenav: ({ viewport }) => {
    const { tr } = useLocale();
    const [step, setStep] = useState(3);
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    const [variant, setVariant] = useState<'default' | 'primary' | 'ghost'>('default');
    return (
      <PreviewStage
        title={tr(
          'Slidenav - Направленные скосы SS14, размеры и стыкованный контейнер',
          'Slidenav — Directional SS14 Chamfers, Sizes & Joined Container'
        )}
        description={tr(
          'Левая стрелка скашивает нижний левый угол, правая - верхний правый. Доступны раздельные кнопки и объединённый SlidenavContainer.',
          'The previous arrow chamfers the bottom-left corner and the next arrow chamfers the top-right corner. Available as separate buttons or a joined SlidenavContainer.'
        )}
        viewport={viewport}
        code={`<Slidenav direction="prev" shape="${shape}" variant="${variant}" onClick={prev} />
<Slidenav direction="next" shape="${shape}" variant="${variant}" onClick={next} />
<SlidenavContainer joined>
  <Slidenav direction="prev" size="large" shape="${shape}" />
  <Slidenav direction="next" size="large" shape="${shape}" />
</SlidenavContainer>`}
        footer={
          <span className="docs-muted">
            {tr('Текущий индекс слайда:', 'Current slide index:')} <strong>{step}</strong>
          </span>
        }
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['chamfer', 'square'] as const).map((s) => (
              <Button key={s} size="small" selected={shape === s} onClick={() => setShape(s)}>
                shape: {s}
              </Button>
            ))}
            {(['default', 'primary', 'ghost'] as const).map((v) => (
              <Button key={v} size="small" variant="ghost" selected={variant === v} onClick={() => setVariant(v)}>
                variant: {v}
              </Button>
            ))}
          </div>
          <div className="docs-row-wrap" style={{ gap: 18 }}>
            <SlidenavContainer joined={false}>
              <Slidenav direction="prev" shape={shape} variant={variant} onClick={() => setStep((s) => Math.max(1, s - 1))} />
              <Slidenav direction="next" shape={shape} variant={variant} onClick={() => setStep((s) => s + 1)} />
            </SlidenavContainer>
            <SlidenavContainer joined>
              <Slidenav direction="prev" shape={shape} variant={variant} onClick={() => setStep((s) => Math.max(1, s - 1))} />
              <Slidenav direction="next" shape={shape} variant={variant} onClick={() => setStep((s) => s + 1)} />
            </SlidenavContainer>
            <SlidenavContainer joined={false}>
              <Slidenav direction="prev" size="large" shape={shape} variant={variant} onClick={() => setStep((s) => Math.max(1, s - 1))} />
              <Slidenav direction="next" size="large" shape={shape} variant={variant} onClick={() => setStep((s) => s + 1)} />
            </SlidenavContainer>
            <SlidenavContainer joined>
              <Slidenav direction="prev" size="large" shape={shape} variant={variant} onClick={() => setStep((s) => Math.max(1, s - 1))} />
              <Slidenav direction="next" size="large" shape={shape} variant={variant} onClick={() => setStep((s) => s + 1)} />
            </SlidenavContainer>
          </div>
        </div>
      </PreviewStage>
    );
  },

  dropnav: ({ viewport }) => {
    const { tr } = useLocale();
    const [last, setLast] = useState<string | null>(null);
    const [mode, setMode] = useState<'click, hover' | 'click' | 'hover'>('click, hover');
    const [variant, setVariant] = useState<'bar' | 'subnav' | 'subnav-pill' | 'tab'>('bar');
    const [align, setAlign] = useState<'left' | 'center' | 'right'>('left');
    const [dropbar, setDropbar] = useState(false);
    const [stretch, setStretch] = useState(false);
    const [parentIcon, setParentIcon] = useState(true);

    const menus = [
      { id: 'overview', label: tr('Активный', 'Active'), active: true },
      {
        id: 'systems',
        label: tr('Системы', 'Systems'),
        items: [
          { id: 'h1', type: 'header' as const, label: tr('Основная инженерия', 'Core Engineering') },
          {
            id: 'power',
            label: tr('Энергосеть', 'Power Grid'),
            icon: 'bolt' as const,
            active: true,
            description: tr('Шины SMES и солнечные панели', 'SMES & solar bus'),
          },
          {
            id: 'atmos',
            label: tr('Атмосферика', 'Atmospherics'),
            icon: 'sensors' as const,
            description: tr('Контуры давления и O₂', 'Pressure & O₂ loops'),
          },
          { id: 'd1', type: 'divider' as const },
          { id: 'comms', label: tr('Антенна связи', 'Comms Array'), icon: 'hub' as const },
        ],
      },
      {
        id: 'departments',
        label: tr('Несколько колонок', 'Multi-Column'),
        columns: [
          {
            title: tr('Инженерия', 'Engineering'),
            items: [
              { id: 'reactor', label: tr('Ядро реактора', 'Reactor Core'), icon: 'bolt' as const },
              { id: 'cryo', label: tr('Криоконтур', 'Cryo Loop'), icon: 'sensors' as const },
              { id: 'd2', type: 'divider' as const },
              { id: 'purge', label: tr('Аварийный сброс', 'Emergency Purge'), icon: 'warning' as const, danger: true },
            ],
          },
          {
            title: tr('Безопасность', 'Security'),
            items: [
              { id: 'locks', label: tr('Болты дверей', 'Door Bolts'), icon: 'lock' as const },
              { id: 'cams', label: tr('Поток камер', 'Camera Feed'), icon: 'videocam' as const },
              { id: 'alert', label: tr('Уровень тревоги', 'Alert Level'), icon: 'shield' as const },
            ],
          },
        ],
      },
      { id: 'logs', label: tr('Журналы', 'Logs') },
    ];

    return (
      <div className="docs-examples-stack">
        <PreviewStage
          title={tr(
            'Dropnav - Все режимы UIkit (click / hover, dropbar, stretch, выравнивание и варианты)',
            'Dropnav — Full UIkit Modes (Click / Hover, Dropbar, Stretch, Alignment & Variants)'
          )}
          description={tr(
            'Клик фиксирует меню открытым до клика снаружи или нажатия Esc; в режиме hover работают hover-мост и задержка закрытия delayHide (420 мс). Поддерживаются стрелки клавиатуры и WAI-ARIA.',
            'Click pins the menu open until an outside click or Esc; hover mode includes a hover bridge and a delayHide (420ms) close delay. Supports keyboard arrow keys and WAI-ARIA.'
          )}
          viewport={viewport}
          code={`<Dropnav
  mode="${mode}"
  variant="${variant}"
  align="${align}"${dropbar ? '\n  dropbar' : ''}${stretch ? '\n  stretch' : ''}${!parentIcon ? '\n  parentIcon={false}' : ''}
  menus={menus}
  onSelect={(menuId, itemId) => handleSelect(menuId, itemId)}
/>`}
          footer={
            <span className="docs-muted">
              {tr('Выбранная команда:', 'Selected command:')} <code>{last ?? tr('Нет', 'None')}</code> ·{' '}
              {tr('Режим:', 'Mode:')} <code>{mode}</code>
            </span>
          }
        >
          <div className="docs-col-stack">
            <div className="docs-row-wrap">
              {(['click, hover', 'click', 'hover'] as const).map((m) => (
                <Button key={m} size="small" selected={mode === m} onClick={() => setMode(m)}>
                  mode: {m}
                </Button>
              ))}
              {(['bar', 'subnav', 'subnav-pill', 'tab'] as const).map((v) => (
                <Button key={v} size="small" variant="secondary" selected={variant === v} onClick={() => setVariant(v)}>
                  {v}
                </Button>
              ))}
            </div>
            <div className="docs-row-wrap">
              {(['left', 'center', 'right'] as const).map((a) => (
                <Button key={a} size="small" variant="ghost" selected={align === a} onClick={() => setAlign(a)}>
                  align: {a}
                </Button>
              ))}
              <Button size="small" variant="ghost" selected={dropbar} onClick={() => setDropbar((v) => !v)}>
                dropbar: {dropbar ? tr('вкл', 'on') : tr('выкл', 'off')}
              </Button>
              <Button size="small" variant="ghost" selected={stretch} onClick={() => setStretch((v) => !v)}>
                stretch: {stretch ? tr('вкл', 'on') : tr('выкл', 'off')}
              </Button>
              <Button size="small" variant="ghost" selected={parentIcon} onClick={() => setParentIcon((v) => !v)}>
                parentIcon: {parentIcon ? tr('вкл', 'on') : tr('выкл', 'off')}
              </Button>
            </div>
            <Dropnav
              mode={mode}
              variant={variant}
              align={align}
              dropbar={dropbar}
              stretch={stretch}
              parentIcon={parentIcon}
              menus={menus}
              onSelect={(menuId, itemId) => setLast(`${menuId} / ${itemId}`)}
            />
          </div>
        </PreviewStage>

        <PreviewStage
          title={tr('Dropnav - Пресеты dropbar и tab', 'Dropnav — Dropbar & Tab Preset Examples')}
          viewport={viewport}
          code={`<Dropnav mode="click" variant="tab" dropbar menus={menus} />`}
        >
          <Dropnav
            mode="click"
            variant="tab"
            dropbar
            menus={menus}
            onSelect={(menuId, itemId) => setLast(`${menuId} / ${itemId}`)}
          />
        </PreviewStage>
      </div>
    );
  },
};
