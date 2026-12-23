import { useState } from 'react';
import {
  Align,
  Button,
  Card,
  Column,
  Container,
  Flex,
  Grid,
  Height,
  Inverse,
  Label,
  Margin,
  Padding,
  Position,
  Print,
  Section,
  Sticky,
  Tile,
  UtilityPanel,
  Visibility,
  Width,
  type SwkPositionAnchor,
} from '@swk/components';
import { PreviewStage } from '../components/PreviewStage';
import { useLocale } from '../i18n';
import type { ComponentDemoEntry } from './types';

export const LAYOUT_DEMOS: Record<string, ComponentDemoEntry> = {
  container: ({ viewport }) => {
    const { tr } = useLocale();
    const [size, setSize] = useState<'xsmall' | 'small' | 'medium' | 'large' | 'expand'>('small');
    return (
      <PreviewStage
        title={tr('Container - адаптивная максимальная ширина', 'Container — Adaptive Max Width')}
        viewport={viewport}
        code={`<Container size="${size}">Centered content block</Container>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['xsmall', 'small', 'medium', 'large', 'expand'] as const).map((s) => (
              <Button key={s} size="small" selected={size === s} onClick={() => setSize(s)}>
                {s}
              </Button>
            ))}
          </div>
          <Container size={size}>
            <Tile variant="muted" size="small">
              {tr('Ширина контейнера:', 'Container width:')} <strong>{size}</strong>
            </Tile>
          </Container>
        </div>
      </PreviewStage>
    );
  },

  section: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Section - варианты фоновых полос', 'Section — Surface Band Variants')}
        viewport={viewport}
        code={`<Section variant="default" size="small">Default Section</Section>
<Section variant="muted" size="small">Muted Section</Section>
<Section variant="primary" size="small">Primary SS14 Navy Section</Section>
<Section variant="secondary" size="small">Secondary SS14 Cyan Section</Section>`}
      >
        <div className="docs-col-stack">
          <Section variant="default" size="xsmall">
            {tr('Базовая поверхность секции', 'Default Section Surface')}
          </Section>
          <Section variant="muted" size="xsmall">
            {tr('Приглушённая углублённая секция', 'Muted Inset Section')}
          </Section>
          <Section variant="primary" size="xsmall">
            {tr('Основная секция (тёмно-синяя SS14)', 'Primary Section (SS14 Navy)')}
          </Section>
          <Section variant="secondary" size="xsmall">
            {tr('Вторичная секция (сине-бирюзовая SS14)', 'Secondary Section (SS14 Cyan-Slate)')}
          </Section>
        </div>
      </PreviewStage>
    );
  },

  grid: ({ viewport }) => {
    const { tr } = useLocale();
    const [cols, setCols] = useState<1 | 2 | 3 | 4>(2);
    const [gap, setGap] = useState<'collapse' | 'small' | 'medium' | 'large'>('collapse');
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    const [count, setCount] = useState<4 | 6 | 8>(4);

    const handleCols = (nextCols: 1 | 2 | 3 | 4) => {
      setCols(nextCols);
      if (nextCols === 3 && count === 4) setCount(6);
      else if (nextCols === 4 && count === 6) setCount(4);
    };

    return (
      <div className="docs-examples-stack">
        <PreviewStage
          title={tr(
            'Grid - модульные колонки, скосы collapse и шкала gap',
            'Grid — Modular Columns, Collapse Chamfers & Gap Scale'
          )}
          description={tr(
            'При gap: collapse ячейки стыкуются общей границей 1px со скосом только внешних углов (верх-право и низ-лево); при наличии gap каждая ячейка получает собственные фаски SS14.',
            'With gap: collapse, cells share a 1px border with chamfers only on outer corners (top-right and bottom-left); with a gap, each cell receives its own SS14 chamfers.'
          )}
          viewport={viewport}
          code={`<Grid cols={${cols}} gap="${gap}" shape="${shape}">
  <Tile shape="${shape}" size="small">Module 01</Tile>
  <Tile shape="${shape}" size="small">Module 02</Tile>
  ...
</Grid>`}
        >
          <div className="docs-col-stack">
            <div className="docs-row-wrap">
              {([1, 2, 3, 4] as const).map((c) => (
                <Button key={c} size="small" selected={cols === c} onClick={() => handleCols(c)}>
                  {c} {tr(c === 1 ? 'колонка' : 'колонки', c === 1 ? 'col' : 'cols')}
                </Button>
              ))}
              {(['collapse', 'small', 'medium', 'large'] as const).map((g) => (
                <Button key={g} size="small" variant="ghost" selected={gap === g} onClick={() => setGap(g)}>
                  gap: {g}
                </Button>
              ))}
              <Button
                size="small"
                variant="secondary"
                selected={shape === 'chamfer'}
                onClick={() => setShape(shape === 'chamfer' ? 'square' : 'chamfer')}
              >
                shape: {shape}
              </Button>
              {([4, 6, 8] as const).map((n) => (
                <Button key={n} size="small" variant="ghost" selected={count === n} onClick={() => setCount(n)}>
                  {n} {tr(n === 4 ? 'элемента' : 'элементов', 'items')}
                </Button>
              ))}
            </div>
            <Grid cols={cols} gap={gap} shape={shape}>
              {Array.from({ length: count }, (_, idx) => (
                <Tile key={idx} variant="default" size="small" shape={shape}>
                  {tr('Модуль', 'Module')} 0{idx + 1}
                </Tile>
              ))}
            </Grid>
          </div>
        </PreviewStage>

        <PreviewStage
          title={tr(
            'Grid - разделители, выравнивание высоты и вложенная сетка (паритет с UIkit)',
            'Grid — Divider, Match Height & Nested Grid (UIkit Parity)'
          )}
          viewport={viewport}
          code={`<Grid cols={3} gap="medium" divider match>
  <Card title="Power">...</Card>
  <Card title="Atmos">...</Card>
  <Card title="Nested"><Grid cols={2} gap="small">...</Grid></Card>
</Grid>`}
        >
          <Grid cols={3} gap="medium" divider match>
            <Card title={tr('Энергосеть', 'Power Grid')} size="small">
              {tr(
                'Основной контур 1.82 MW. Резерв SMES 98%.',
                'Primary bus 1.82 MW. SMES reserve at 98%.'
              )}
            </Card>
            <Card title={tr('Атмосфера', 'Atmospherics')} size="small">
              {tr(
                'Давление 101.3 kPa во всех секторах. Температура 293.1 K.',
                'Pressure 101.3 kPa across all sectors. Temperature 293.1 K.'
              )}
            </Card>
            <Card title={tr('Вложенная сетка', 'Nested Sub-Grid')} size="small">
              <Grid cols={2} gap="small">
                <Tile variant="primary" size="small">A1</Tile>
                <Tile variant="secondary" size="small">B2</Tile>
              </Grid>
            </Card>
          </Grid>
        </PreviewStage>
      </div>
    );
  },

  flex: ({ viewport }) => {
    const { tr } = useLocale();
    const [justify, setJustify] = useState<'start' | 'center' | 'end' | 'between'>('between');
    return (
      <PreviewStage
        title={tr('Flex - нативное выравнивание Yoga для S&box', 'Flex — S&box Yoga-Native Alignment')}
        description={tr(
          'Основной примитив раскладки, напрямую соответствующий движку Yoga в S&box.',
          'Core layout primitive mapped directly to the Yoga engine in S&box.'
        )}
        viewport={viewport}
        code={`<Flex justify="${justify}" align="center" gap="sm">
  <Button size="small">Item A</Button>
  <Button size="small">Item B</Button>
  <Button size="small">Item C</Button>
</Flex>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['start', 'center', 'end', 'between'] as const).map((j) => (
              <Button key={j} size="small" selected={justify === j} onClick={() => setJustify(j)}>
                justify: {j}
              </Button>
            ))}
          </div>
          <div style={{ border: '1px solid var(--swk-border-default)', padding: 12, background: 'var(--swk-bg-surface)' }}>
            <Flex justify={justify} align="center" gap="sm" wrap>
              <Button size="small" variant="primary">
                {tr('Ядро A', 'Core A')}
              </Button>
              <Button size="small" variant="secondary">
                {tr('Ядро B', 'Core B')}
              </Button>
              <Button size="small" variant="default">
                {tr('Ядро C', 'Core C')}
              </Button>
            </Flex>
          </div>
        </div>
      </PreviewStage>
    );
  },

  column: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Column - многоколоночный поток текста', 'Column — Multi-Column Text Flow')}
        viewport={viewport}
        code={`<Column count={3} divider>...</Column>`}
      >
        <Column count={3} divider>
          {tr(
            'Станционная система охлаждения поддерживает стабильную температуру реактора. При превышении порога 340 K автоматически открываются байпасные клапаны второго контура. Операторы инженерного отсека получают приоритетное уведомление в консоль мониторинга и могут переключить поток вручную.',
            'The station cooling system maintains a stable reactor temperature. When the 340 K threshold is exceeded, secondary-loop bypass valves open automatically. Engineering bay operators receive a priority alert on the monitoring console and can reroute flow manually.'
          )}
        </Column>
      </PreviewStage>
    );
  },

  card: ({ viewport }) => {
    const { tr } = useLocale();
    const [shape, setShape] = useState<'square' | 'chamfer'>('chamfer');
    const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
    return (
      <PreviewStage
        title={tr(
          'Card - варианты, геометрия chamfer/square, размеры и слоты',
          'Card — Variants, Chamfered / Square Shape, Sizes & Slots'
        )}
        description={tr(
          'Вариативность UIkit (default, primary, secondary, elevated, hover и размеры) с переключением геометрии SS14 chamfer и TGUI square.',
          'UIkit versatility (Default / Primary / Secondary / Elevated / Hover / Sizes) with switchable SS14 Chamfer and TGUI Square geometry.'
        )}
        viewport={viewport}
        code={`<Card shape="${shape}" size="${size}" title="Reactor Core" badge={<Label variant="success" shape="chamfer">Online</Label>} hover>
  Output: 1.82 MW · Coolant: Nominal
</Card>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['chamfer', 'square'] as const).map((s) => (
              <Button key={s} size="small" selected={shape === s} onClick={() => setShape(s)}>
                shape: {s}
              </Button>
            ))}
            {(['small', 'medium', 'large'] as const).map((sz) => (
              <Button key={sz} size="small" variant="ghost" selected={size === sz} onClick={() => setSize(sz)}>
                size: {sz}
              </Button>
            ))}
          </div>
          <Grid cols={3} gap="medium" match>
            <Card
              shape={shape}
              size={size}
              title={tr('Ядро реактора', 'Reactor Core')}
              badge={
                <Label variant="success" shape={shape}>
                  {tr('В сети', 'Online')}
                </Label>
              }
              hover
              footer={
                <Button size="small" variant="primary" icon="bolt">
                  {tr('Осмотреть', 'Inspect')}
                </Button>
              }
            >
              {tr(
                'Мощность: 1.82 MW · Расход хладагента стабильный, 42 mol/s.',
                'Output: 1.82 MW · Coolant flow steady at 42 mol/s.'
              )}
            </Card>
            <Card
              shape={shape}
              size={size}
              variant="primary"
              hover
              title={tr('Командная палуба', 'Command Deck')}
              badge={
                <Label variant="highlight" shape={shape}>
                  {tr('Приоритет', 'Primary')}
                </Label>
              }
            >
              {tr(
                'Статус тревоги: зелёный код. Все переборки герметичны.',
                'Active alert status: Code Green. All bulkheads pressurized.'
              )}
            </Card>
            <Card
              shape={shape}
              size={size}
              variant="secondary"
              hover
              title={tr('Грузовой шаттл', 'Cargo Shuttle')}
              badge={<Label shape={shape}>{tr('Пристыкован', 'Docked')}</Label>}
            >
              {tr(
                'Манифест отсека 2 готов к автоматической отправке.',
                'Bay 2 manifest ready for automated dispatch.'
              )}
            </Card>
          </Grid>
        </div>
      </PreviewStage>
    );
  },

  tile: ({ viewport }) => {
    const { tr } = useLocale();
    const [shape, setShape] = useState<'chamfer' | 'square'>('chamfer');
    const [gap, setGap] = useState<'collapse' | 'medium'>('collapse');
    return (
      <PreviewStage
        title={tr(
          'Tile - стыкованные и раздельные плитки со скосами',
          'Tile — Edge-to-Edge Collapsed & Individual Chamfered Tiles'
        )}
        viewport={viewport}
        code={`<Grid cols={4} gap="${gap}" shape="${shape}">
  <Tile variant="default" shape="${shape}">Default</Tile>
  <Tile variant="muted" shape="${shape}">Muted</Tile>
  <Tile variant="primary" shape="${shape}">Primary</Tile>
  <Tile variant="secondary" shape="${shape}">Secondary</Tile>
</Grid>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" selected={gap === 'collapse'} onClick={() => setGap('collapse')}>
              {tr('Стыкованная полоса', 'Collapsed Strip')}
            </Button>
            <Button size="small" selected={gap === 'medium'} onClick={() => setGap('medium')}>
              {tr('Раздельные плитки', 'Spaced Tiles')}
            </Button>
            <Button
              size="small"
              variant="secondary"
              selected={shape === 'chamfer'}
              onClick={() => setShape(shape === 'chamfer' ? 'square' : 'chamfer')}
            >
              shape: {shape}
            </Button>
          </div>
          <Grid cols={4} gap={gap} shape={shape}>
            <Tile variant="default" shape={shape}>
              {tr('Базовая плитка', 'Default Tile')}
            </Tile>
            <Tile variant="muted" shape={shape}>
              {tr('Приглушённая плитка', 'Muted Tile')}
            </Tile>
            <Tile variant="primary" shape={shape}>
              {tr('Основная плитка', 'Primary Tile')}
            </Tile>
            <Tile variant="secondary" shape={shape}>
              {tr('Вторичная плитка', 'Secondary Tile')}
            </Tile>
          </Grid>
        </div>
      </PreviewStage>
    );
  },

  align: ({ viewport }) => {
    const { tr } = useLocale();
    const [side, setSide] = useState<'left' | 'center' | 'right'>('center');
    return (
      <PreviewStage
        title={tr('Align - обёртка горизонтального выравнивания', 'Align — Horizontal Alignment Wrapper')}
        viewport={viewport}
        code={`<Align side="${side}"><Button variant="primary">Aligned Control</Button></Align>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {(['left', 'center', 'right'] as const).map((s) => (
              <Button key={s} size="small" selected={side === s} onClick={() => setSide(s)}>
                {s}
              </Button>
            ))}
          </div>
          <div style={{ border: '1px solid var(--swk-border-default)', padding: 12 }}>
            <Align side={side}>
              <Button variant="primary" icon="shield">
                {tr('Выровненный элемент', 'Aligned Control')}
              </Button>
            </Align>
          </div>
        </div>
      </PreviewStage>
    );
  },

  margin: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Margin - шкала внешних отступов', 'Margin — Token Spacing Scale')}
        viewport={viewport}
        code={`<Margin size="sm"><Tile size="small">Margin sm (8px)</Tile></Margin>
<Margin size="lg"><Tile size="small">Margin lg (20px)</Tile></Margin>`}
      >
        <div style={{ border: '1px dashed var(--swk-border-strong)' }}>
          <Margin size="sm">
            <Tile variant="default" size="small">
              {tr('Внешний отступ sm (8px)', 'Margin sm (8px)')}
            </Tile>
          </Margin>
          <Margin size="lg">
            <Tile variant="primary" size="small">
              {tr('Внешний отступ lg (20px)', 'Margin lg (20px)')}
            </Tile>
          </Margin>
        </div>
      </PreviewStage>
    );
  },

  padding: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Padding - модификаторы внутренних отступов', 'Padding — Inner Spacing Modifiers')}
        viewport={viewport}
        code={`<Padding size="sm">Small padding (8px)</Padding>
<Padding size="lg">Large padding (20px)</Padding>`}
      >
        <Grid cols={3} gap="small">
          {(['xs', 'md', 'xl'] as const).map((s) => (
            <div key={s} style={{ border: '1px solid var(--swk-border-default)', background: 'var(--swk-bg-surface)' }}>
              <Padding size={s}>
                <div style={{ background: 'var(--swk-primary-tint)', padding: 6, fontSize: 12 }}>
                  padding: <strong>{s}</strong>
                </div>
              </Padding>
            </div>
          ))}
        </Grid>
      </PreviewStage>
    );
  },

  width: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Width - дробные колонки', 'Width — Fractional Columns')}
        viewport={viewport}
        code={`<Flex gap="sm">
  <Width fraction="1-3"><Tile size="small">1/3</Tile></Width>
  <Width fraction="2-3"><Tile size="small">2/3</Tile></Width>
</Flex>`}
      >
        <div className="docs-col-stack">
          <Flex gap="sm">
            <Width fraction="1-3"><Tile variant="primary" size="small">1-3</Tile></Width>
            <Width fraction="2-3"><Tile variant="secondary" size="small">2-3</Tile></Width>
          </Flex>
          <Flex gap="sm">
            <Width fraction="1-4"><Tile variant="default" size="small">1-4</Tile></Width>
            <Width fraction="3-4"><Tile variant="default" size="small">3-4</Tile></Width>
          </Flex>
        </div>
      </PreviewStage>
    );
  },

  height: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Height - фиксированная высота и прокрутка', 'Height — Fixed & Scrollable Bounds')}
        viewport={viewport}
        code={`<Height size="small" scrollable>Scrollable content</Height>`}
      >
        <Grid cols={2} gap="small">
          <Height size="small">
            <Tile variant="default" size="small" className="swk-height--full">
              {tr('Высота small (110px)', 'Height small (110px)')}
            </Tile>
          </Height>
          <Height size="small" scrollable>
            <Tile variant="muted" size="small">
              {tr('Прокручиваемый контейнер:', 'Scrollable height container:')}
              <br />
              {tr('Строка 01 · Норма', 'Row 01 · Nominal')}
              <br />
              {tr('Строка 02 · Норма', 'Row 02 · Nominal')}
              <br />
              {tr('Строка 03 · Норма', 'Row 03 · Nominal')}
              <br />
              {tr('Строка 04 · Норма', 'Row 04 · Nominal')}
              <br />
              {tr('Строка 05 · Норма', 'Row 05 · Nominal')}
            </Tile>
          </Height>
        </Grid>
      </PreviewStage>
    );
  },

  position: ({ viewport }) => {
    const { tr } = useLocale();
    const [anchor, setAnchor] = useState<SwkPositionAnchor>('top-right');
    const anchors: SwkPositionAnchor[] = [
      'top-left',
      'top-center',
      'top-right',
      'center',
      'bottom-left',
      'bottom-center',
      'bottom-right',
    ];
    return (
      <PreviewStage
        title={tr('Position - якорное позиционирование слота', 'Position — Anchored Slot Placement')}
        viewport={viewport}
        code={`<Position anchor="${anchor}" inset="small">
  <Label variant="highlight">${anchor}</Label>
</Position>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            {anchors.map((a) => (
              <Button key={a} size="small" selected={anchor === a} onClick={() => setAnchor(a)}>
                {a}
              </Button>
            ))}
          </div>
          <div style={{ position: 'relative', height: 150, border: '1px solid var(--swk-border-default)', background: 'var(--swk-bg-surface)' }}>
            <Position anchor={anchor} inset="small">
              <Label variant="highlight" icon="radar">{anchor}</Label>
            </Position>
          </div>
        </div>
      </PreviewStage>
    );
  },

  sticky: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Sticky - закреплённый заголовок при прокрутке', 'Sticky — Pinned Header in Scroll Viewport')}
        description={tr(
          'Прокрутите область ниже - панель заголовка остаётся закреплённой.',
          'Scroll the area below — the header bar stays pinned.'
        )}
        viewport={viewport}
        code={`<Sticky offset={0}>Pinned Status Header</Sticky>`}
      >
        <div style={{ height: 170, overflowY: 'auto', border: '1px solid var(--swk-border-default)', background: 'var(--swk-bg-surface)' }}>
          <Sticky offset={0}>
            <div style={{ padding: '8px 12px', background: 'var(--swk-primary)', color: 'var(--swk-text-on-accent)', fontWeight: 600, fontSize: 12.5 }}>
              {tr('Закреплённый заголовок консоли · Телеметрия сектора', 'Sticky Console Header · Sector Telemetry')}
            </div>
          </Sticky>
          <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} style={{ padding: 8, border: '1px solid var(--swk-border-subtle)', fontSize: 12.5 }}>
                {tr(`Строка телеметрии #${i + 1} · Показания в норме`, `Telemetry Row #${i + 1} · Nominal reading`)}
              </div>
            ))}
          </div>
        </div>
      </PreviewStage>
    );
  },

  visibility: ({ viewport }) => {
    const { tr } = useLocale();
    const [hidden, setHidden] = useState(false);
    return (
      <PreviewStage
        title={tr('Visibility - условная видимость и показ при наведении', 'Visibility — Conditional & Hover Reveal')}
        viewport={viewport}
        code={`<Visibility mode="${hidden ? 'hidden' : 'visible'}">Controlled element</Visibility>
<Visibility mode="hover-reveal">Hover to reveal</Visibility>`}
      >
        <div className="docs-col-stack">
          <div className="docs-row-wrap">
            <Button size="small" onClick={() => setHidden((h) => !h)}>
              {hidden ? tr('Показать панель', 'Show Panel') : tr('Скрыть панель', 'Hide Panel')}
            </Button>
            <Visibility mode={hidden ? 'hidden' : 'visible'}>
              <Label variant="success">{tr('Видимый элемент', 'Visible Element')}</Label>
            </Visibility>
          </div>
          <Visibility mode="hover-reveal">
            <Tile variant="default" size="small">
              {tr(
                'Наведите курсор на эту панель, чтобы проявить полную непрозрачность (режим hover-reveal).',
                'Hover over this panel to reveal full opacity (hover-reveal mode).'
              )}
            </Tile>
          </Visibility>
        </div>
      </PreviewStage>
    );
  },

  utility: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr(
          'Utility - базовая, приподнятая и прокручиваемая панель',
          'Utility — Panel, Elevated & Scrollable Box'
        )}
        viewport={viewport}
        code={`<UtilityPanel elevated bordered>Elevated Panel</UtilityPanel>
<UtilityPanel scrollable bordered>Scrollable Container</UtilityPanel>`}
      >
        <Grid cols={2} gap="medium">
          <UtilityPanel elevated bordered>
            <strong>{tr('Приподнятая утилитарная панель', 'Elevated Utility Panel')}</strong>
            <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--swk-text-secondary)' }}>
              {tr(
                'Чистая обёрточная поверхность с тонкой границей 1px и внешней тенью.',
                'Clean wrapper surface with a crisp 1px border and outer elevation shadow.'
              )}
            </p>
          </UtilityPanel>
          <UtilityPanel scrollable bordered>
            <strong>{tr('Прокручиваемый утилитарный блок', 'Scrollable Utility Box')}</strong>
            {Array.from({ length: 7 }, (_, i) => (
              <div key={i} style={{ paddingTop: 6, fontSize: 12 }}>
                {tr(`Строка журнала #${i + 1}`, `Log line #${i + 1}`)}
              </div>
            ))}
          </UtilityPanel>
        </Grid>
      </PreviewStage>
    );
  },

  inverse: ({ viewport }) => {
    const { tr } = useLocale();
    return (
      <PreviewStage
        title={tr('Inverse - область с инверсией контраста', 'Inverse — Contrast-Inverted Scope')}
        description={tr(
          'Позволяет вложить светлый или тёмный изолированный блок внутрь противоположной темы.',
          'Lets you embed an isolated light or dark block inside the opposite theme.'
        )}
        viewport={viewport}
        code={`<Inverse mode="light">
  <Button variant="primary">Primary on Light</Button>
  <Button variant="default">Default on Light</Button>
</Inverse>`}
      >
        <Inverse mode="light">
          <div className="docs-row-wrap">
            <Button variant="primary" icon="bolt">
              {tr('Основная на светлом', 'Primary on Light')}
            </Button>
            <Button variant="secondary">{tr('Вторичная', 'Secondary')}</Button>
            <Button variant="default">{tr('Обычная', 'Default')}</Button>
            <Button variant="danger">{tr('Опасность', 'Danger')}</Button>
          </div>
        </Inverse>
      </PreviewStage>
    );
  },

  print: ({ viewport }) => {
    const { tr } = useLocale();
    const [simPrint, setSimPrint] = useState(false);
    return (
      <PreviewStage
        title={tr('Print - симуляция видимости для печати', 'Print — Print Media Visibility Simulation')}
        description={tr(
          'Веб-утилита управления видимостью при печати с интерактивной симуляцией режима печати.',
          'Web utility for controlling print visibility with an interactive print-mode simulation.'
        )}
        viewport={viewport}
        code={`<Print mode="screen-only">Hidden in print</Print>
<Print mode="print-only">Visible only when printing</Print>`}
      >
        <div className="docs-col-stack">
          <div>
            <Button size="small" icon="print" selected={simPrint} onClick={() => setSimPrint((v) => !v)}>
              {simPrint
                ? tr('Выйти из режима печати', 'Exit Print Simulation')
                : tr('Симулировать режим печати', 'Simulate Print Mode')}
            </Button>
          </div>
          <Print mode="screen-only" simulatePrint={simPrint}>
            <Tile variant="default" size="small">
              {tr(
                'Интерактивная панель только для экрана (скрывается при печати)',
                'Screen-only interactive toolbar (hidden when printing)'
              )}
            </Tile>
          </Print>
          <Print mode="print-only" simulatePrint={simPrint}>
            <Tile variant="primary" size="small">
              {tr(
                'Сводный заголовок манифеста только для печати (показывается только при печати)',
                'Print-only manifest summary header (visible only when printing)'
              )}
            </Tile>
          </Print>
        </div>
      </PreviewStage>
    );
  },
};
