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
import { useLocale } from '../i18n';
import type { ComponentDemoEntry } from './types';

export const ACTIONS_CONTENT_DEMOS: Record<string, ComponentDemoEntry> = {
  close: ({ viewport }) => {
    const { tr } = useLocale();
    const [closedCount, setClosedCount] = useState(0);
    return (
      <PreviewStage
        title={tr('Close - размеры и интерактивное закрытие', 'Close — Sizes & Interactive Dismiss')}
        description={tr(
          'Кнопка закрытия для окон, баннеров и карточек с иконкой close из Material Symbols Sharp.',
          'Close button for windows, banners, and cards with the Material Symbols Sharp close icon.'
        )}
        viewport={viewport}
        code={`<Close size="small" onClick={handleClose} />
<Close size="medium" onClick={handleClose} />
<Close size="large" onClick={handleClose} />
<Close disabled />`}
        footer={
          <span className="docs-muted">
            {tr('Срабатываний закрытия:', 'Dismiss events triggered:')} <strong>{closedCount}</strong>
          </span>
        }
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

  link: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Link - семантические варианты', 'Link — Semantic Variants')}
        description={tr(
          'Текстовые ссылки для заголовков, таблиц, метаданных и внешних ресурсов.',
          'Text links for headings, tables, metadata, and external resources.'
        )}
        viewport={viewport}
        code={`<Link variant="default">Atmospherics Console</Link>
<Link variant="muted">Muted Reference</Link>
<Link variant="heading">Heading Link</Link>
<Link variant="text">Subtle Text Link</Link>
<Link href="https://getuikit.com/docs/link" external>UIkit Spec</Link>`}
      >
        <div className="docs-row-wrap">
          <Link variant="default" onClick={(e) => e.preventDefault()}>
            {tr('Консоль атмосферы', 'Atmospherics Console')}
          </Link>
          <Link variant="muted" onClick={(e) => e.preventDefault()}>
            {tr('Приглушённая ссылка', 'Muted Reference')}
          </Link>
          <Link variant="heading" onClick={(e) => e.preventDefault()}>
            {tr('Ссылка-заголовок', 'Heading Link')}
          </Link>
          <Link variant="text" onClick={(e) => e.preventDefault()}>
            {tr('Ненавязчивая текстовая ссылка', 'Subtle Text Link')}
          </Link>
          <Link href="https://getuikit.com/docs/link" external>
            {tr('Документация UIkit', 'UIkit Docs')}
          </Link>
        </div>
      </PreviewStage>
    );
  },

  toggle: ({ viewport }) => {
    const { tr } = useLocale();
    const [mode, setMode] = useState<'click' | 'hover'>('click');
    return (
      <PreviewStage
        title={tr(
          'Toggle - управление видимостью по клику и наведению',
          'Toggle — Click & Hover Visibility Control'
        )}
        description={tr(
          'Переключает видимость привязанной панели по клику или наведению.',
          'Toggles the visibility of an attached panel on click or hover.'
        )}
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
              {tr('По клику', 'Click Mode')}
            </Button>
            <Button size="small" selected={mode === 'hover'} onClick={() => setMode('hover')}>
              {tr('По наведению', 'Hover Mode')}
            </Button>
          </div>
          <Toggle
            mode={mode}
            defaultOpen
            trigger={({ open, toggle }) => (
              <Button variant="primary" icon="tune" onClick={toggle}>
                {open
                  ? tr('Скрыть диагностику', 'Hide Diagnostics')
                  : tr('Показать диагностику', 'Show Diagnostics')}
              </Button>
            )}
          >
            <Text variant="secondary">
              {tr('Давление хладагента:', 'Coolant pressure:')} <strong>101.3 kPa</strong> ·{' '}
              {tr('Температура ядра:', 'Core temperature:')} <strong>293.1 K</strong>
            </Text>
          </Toggle>
        </div>
      </PreviewStage>
    );
  },

  totop: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Totop - кнопка возврата наверх', 'Totop — Scroll Return Control')}
        description={tr(
          'Прокрутите контейнер вниз и нажмите кнопку возврата наверх.',
          'Scroll the container down and click the return-to-top button.'
        )}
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
            <p style={{ marginTop: 0 }}>
              [00:01] {tr('Последовательность запуска станции завершена.', 'Station boot sequence complete.')}
            </p>
            <p>[00:04] {tr('Энергосеть в норме: 1.42 MW.', 'Power grid nominal: 1.42 MW.')}</p>
            <p>[00:09] {tr('Грузовой шаттл пристыкован к отсеку 2.', 'Cargo shuttle docked at Bay 2.')}</p>
            <p>[00:14] {tr('Контур атмосферы стабилизирован.', 'Atmospherics loop stabilized.')}</p>
            <p>[00:22] {tr('Реле связи синхронизировано.', 'Communications relay synced.')}</p>
            <div style={{ display: 'flex', gap: 8, paddingTop: 12 }}>
              <Totop targetSelector="#demo-totop-scroll" label={tr('Наверх', 'Back to Top')} />
              <Totop targetSelector="#demo-totop-scroll" />
            </div>
          </div>
        </div>
      </PreviewStage>
    );
  },

  base: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Base - оформление текста и строчных элементов', 'Base — Scoped Prose & Inline Primitives')}
        description={tr(
          'Базовое оформление абзацев, строчного кода, клавиш kbd, выделений mark и цитат.',
          'Base styling for paragraphs, inline code, kbd keys, mark highlights, and blockquotes.'
        )}
        viewport={viewport}
        code={`<Base>
  <p>Press <kbd>F4</kbd> to open <code>tgui-console</code> and check <mark>sector status</mark>.</p>
  <blockquote>Nanotrasen standard operating guideline #42.</blockquote>
</Base>`}
      >
        <Base>
          <p>
            {tr('Нажмите ', 'Press ')}
            <kbd>F4</kbd>
            {tr(' для открытия ', ' to open ')}
            <code>swk-console</code>
            {tr(' и проверьте ', ' and check ')}
            <mark>{tr('приоритетные уведомления', 'priority alerts')}</mark>
            {tr(' сектора.', ' for the sector.')}
          </p>
          <blockquote>
            {tr(
              'Все визуальные значения наследуются из дизайн-системы SS14 без локальных хардкодов.',
              'All visual values are inherited from the SS14 design system without local hardcodes.'
            )}
          </blockquote>
          <pre>{`swk.panel.dispatch("power.grid.sync", { voltage: 240 });`}</pre>
        </Base>
      </PreviewStage>
    );
  },

  heading: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Heading - шкала размеров и модификаторы', 'Heading — Scale & Modifiers')}
        description={tr(
          'Четыре размера заголовков и декоративные модификаторы divider, bullet и line.',
          'Four heading sizes and decorative divider, bullet, and line modifiers.'
        )}
        viewport={viewport}
        code={`<Heading size="xlarge">XLarge Heading</Heading>
<Heading size="large" modifier="divider">Divider Heading</Heading>
<Heading size="medium" modifier="bullet">Bullet Heading</Heading>
<Heading size="small" modifier="line">Line Heading</Heading>`}
      >
        <div className="docs-col-stack">
          <Heading size="xlarge">{tr('Телеметрия станции', 'Station Telemetry')}</Heading>
          <Heading size="large" modifier="divider">
            {tr('Инженерная палуба', 'Engineering Deck')}
          </Heading>
          <Heading size="medium" modifier="bullet">
            {tr('Распределение питания', 'Power Distribution')}
          </Heading>
          <Heading size="small" modifier="line">
            {tr('Статус подсистем', 'Subsystem Status')}
          </Heading>
        </div>
      </PreviewStage>
    );
  },

  text: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Text - семантические роли и утилитарные стили', 'Text — Semantic Roles & Utility Styles')}
        description={tr(
          'Семантические цвета текста, моноширинный регистр, метаданные и обрезка truncate.',
          'Semantic text colors, monospace casing, metadata, and truncate clipping.'
        )}
        viewport={viewport}
        code={`<Text variant="lead">Lead station briefing summary</Text>
<Text variant="meta">TIMESTAMP 00:42:18 · DECK 02</Text>
<Text variant="success">Nominal pressure</Text>
<Text variant="warning">Buffer nearing capacity</Text>
<Text variant="danger">Hull integrity breach</Text>`}
      >
        <div className="docs-col-stack">
          <Text variant="lead">
            {tr(
              'Вводный текст для заголовков консолей и ключевых описаний.',
              'Lead text for console headers and key descriptions.'
            )}
          </Text>
          <Text variant="meta">
            {tr('ЖУРНАЛ #8841 · СЕКТОР 04 · 293.15 K', 'LOG-ID #8841 · SECTOR 04 · 293.15 K')}
          </Text>
          <div className="docs-row-wrap">
            <Text as="span" variant="default">
              {tr('Обычный', 'Default')}
            </Text>
            <Text as="span" variant="secondary">
              {tr('Вторичный', 'Secondary')}
            </Text>
            <Text as="span" variant="muted">
              {tr('Приглушённый', 'Muted')}
            </Text>
            <Text as="span" variant="primary">
              {tr('Основной', 'Primary')}
            </Text>
            <Text as="span" variant="success">
              {tr('Успех', 'Success')}
            </Text>
            <Text as="span" variant="warning">
              {tr('Предупреждение', 'Warning')}
            </Text>
            <Text as="span" variant="danger">
              {tr('Опасность', 'Danger')}
            </Text>
          </div>
          <Text mono uppercase size="small" variant="secondary">
            {tr('Моноширинная метка телеметрии в верхнем регистре', 'Monospace uppercase telemetry label')}
          </Text>
        </div>
      </PreviewStage>
    );
  },

  article: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr(
          'Article - рапорт об инциденте и блок документации',
          'Article — Incident Report / Documentation Block'
        )}
        description={tr(
          'Структурированный контейнер для рапортов, сводок и технической документации.',
          'Structured container for reports, summaries, and technical documentation.'
        )}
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
          title={tr('Инженерная сводка смены 412', 'Shift 412 Engineering Summary')}
          meta={tr(
            'Старший инженер · 14 минут назад · Инженерный отдел',
            'Chief Engineer · 14 minutes ago · Engineering'
          )}
          lead={tr(
            'Все основные массивы SMES удерживали 98.6% заряда на протяжении смены без просадок.',
            'All primary SMES arrays maintained 98.6% charge across the shift without dips.'
          )}
          footer={
            <>
              <Label variant="success" shape="chamfer" icon="check_circle">
                {tr('Проверено', 'Verified')}
              </Label>
              <Badge variant="primary" shape="chamfer" icon="chat">
                {tr('3 заметки', '3 notes')}
              </Badge>
              <Link variant="text" onClick={(e) => e.preventDefault()}>
                {tr('Открыть полный журнал', 'Read full log')}
              </Link>
            </>
          }
        >
          {tr(
            'Автоматическая диагностика шлюзов подтвердила штатную герметичность в секторах A-D. Запланировано обновление прошивки терморегуляторов на следующую смену.',
            'Automated airlock diagnostics confirmed nominal seal integrity across sectors A-D. A firmware update for thermal regulators is scheduled for the next shift.'
          )}
        </Article>
      </PreviewStage>
    );
  },

  comment: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Comment - ветка радиоканала и журнала экипажа', 'Comment — Threaded Radio / Crew Log')}
        description={tr(
          'Древовидные сообщения с выделением primary, метаданными и вложенными ответами.',
          'Threaded messages with primary highlighting, metadata, and nested replies.'
        )}
        viewport={viewport}
        code={`<Comment author="Chief Engineer" meta="00:14 · Engineering" primary>
  Reactor output stabilized at 1.8 MW.
</Comment>`}
      >
        <Comment
          author={tr('Старший инженер', 'Chief Engineer')}
          meta={tr('00:14 · Инженерный канал', '00:14 · Engineering Channel')}
          avatarIcon="build"
          primary
          actions={<Label variant="highlight">{tr('Командование', 'Command')}</Label>}
          replies={
            <Comment
              author={tr('Атмосферный техник', 'Atmos Tech')}
              meta={tr('00:16 · Инженерный канал', '00:16 · Engineering Channel')}
              avatarIcon="sensors"
            >
              {tr(
                'Подтверждаю, контур охлаждения вышел на расчётный расход 42 mol/s.',
                'Confirmed, cooling loop reached target flow rate of 42 mol/s.'
              )}
            </Comment>
          }
        >
          {tr(
            'Выходная мощность реактора стабилизирована на 1.8 MW. Переводим резервную линию в режим ожидания.',
            'Reactor output stabilized at 1.8 MW. Switching backup line to standby mode.'
          )}
        </Comment>
      </PreviewStage>
    );
  },

  'description-list': ({ viewport }) => {
    const { tr } = useLocale();
    const [horizontal, setHorizontal] = useState(true);
    return (
      <PreviewStage
        title={tr(
          'Description List - пары ключ/значение телеметрии',
          'Description List — Telemetry Key/Value Pairs'
        )}
        description={tr(
          'Списки параметров для карточек объектов, инспектора и консолей.',
          'Parameter lists for entity cards, inspectors, and consoles.'
        )}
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
            <Button size="small" selected={horizontal} onClick={() => setHorizontal(true)}>
              {tr('Горизонтально', 'Horizontal')}
            </Button>
            <Button size="small" selected={!horizontal} onClick={() => setHorizontal(false)}>
              {tr('Столбцом', 'Stacked')}
            </Button>
          </div>
          <DescriptionList
            horizontal={horizontal}
            items={[
              { term: tr('ID станции', 'Station ID'), description: <code>NT-14-ALPHA</code> },
              { term: tr('Атмосфера', 'Atmosphere'), description: '101.3 kPa · 21% O₂ / 79% N₂' },
              {
                term: tr('Нагрузка сети', 'Power Load'),
                description: tr('1 420 kW / 2 000 kW (норма)', '1,420 kW / 2,000 kW (Nominal)'),
              },
              {
                term: tr('Уровень угрозы', 'Security Level'),
                description: <Label variant="success">{tr('Зелёный код', 'Code Green')}</Label>,
              },
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  list: ({ viewport }) => {
    const { tr } = useLocale();
    const [style, setStyle] = useState<'divider' | 'striped' | 'disc' | 'decimal'>('divider');
    return (
      <PreviewStage
        title={tr('List - маркеры, разделители и полосатый режим', 'List — Markers, Dividers & Striped Mode')}
        description={tr(
          'Списки для журналов, очередей задач и перечней оборудования.',
          'Lists for logs, task queues, and equipment inventories.'
        )}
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
              tr('Ячейка подстанции SMES #01 - заряд 99.2%', 'SMES Substation Cell #01 — 99.2% charged'),
              tr('Криогенный насос охлаждения - активен (291 K)', 'Cryogenic Coolant Pump — Active (291 K)'),
              tr('Консоль снабжения карго - 2 заказа в очереди', 'Cargo Supply Console — 2 pending orders'),
              tr('Подпространственное реле связи - в сети', 'Communications Subspace Relay — Online'),
            ]}
          />
        </div>
      </PreviewStage>
    );
  },

  leader: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Leader - строки манифестов и спецификаций', 'Leader — Manifest & Specification Lines')}
        description={tr(
          'Точечная линия-направляющая между названием и числовым значением.',
          'Dotted leader line connecting a label and its numeric value.'
        )}
        viewport={viewport}
        code={`<Leader label="Plasma Canister (x2)" value="1,200 cr" />
<Leader label="Insulated Gloves Crate" value="850 cr" />
<Leader label="Engineering Optical Mesons" value="2,400 cr" />`}
      >
        <div className="docs-col-stack">
          <Leader label={tr('Канистра плазмы (x2)', 'Plasma Canister (x2)')} value={tr('1 200 кр.', '1,200 cr')} />
          <Leader label={tr('Ящик изолирующих перчаток', 'Insulated Gloves Crate')} value={tr('850 кр.', '850 cr')} />
          <Leader
            label={tr('Инженерные мезонные очки', 'Engineering Optical Mesons')}
            value={tr('2 400 кр.', '2,400 cr')}
          />
          <Leader label={tr('Аварийный баллон кислорода', 'Emergency Oxygen Tank')} value={tr('320 кр.', '320 cr')} />
        </div>
      </PreviewStage>
    );
  },

  divider: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr(
          'Divider - горизонтальный, малый, с подписью и вертикальный',
          'Divider — Horizontal, Small, Labeled & Vertical'
        )}
        description={tr(
          'Разделители секций, тулбаров и логических групп.',
          'Dividers for sections, toolbars, and logical groups.'
        )}
        viewport={viewport}
        code={`<Divider />
<Divider variant="small" />
<Divider variant="icon" icon="bolt" label="Power Bus" />
<Divider variant="vertical" />`}
      >
        <div className="docs-col-stack">
          <Divider />
          <Divider variant="small" />
          <Divider variant="icon" icon="bolt" label={tr('Силовая шина', 'Power Bus')} />
          <div className="docs-row-wrap" style={{ height: 32 }}>
            <Text as="span" variant="secondary">
              {tr('Левая панель', 'Left Panel')}
            </Text>
            <Divider variant="vertical" />
            <Text as="span" variant="secondary">
              {tr('Правая панель', 'Right Panel')}
            </Text>
          </div>
        </div>
      </PreviewStage>
    );
  },
};
