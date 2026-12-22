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
import type { ComponentDemoEntry } from './types';

export const FEEDBACK_FORMS_NAV_DEMOS: Record<string, ComponentDemoEntry> = {
  alert: ({ viewport }) => (
    <PreviewStage
      title="Alert — Status Banners & Dismiss"
      viewport={viewport}
      code={`<Alert variant="primary" title="System Update" closable>Firmware synced.</Alert>
<Alert variant="success" title="Pressurization Nominal">All decks at 101.3 kPa.</Alert>
<Alert variant="warning" title="Power Draw Elevated">SMES reserve below 40%.</Alert>
<Alert variant="danger" title="Hull Breach" closable>Atmospherics alarm in Sector 3.</Alert>`}
    >
      <div className="docs-col-stack">
        <Alert variant="primary" title="System Update" closable>Firmware v4.12 applied to console cluster.</Alert>
        <Alert variant="success" title="Pressurization Nominal">All station decks stable at 101.3 kPa.</Alert>
        <Alert variant="warning" title="Power Draw Elevated">Main SMES reserve dropped below 40%.</Alert>
        <Alert variant="danger" title="Hull Breach Detected" closable>Emergency shutters engaged in Cargo Bay 2.</Alert>
      </div>
    </PreviewStage>
  ),

  badge: ({ viewport }) => {
    const [shape, setShape] = useState<'chamfer' | 'square' | 'pill'>('chamfer');
    const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
    const [outline, setOutline] = useState(false);
    return (
      <PreviewStage
        title="Badge — SS14 Chamfer, Square & Pill Counters"
        description="Вариативные счётчики: скошенные 45° углы SS14 (по умолчанию), строгий прямоугольник TGUI и классическая капсула UIkit."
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
              outline: {outline ? 'on' : 'off'}
            </Button>
          </div>
          <div className="docs-row-wrap" style={{ gap: 10 }}>
            <Badge variant="default" shape={shape} size={size} outline={outline}>0</Badge>
            <Badge variant="primary" shape={shape} size={size} outline={outline}>12</Badge>
            <Badge variant="secondary" shape={shape} size={size} outline={outline} icon="sensors">4 ch</Badge>
            <Badge variant="success" shape={shape} size={size} outline={outline}>99+</Badge>
            <Badge variant="warning" shape={shape} size={size} outline={outline}>3</Badge>
            <Badge variant="danger" shape={shape} size={size} outline={outline}>7</Badge>
            <Badge variant="highlight" shape={shape} size={size} outline={outline}>CMD</Badge>
          </div>
        </div>
      </PreviewStage>
    );
  },

  label: ({ viewport }) => {
    const [shape, setShape] = useState<'square' | 'chamfer'>('chamfer');
    const [size, setSize] = useState<'small' | 'medium'>('medium');
    return (
      <PreviewStage
        title="Label — Semantic SS14 Status Tags (Chamfer & Square)"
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
            <Label shape={shape} size={size}>Default</Label>
            <Label variant="primary" shape={shape} size={size} icon="terminal">System</Label>
            <Label variant="success" shape={shape} size={size} icon="check_circle">Online</Label>
            <Label variant="warning" shape={shape} size={size} icon="warning">Caution</Label>
            <Label variant="danger" shape={shape} size={size} icon="error">Critical</Label>
            <Label variant="highlight" shape={shape} size={size} icon="star">Command</Label>
          </div>
        </div>
      </PreviewStage>
    );
  },

  notification: ({ viewport }) => {
    const [items, setItems] = useState<NotificationItem[]>([
      { id: '1', title: 'Docking Complete', message: 'Supply shuttle anchored at Bay 2.', variant: 'success' },
    ]);
    const push = (variant: NonNullable<NotificationItem['variant']>, title: string, message: string) => {
      const id = String(Date.now() + Math.random());
      setItems((prev) => [{ id, title, message, variant }, ...prev.slice(0, 3)]);
    };
    return (
      <PreviewStage
        title="Notification — Interactive Toast Stack"
        description="Нажимайте кнопки, чтобы отправлять уведомления и закрывать их."
        viewport={viewport}
        code={`<NotificationStack items={items} position="inline" onDismiss={dismiss} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" variant="primary" onClick={() => push('primary', 'Telemetry', 'Synced with central server.')}>
              Push Info
            </Button>
            <Button size="small" variant="default" onClick={() => push('success', 'Nominal', 'Coolant pressure restored.')}>
              Push Success
            </Button>
            <Button size="small" variant="danger" onClick={() => push('danger', 'Alert', 'Airlock override detected!')}>
              Push Danger
            </Button>
          </div>
          <NotificationStack
            items={items}
            position="inline"
            onDismiss={(id) => setItems((prev) => prev.filter((x) => x.id !== id))}
          />
        </div>
      </PreviewStage>
    );
  },

  placeholder: ({ viewport }) => (
    <PreviewStage
      title="Placeholder — Empty State Container"
      viewport={viewport}
      code={`<Placeholder icon="folder" title="No Active Manifests" description="Create a new order to dispatch cargo." action={<Button variant="primary" icon="add">New Order</Button>} />`}
    >
      <Placeholder
        icon="folder"
        title="No Active Cargo Manifests"
        description="Нет активных заявок на поставку. Создайте новый заказ или импортируйте шаблон."
        action={<Button variant="primary" size="small" icon="add">Create Manifest</Button>}
      />
    </PreviewStage>
  ),

  progress: ({ viewport }) => {
    const [val, setVal] = useState(68);
    return (
      <PreviewStage
        title="Progress — Interactive Telemetry Bars"
        viewport={viewport}
        code={`<Progress value={${val}} variant="primary" label="SMES Charge" showValue />
<Progress value={92} variant="success" label="O2 Tank" showValue />
<Progress value={28} variant="danger" label="Core Integrity" showValue />`}
      >
        <div className="docs-col-stack">
          <Range value={val} min={0} max={100} unit="%" onChange={setVal} />
          <Progress value={val} variant="primary" label="SMES Charge" showValue />
          <Progress value={92} variant="success" size="small" label="O₂ Reserve" showValue />
          <Progress value={54} variant="warning" size="medium" label="Thermal Buffer" showValue />
          <Progress value={24} variant="danger" size="large" label="Shield Capacitor" showValue />
        </div>
      </PreviewStage>
    );
  },

  spinner: ({ viewport }) => (
    <PreviewStage
      title="Spinner — Loading Indicators"
      viewport={viewport}
      code={`<Spinner size="small" />
<Spinner size="medium" label="Synchronizing..." />
<Spinner size="large" />`}
    >
      <div className="docs-row-wrap" style={{ gap: 20 }}>
        <Spinner size="small" label="Small" />
        <Spinner size="medium" label="Synchronizing..." />
        <Spinner size="large" label="Large" />
      </div>
    </PreviewStage>
  ),

  countdown: ({ viewport }) => {
    const [running, setRunning] = useState(true);
    const [seed, setSeed] = useState(9425);
    return (
      <PreviewStage
        title="Countdown — Live Tabular Timer"
        viewport={viewport}
        code={`<Countdown initialSeconds={9425} running={${running}} />`}
      >
        <div className="docs-col-stack">
          <Countdown initialSeconds={seed} running={running} />
          <div className="docs-row-wrap">
            <Button size="small" variant="primary" icon={running ? 'pause' : 'play_arrow'} onClick={() => setRunning((r) => !r)}>
              {running ? 'Pause' : 'Resume'}
            </Button>
            <Button size="small" icon="refresh" onClick={() => setSeed((s) => (s === 9425 ? 3661 : 9425))}>
              Reset
            </Button>
          </div>
        </div>
      </PreviewStage>
    );
  },

  table: ({ viewport }) => {
    const [selectedId, setSelectedId] = useState<string | null>('smes-1');
    const [compact, setCompact] = useState(false);
    const rows = [
      { id: 'smes-1', unit: 'SMES-01', deck: 'Engineering', load: '640 kW', status: 'Online' },
      { id: 'smes-2', unit: 'SMES-02', deck: 'Medbay', load: '310 kW', status: 'Online' },
      { id: 'smes-3', unit: 'SMES-03', deck: 'Cargo', load: '125 kW', status: 'Standby' },
      { id: 'smes-4', unit: 'SMES-04', deck: 'Science', load: '890 kW', status: 'Overload' },
    ];
    return (
      <PreviewStage
        title="Table — Sortable & Selectable Station Data"
        description="Кликните по заголовкам колонок для сортировки или по строке для выделения."
        viewport={viewport}
        code={`<Table columns={columns} rows={rows} striped hover compact={${compact}} selectable />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" selected={compact} onClick={() => setCompact((c) => !c)}>
              Compact (TGUI Density)
            </Button>
          </div>
          <Table
            compact={compact}
            selectable
            selectedId={selectedId}
            onSelectRow={(row) => setSelectedId(row.id)}
            columns={[
              { key: 'unit', header: 'Unit', sortable: true },
              { key: 'deck', header: 'Sector', sortable: true },
              { key: 'load', header: 'Load', align: 'right', sortable: true },
              {
                key: 'status',
                header: 'Status',
                render: (val) => (
                  <Label variant={val === 'Online' ? 'success' : val === 'Overload' ? 'danger' : 'warning'}>
                    {String(val)}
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
    const [multiple, setMultiple] = useState(false);
    const [collapsible, setCollapsible] = useState(true);
    const [variant, setVariant] = useState<'default' | 'separated'>('default');
    return (
      <PreviewStage
        title="Accordion — Single, Multiple, Non-Collapsible & Separated Modes"
        description="Полный набор режимов UIkit: одиночное открытие, множественное открытие, запрет закрытия последнего элемента и раздельные секции."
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
                title: 'Atmospherics Loop Control',
                meta: 'Nominal',
                icon: 'sensors',
                content: 'Основной газовый контур поддерживает 101.3 kPa и температуру 293.15 K по всей станции.',
              },
              {
                id: 'a2',
                title: 'Singularity Containment Field',
                meta: '4 emitters',
                icon: 'bolt',
                content: 'Все 4 излучателя поля синхронизированы. Потребление составляет 180 kW.',
              },
              {
                id: 'a3',
                title: 'Emergency Escape Shuttle',
                meta: 'Docked',
                icon: 'rocket_launch',
                content: 'Шаттл находится на орбитальной станции CentCom и готов к вызову.',
              },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  filter: ({ viewport }) => (
    <PreviewStage
      title="Filter — Live Category Filtering & Sorting"
      viewport={viewport}
      code={`<Filter categories={['Engineering', 'Cargo', 'Security']} items={items} />`}
    >
      <Filter
        categories={['Engineering', 'Cargo', 'Security']}
        items={[
          { id: '1', title: 'SMES Controller', category: 'Engineering', meta: 'Priority 95', priority: 95 },
          { id: '2', title: 'Airlock Bolts', category: 'Security', meta: 'Priority 88', priority: 88 },
          { id: '3', title: 'Shuttle Console', category: 'Cargo', meta: 'Priority 62', priority: 62 },
          { id: '4', title: 'Atmos Scrubber', category: 'Engineering', meta: 'Priority 80', priority: 80 },
          { id: '5', title: 'Armory Lock', category: 'Security', meta: 'Priority 99', priority: 99 },
          { id: '6', title: 'Bounty Board', category: 'Cargo', meta: 'Priority 45', priority: 45 },
        ]}
      />
    </PreviewStage>
  ),

  sortable: ({ viewport }) => (
    <PreviewStage
      title="Sortable — Drag-and-Drop + Keyboard Reorder"
      description="Перетаскивайте строки мышью или используйте кнопки вверх/вниз справа."
      viewport={viewport}
      code={`<Sortable items={priorities} onChange={setPriorities} />`}
    >
      <Sortable
        items={[
          { id: 'p1', label: 'Life Support & O₂ Loop', meta: 'Tier 1' },
          { id: 'p2', label: 'Medical Cryo Bay', meta: 'Tier 2' },
          { id: 'p3', label: 'Command Communications', meta: 'Tier 3' },
          { id: 'p4', label: 'Cargo Bay Lighting', meta: 'Tier 4' },
        ]}
      />
    </PreviewStage>
  ),

  form: ({ viewport }) => {
    const [callsign, setCallsign] = useState('NT-14-ALPHA');
    const [sector, setSector] = useState('engineering');
    const [autoSeal, setAutoSeal] = useState(true);
    const [alertMode, setAlertMode] = useState('green');
    const [powerLimit, setPowerLimit] = useState(75);
    const [shieldOutput, setShieldOutput] = useState(62);
    const [thermalLimit, setThermalLimit] = useState(84);
    return (
      <PreviewStage
        title="Form — Inputs, Select, Validation, Radio, Checkbox & Range"
        description="Все поля формы с тонкой 1px обводкой и новым мягким фокусом."
        viewport={viewport}
        code={`<FormField label="Station Callsign" hint="Unique transponder identifier">
  <Input value={callsign} icon="terminal" onChange={setCallsign} />
</FormField>`}
      >
        <div className="docs-col-stack" style={{ maxWidth: 520 }}>
          <FormField label="Station Callsign" hint="Проверьте новый аккуратный фокус кликом по полю">
            <Input value={callsign} icon="terminal" onChange={setCallsign} />
          </FormField>
          <div className="docs-two-col">
            <FormField label="Valid Field">
              <Input defaultValue="101.3 kPa" state="success" icon="check_circle" />
            </FormField>
            <FormField label="Error Field" error="Exceeds safe threshold">
              <Input defaultValue="485.0 K" state="danger" icon="error" />
            </FormField>
          </div>
          <FormField label="Department">
            <Select
              value={sector}
              onChange={setSector}
              options={[
                { value: 'engineering', label: 'Engineering' },
                { value: 'science', label: 'Science & R&D' },
                { value: 'security', label: 'Security' },
                { value: 'cargo', label: 'Cargo & Logistics' },
              ]}
            />
          </FormField>
          <FormField label="Power Allocation (SS14 × TGUI Slider)" hint="Перетаскивайте в любой точке или управляйте стрелками клавиатуры">
            <Range value={powerLimit} min={0} max={100} unit="%" variant="positive" onChange={setPowerLimit} />
          </FormField>
          <div className="docs-two-col">
            <FormField label="Shield Output (Primary)">
              <Range value={shieldOutput} min={0} max={100} unit="%" variant="primary" onChange={setShieldOutput} />
            </FormField>
            <FormField label="Thermal Limit (Danger)">
              <Range value={thermalLimit} min={0} max={100} unit=" K" variant="danger" onChange={setThermalLimit} />
            </FormField>
          </div>
          <FormField label="Notes">
            <Textarea placeholder="Enter shift handover log..." rows={2} />
          </FormField>
          <div className="docs-row-wrap">
            <Checkbox label="Auto-seal firelocks" checked={autoSeal} onChange={setAutoSeal} />
            <Radio name="code" value="green" label="Code Green" checked={alertMode === 'green'} onChange={setAlertMode} />
            <Radio name="code" value="blue" label="Code Blue" checked={alertMode === 'blue'} onChange={setAlertMode} />
            <Radio name="code" value="red" label="Code Red" checked={alertMode === 'red'} onChange={setAlertMode} />
          </div>
        </div>
      </PreviewStage>
    );
  },

  search: ({ viewport }) => {
    const [q, setQ] = useState('');
    return (
      <PreviewStage
        title="Search — Default, Large & Navbar Modes"
        viewport={viewport}
        code={`<Search value={query} onChange={setQuery} placeholder="Search station logs..." />`}
        footer={q ? <span className="docs-muted">Query: <code>{q}</code></span> : undefined}
      >
        <div className="docs-col-stack">
          <Search value={q} onChange={setQ} placeholder="Search crew manifest..." />
          <Search variant="large" placeholder="Large console search..." />
          <Search variant="navbar" placeholder="Navbar inline search..." />
        </div>
      </PreviewStage>
    );
  },

  upload: ({ viewport }) => (
    <PreviewStage
      title="Upload — Interactive Drag & File Picker"
      viewport={viewport}
      code={`<Upload accept=".json,.log,.png" onFilesSelected={handleFiles} />`}
    >
      <Upload accept=".json,.log,.png,.txt" />
    </PreviewStage>
  ),

  breadcrumb: ({ viewport }) => {
    const [active, setActive] = useState('airlock-3');
    return (
      <PreviewStage
        title="Breadcrumb — Path Navigation"
        viewport={viewport}
        code={`<Breadcrumb items={[...]} onSelect={handleNavigate} />`}
        footer={<span className="docs-muted">Last clicked crumb: <code>{active}</code></span>}
      >
        <Breadcrumb
          items={[
            { id: 'station', label: 'NT-14' },
            { id: 'engineering', label: 'Engineering' },
            { id: 'atmos', label: 'Atmospherics' },
            { id: 'airlock-3', label: 'Airlock #03' },
          ]}
          onSelect={setActive}
        />
      </PreviewStage>
    );
  },

  nav: ({ viewport }) => {
    const [active, setActive] = useState('power');
    const [variant, setVariant] = useState<'default' | 'primary' | 'secondary'>('default');
    const [divider, setDivider] = useState(false);
    const [center, setCenter] = useState(false);
    const [multiple, setMultiple] = useState(false);
    return (
      <PreviewStage
        title="Nav — Default / Primary / Secondary, Subtitles, Divider & Accordion"
        description="Вариативность UIkit Nav: вложенные аккордеоны (single/multiple), подписи subtitle, разделители и выравнивание по центру."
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
              multiple: {multiple ? 'on' : 'off'}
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
              { id: 'h1', type: 'header', label: 'Subsystems' },
              {
                id: 'power',
                label: 'Power Grid',
                subtitle: variant === 'secondary' ? 'Main SMES and solar relays' : undefined,
                icon: 'bolt',
                badge: '1.8 MW',
              },
              {
                id: 'atmos-group',
                label: 'Atmospherics',
                subtitle: variant === 'secondary' ? 'Gas loops and thermal pumps' : undefined,
                icon: 'sensors',
                children: [
                  { id: 'scrubbers', label: 'Scrubbers' },
                  { id: 'vents', label: 'Air Vents' },
                ],
              },
              {
                id: 'cargo-group',
                label: 'Logistics',
                icon: 'rocket_launch',
                children: [
                  { id: 'orders', label: 'Supply Orders' },
                  { id: 'bounties', label: 'Station Bounties' },
                ],
              },
              { id: 'd1', type: 'divider' },
              { id: 'security', label: 'Security Logs', icon: 'security', badge: 4 },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  navbar: ({ viewport }) => {
    const [active, setActive] = useState('overview');
    const [variant, setVariant] = useState<'default' | 'transparent' | 'primary'>('default');
    const [centeredBrand, setCenteredBrand] = useState(false);
    return (
      <PreviewStage
        title="Navbar — Variants, Subtitles, Centered Brand & Dropdown Menus"
        viewport={viewport}
        code={`<Navbar brand="NT-OS 14" variant="${variant}" centeredBrand={${centeredBrand}} items={[...]} />`}
        footer={<span className="docs-muted">Active route: <code>{active}</code></span>}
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
              { id: 'overview', label: 'Overview', subtitle: 'Deck 01', icon: 'grid_view' },
              {
                id: 'systems',
                label: 'Systems',
                subtitle: '3 modules',
                icon: 'bolt',
                dropdownItems: [
                  { id: 'power', label: 'Power Grid', icon: 'bolt' },
                  { id: 'atmos', label: 'Atmospherics', icon: 'sensors' },
                  { id: 'purge', label: 'Emergency Purge', icon: 'warning', danger: true },
                ],
              },
              { id: 'comms', label: 'Comms', icon: 'sensors' },
              { id: 'logs', label: 'Logs', icon: 'terminal' },
            ]}
            rightSlot={<Button size="small" variant={variant === 'primary' ? 'default' : 'primary'} icon="lock">Lock</Button>}
          />
        </div>
      </PreviewStage>
    );
  },

  subnav: ({ viewport }) => {
    const [active, setActive] = useState('all');
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    const [align, setAlign] = useState<'left' | 'center' | 'right'>('left');
    const items = [
      { id: 'all', label: 'All Decks' },
      { id: 'eng', label: 'Engineering' },
      { id: 'sci', label: 'Science' },
      { id: 'locked', label: 'Vault', disabled: true },
    ];
    return (
      <PreviewStage
        title="Subnav — Default, Divider, Chamfered Pill & Alignment"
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
    const [pos, setPos] = useState<'top' | 'bottom' | 'left' | 'right'>('top');
    const [align, setAlign] = useState<'left' | 'center' | 'right' | 'justify'>('left');
    const [variant, setVariant] = useState<'underline' | 'chamfer'>('underline');
    return (
      <PreviewStage
        title="Tab — Top/Bottom/Left/Right, Alignment & SS14 Chamfer Style"
        description="Полная вариативность UIkit Tab: все 4 стороны, выравнивание (left/center/right/justify), стрелки клавиатуры и стиль со скошенными углами."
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
              style: {variant}
            </Button>
          </div>
          <Tab
            position={pos}
            align={align}
            variant={variant}
            items={[
              { id: 't1', label: 'Telemetry', icon: 'sensors', content: 'Давление 101.3 kPa · Температура 293.1 K · Ошибок нет.' },
              { id: 't2', label: 'Power', icon: 'bolt', badge: '94%', content: 'Генерация 1.82 MW · Потребление 1.42 MW · Запас 94%.' },
              { id: 't3', label: 'Alerts', icon: 'warning', badge: 0, content: 'Активных критических событий за текущую смену не зафиксировано.' },
              { id: 't4', label: 'Override', icon: 'lock', disabled: true },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  switcher: ({ viewport }) => {
    const [triggerStyle, setTriggerStyle] = useState<'pill' | 'subnav' | 'tab'>('pill');
    return (
      <PreviewStage
        title="Switcher — Pill, Subnav & Tab Trigger Integrations"
        viewport={viewport}
        code={`<Switcher triggerStyle="${triggerStyle}" panels={[...]} />`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['pill', 'subnav', 'tab'] as const).map((t) => (
              <Button key={t} size="small" selected={triggerStyle === t} onClick={() => setTriggerStyle(t)}>
                trigger: {t}
              </Button>
            ))}
          </div>
          <Switcher
            triggerStyle={triggerStyle}
            panels={[
              { id: 'p1', label: 'Reactor A', icon: 'bolt', content: 'Reactor A online · Output 920 kW · Coolant nominal.' },
              { id: 'p2', label: 'Reactor B', icon: 'memory', content: 'Reactor B standby · Pre-heating coils at 310 K.' },
              { id: 'p3', label: 'Solar Array', icon: 'light_mode', content: 'Solar array tracking star · Output 280 kW.' },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  pagination: ({ viewport }) => {
    const [page, setPage] = useState(7);
    const [variant, setVariant] = useState<'attached' | 'default' | 'prev-next'>('attached');
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    const [align, setAlign] = useState<'left' | 'center' | 'right'>('left');
    return (
      <PreviewStage
        title="Pagination — Attached Chamfer Strip, Spaced, Prev/Next & Alignment"
        viewport={viewport}
        code={`<Pagination current={${page}} total={20} variant="${variant}" shape="${shape}" align="${align}" onChange={setPage} />`}
        footer={<span className="docs-muted">Active page: <strong>{page} / 20</strong></span>}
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
    const [idx, setIdx] = useState(1);
    const [variant, setVariant] = useState<'circle' | 'diamond' | 'bar'>('diamond');
    return (
      <PreviewStage
        title="Dotnav — Circle, Diamond & Bar Indicators (Horizontal & Vertical)"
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
    const [active, setActive] = useState('terminal');
    const [variant, setVariant] = useState<'attached' | 'spaced'>('attached');
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
    const items = [
      { id: 'terminal', icon: 'terminal', label: 'Console' },
      { id: 'bolt', icon: 'bolt', label: 'Power' },
      { id: 'shield', icon: 'shield', label: 'Security', badge: 2 },
      { id: 'settings', icon: 'settings', label: 'Settings' },
    ];
    return (
      <PreviewStage
        title="Iconnav — Attached SS14 Strip vs Spaced + Chamfer / Square"
        description="Объединённые (attached) панели скашивают только внешние углы горизонтального и вертикального блока; раздельные (spaced) могут быть скошенными или прямоугольными под контекст UI."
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
    const [active, setActive] = useState('cam1');
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    return (
      <PreviewStage
        title="Thumbnav — Camera & Media Preview Strip (Chamfer & Square)"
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
              { id: 'cam1', label: 'Bridge', color: '#394066', icon: 'radar' },
              { id: 'cam2', label: 'Atmos', color: '#344c5e', icon: 'sensors' },
              { id: 'cam3', label: 'Reactor', color: '#2e5938', icon: 'bolt' },
              { id: 'cam4', label: 'Vault', color: '#6e2326', icon: 'lock' },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  slidenav: ({ viewport }) => {
    const [step, setStep] = useState(3);
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    const [variant, setVariant] = useState<'default' | 'primary' | 'ghost'>('default');
    return (
      <PreviewStage
        title="Slidenav — Directional SS14 Chamfers, Sizes & Joined Container"
        description="Левая стрелка скашивает нижний левый угол, правая - верхний правый. Доступны раздельные кнопки и объединённый SlidenavContainer."
        viewport={viewport}
        code={`<Slidenav direction="prev" shape="${shape}" variant="${variant}" onClick={prev} />
<Slidenav direction="next" shape="${shape}" variant="${variant}" onClick={next} />
<SlidenavContainer joined>
  <Slidenav direction="prev" size="large" shape="${shape}" />
  <Slidenav direction="next" size="large" shape="${shape}" />
</SlidenavContainer>`}
        footer={<span className="docs-muted">Current slide index: <strong>{step}</strong></span>}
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
    const [last, setLast] = useState('None');
    const [mode, setMode] = useState<'click, hover' | 'click' | 'hover'>('click, hover');
    const [variant, setVariant] = useState<'bar' | 'subnav' | 'subnav-pill' | 'tab'>('bar');
    const [align, setAlign] = useState<'left' | 'center' | 'right'>('left');
    const [dropbar, setDropbar] = useState(false);
    const [stretch, setStretch] = useState(false);
    const [parentIcon, setParentIcon] = useState(true);

    const menus = [
      { id: 'overview', label: 'Active', active: true },
      {
        id: 'systems',
        label: 'Systems',
        items: [
          { id: 'h1', type: 'header' as const, label: 'Core Engineering' },
          { id: 'power', label: 'Power Grid', icon: 'bolt', active: true, description: 'SMES & solar bus' },
          { id: 'atmos', label: 'Atmospherics', icon: 'sensors', description: 'Pressure & O₂ loops' },
          { id: 'd1', type: 'divider' as const },
          { id: 'comms', label: 'Comms Array', icon: 'hub' },
        ],
      },
      {
        id: 'departments',
        label: 'Multi-Column',
        columns: [
          {
            title: 'Engineering',
            items: [
              { id: 'reactor', label: 'Reactor Core', icon: 'bolt' },
              { id: 'cryo', label: 'Cryo Loop', icon: 'sensors' },
              { id: 'd2', type: 'divider' as const },
              { id: 'purge', label: 'Emergency Purge', icon: 'warning', danger: true },
            ],
          },
          {
            title: 'Security',
            items: [
              { id: 'locks', label: 'Door Bolts', icon: 'lock' },
              { id: 'cams', label: 'Camera Feed', icon: 'videocam' },
              { id: 'alert', label: 'Alert Level', icon: 'shield' },
            ],
          },
        ],
      },
      { id: 'logs', label: 'Logs' },
    ];

    return (
      <div className="docs-examples-stack">
        <PreviewStage
          title="Dropnav — Full UIkit Modes (Click / Hover, Dropbar, Stretch, Alignment & Variants)"
          description="Клик фиксирует меню открытым до клика снаружи или Esc; в режиме hover работают hover-мост и задержка закрытия delayHide (420ms). Поддерживаются стрелки клавиатуры и WAI-ARIA."
          viewport={viewport}
          code={`<Dropnav
  mode="${mode}"
  variant="${variant}"
  align="${align}"${dropbar ? '\n  dropbar' : ''}${stretch ? '\n  stretch' : ''}${!parentIcon ? '\n  parentIcon={false}' : ''}
  menus={menus}
  onSelect={(menuId, itemId) => handleSelect(menuId, itemId)}
/>`}
          footer={<span className="docs-muted">Selected command: <code>{last}</code> · Mode: <code>{mode}</code></span>}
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
                dropbar: {dropbar ? 'on' : 'off'}
              </Button>
              <Button size="small" variant="ghost" selected={stretch} onClick={() => setStretch((v) => !v)}>
                stretch: {stretch ? 'on' : 'off'}
              </Button>
              <Button size="small" variant="ghost" selected={parentIcon} onClick={() => setParentIcon((v) => !v)}>
                parentIcon: {parentIcon ? 'on' : 'off'}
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
          title="Dropnav — Dropbar & Tab Preset Examples"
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
