import { BUTTON_SPEC } from './button.spec';
import { COMPONENT_CATALOG } from './catalog';
import type { ComponentSpec, PropSpec, StateSpec } from './types';

function toPascal(id: string): string {
  return id
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

const p = (
  name: string,
  type: string,
  defaultValue: string,
  description: string,
  sboxParamType: string
): PropSpec => ({ name, type, defaultValue, description, sboxParamType });

// Complete per-component API metadata for all 80 non-Button components (Button is in button.spec.ts -> 81/81 total).
const COMPONENT_META_OVERRIDES: Record<
  string,
  Partial<Pick<ComponentSpec, 'properties' | 'events' | 'states' | 'variants' | 'layoutRules' | 'tokens'>>
> = {
  // === ACTIONS ===
  close: {
    properties: [
      p('size', "'small' | 'medium' | 'large'", "'medium'", 'Размер кнопки закрытия (22/28/34px).', 'SwkControlSize'),
      p('disabled', 'boolean', 'false', 'Отключает взаимодействие.', 'bool'),
      p('ariaLabel', 'string', "'Close'", 'Подпись доступности.', 'string'),
    ],
    events: [{ name: 'onClick', payload: '(event: MouseEvent) => void', description: 'Вызывается при закрытии элемента.', sboxCallback: 'Action? OnClick' }],
  },
  link: {
    properties: [
      p('href', 'string', "'#'", 'Целевой URL или идентификатор перехода.', 'string'),
      p('variant', "'default' | 'muted' | 'heading' | 'text' | 'reset'", "'default'", 'Визуальный стиль ссылки.', 'SwkLinkVariant'),
      p('external', 'boolean', 'false', 'Показывает иконку внешнего перехода open_in_new.', 'bool'),
    ],
  },
  toggle: {
    properties: [
      p('defaultOpen', 'boolean', 'false', 'Начальное состояние открытости.', 'bool'),
      p('mode', "'click' | 'hover'", "'click'", 'Способ переключения целевой панели.', 'SwkTriggerMode'),
      p('trigger', '(ctx: { open: boolean; toggle: () => void }) => ReactNode', 'required', 'Элемент-триггер переключения.', 'RenderFragment<ToggleCtx>'),
    ],
    events: [{ name: 'onOpenChange', payload: '(open: boolean) => void', description: 'Изменение состояния видимости.', sboxCallback: 'Action<bool>? OnOpenChange' }],
  },
  totop: {
    properties: [
      p('targetSelector', 'string?', 'undefined', 'CSS-селектор скроллируемого контейнера (или window).', 'Panel? Target'),
      p('label', 'string?', 'undefined', 'Опциональная текстовая подпись рядом со стрелкой.', 'string?'),
    ],
    events: [{ name: 'onClick', payload: '() => void', description: 'Плавный скролл к началу контейнера.', sboxCallback: 'Action? OnScrollTop' }],
  },

  // === FORMS & INPUT ===
  form: {
    properties: [
      p('layout', "'stacked' | 'horizontal'", "'stacked'", 'Раскладка подписи и поля в FormField.', 'SwkFormLayout'),
      p('state', "'default' | 'success' | 'danger'", "'default'", 'Состояние валидации для Input, Textarea и Select.', 'SwkValidationState'),
      p('variant', "'primary' | 'positive' | 'warning' | 'danger'", "'positive'", 'Цветовая роль SS14 слайдера Range.', 'SwkStatusVariant'),
      p('disabled', 'boolean', 'false', 'Блокирует редактирование контролов формы.', 'bool'),
    ],
    events: [{ name: 'onChange', payload: '(value: string | number | boolean) => void', description: 'Обновление значения поля, чекбокса, селекта или слайдера.', sboxCallback: 'Action<T>? ValueChanged' }],
  },
  search: {
    properties: [
      p('value', 'string?', 'undefined', 'Текущая строка поискового запроса.', 'string'),
      p('variant', "'default' | 'large' | 'navbar'", "'default'", 'Масштаб и стиль поисковой строки UIkit.', 'SwkSearchVariant'),
      p('placeholder', 'string', "'Search...'", 'Подсказка при пустом вводе.', 'string'),
    ],
    events: [{ name: 'onChange', payload: '(value: string) => void', description: 'Изменение поискового запроса и сброс кнопкой очистки.', sboxCallback: 'Action<string>? OnQueryChange' }],
  },
  upload: {
    properties: [
      p('accept', 'string?', 'undefined', 'Разрешённые MIME-типы и расширения файлов.', 'string?'),
      p('multiple', 'boolean', 'true', 'Разрешает выбор нескольких файлов.', 'bool'),
      p('disabled', 'boolean', 'false', 'Блокирует перетаскивание и выбор файлов.', 'bool'),
    ],
    events: [{ name: 'onFilesSelected', payload: '(files: File[]) => void', description: 'Передаёт выбранные или перетащенные файлы.', sboxCallback: 'Action<List<string>>? OnFilesSelected' }],
  },

  // === NAVIGATION ===
  breadcrumb: {
    properties: [
      p('items', 'BreadcrumbItem[]', '[]', 'Цепочка элементов пути (id, label, icon, disabled).', 'List<SwkBreadcrumbItem>'),
      p('separator', "'chevron' | 'slash'", "'chevron'", 'Вид разделителя между шагами пути.', 'SwkBreadcrumbSeparator'),
    ],
    events: [{ name: 'onSelect', payload: '(id: string) => void', description: 'Переход по выбранному сегменту пути.', sboxCallback: 'Action<string>? OnSelect' }],
  },
  dotnav: {
    properties: [
      p('count', 'number', 'required', 'Количество точек-индикаторов.', 'int'),
      p('activeIndex', 'number', '0', 'Индекс активного элемента.', 'int'),
      p('orientation', "'horizontal' | 'vertical'", "'horizontal'", 'Направление ряда точек.', 'SwkOrientation'),
      p('variant', "'circle' | 'diamond' | 'bar'", "'circle'", 'Геометрия маркера (точка, ромб, полоска).', 'SwkDotVariant'),
    ],
    events: [{ name: 'onChange', payload: '(index: number) => void', description: 'Выбор индекса слайда или страницы.', sboxCallback: 'Action<int>? OnChange' }],
  },
  dropnav: {
    properties: [
      p('menus', 'DropnavMenu[]', '[]', 'Элементы панели, одиночные и многоколоночные подменю.', 'List<SwkDropnavMenu>'),
      p('mode', "'click, hover' | 'click' | 'hover'", "'click, hover'", 'Режим открытия меню (клик фиксирует панель, hover держит задержку delayHide).', 'SwkDropMode'),
      p('variant', "'bar' | 'subnav' | 'subnav-pill' | 'tab'", "'bar'", 'Стиль навигационной полосы (панель, subnav, пилюли, вкладки).', 'SwkDropnavVariant'),
      p('align', "'left' | 'center' | 'right'", "'left'", 'Горизонтальное выравнивание панели и выпадающих меню.', 'SwkAlign'),
      p('dropbar', 'boolean', 'false', 'Раскрывает меню как полноширинную секцию Dropbar под навигацией.', 'bool'),
      p('stretch', 'boolean', 'false', 'Растягивает выпадающую панель на всю ширину контейнера.', 'bool'),
      p('parentIcon', 'boolean', 'true', 'Отображает вращающуюся стрелку родительского пункта.', 'bool'),
      p('delayHide', 'number', '420', 'Задержка скрытия (мс) в режиме hover при уходе курсора.', 'int'),
    ],
    events: [{ name: 'onSelect', payload: '(menuId: string, itemId: string) => void', description: 'Выбор пункта верхнего уровня или вложенного меню.', sboxCallback: 'Action<string, string>? OnSelect' }],
  },
  iconnav: {
    properties: [
      p('items', 'IconnavItem[]', '[]', 'Список кнопок с иконкой Material Sharp, подписью и опциональным badge.', 'List<SwkIconnavItem>'),
      p('activeId', 'string?', 'undefined', 'Идентификатор активной кнопки.', 'string?'),
      p('orientation', "'horizontal' | 'vertical'", "'horizontal'", 'Горизонтальная или вертикальная панель.', 'SwkOrientation'),
      p('variant', "'attached' | 'spaced'", "'attached'", 'Сцепленная полоса со скосом внешних углов или раздельные кнопки.', 'SwkIconnavVariant'),
      p('shape', "'chamfer' | 'square'", "'chamfer'", 'Скошенные 45° углы SS14 или строгие прямоугольники.', 'SwkShape'),
      p('size', "'small' | 'medium' | 'large'", "'medium'", 'Габарит кнопки (26 / 32 / 40px).', 'SwkControlSize'),
    ],
    events: [{ name: 'onSelect', payload: '(id: string) => void', description: 'Нажатие на кнопку панели.', sboxCallback: 'Action<string>? OnSelect' }],
  },
  nav: {
    properties: [
      p('items', 'NavItem[]', '[]', 'Пункты, заголовки, разделители, подписи subtitle и вложенные ветки.', 'List<SwkNavItem>'),
      p('variant', "'default' | 'primary' | 'secondary'", "'default'", 'Визуальный стиль UIkit Nav.', 'SwkNavVariant'),
      p('size', "'default' | 'medium' | 'large'", "'default'", 'Масштаб типографики для primary nav.', 'SwkNavSize'),
      p('divider', 'boolean', 'false', 'Добавляет горизонтальные разделители между пунктами.', 'bool'),
      p('center', 'boolean', 'false', 'Центрирует текст и вложенные элементы.', 'bool'),
      p('multiple', 'boolean', 'true', 'Разрешает одновременно открывать несколько веток.', 'bool'),
    ],
    events: [{ name: 'onSelect', payload: '(id: string) => void', description: 'Выбор пункта вертикального меню.', sboxCallback: 'Action<string>? OnSelect' }],
  },
  navbar: {
    properties: [
      p('brand', 'string', "'NT-OS'", 'Название бренда или консоли.', 'string'),
      p('items', 'NavbarItem[]', '[]', 'Пункты верхней панели с поддержкой subtitle и dropdownItems.', 'List<SwkNavbarItem>'),
      p('variant', "'default' | 'transparent' | 'primary'", "'default'", 'Стиль фона верхней панели.', 'SwkNavbarVariant'),
      p('centeredBrand', 'boolean', 'false', 'Размещает заголовок бренда по центру панели.', 'bool'),
      p('rightSlot', 'ReactNode?', 'undefined', 'Правая зона действий и статусов.', 'RenderFragment? RightSlot'),
    ],
    events: [{ name: 'onSelect', payload: '(id: string) => void', description: 'Выбор раздела или пункта выпадающего меню.', sboxCallback: 'Action<string>? OnSelect' }],
  },
  pagination: {
    properties: [
      p('current', 'number', '1', 'Текущая активная страница.', 'int'),
      p('total', 'number', 'required', 'Общее число страниц (автоматическое сокращение через …).', 'int'),
      p('variant', "'default' | 'attached' | 'prev-next'", "'default'", 'Раздельные кнопки, сцепленная полоса SS14 или пара Previous/Next.', 'SwkPaginationVariant'),
      p('shape', "'chamfer' | 'square'", "'chamfer'", 'Скошенные 45° внешние углы или прямоугольный режим.', 'SwkShape'),
      p('align', "'left' | 'center' | 'right'", "'left'", 'Выравнивание блока пагинации.', 'SwkAlign'),
    ],
    events: [{ name: 'onChange', payload: '(page: number) => void', description: 'Переход на выбранную страницу.', sboxCallback: 'Action<int>? OnPageChange' }],
  },
  slidenav: {
    properties: [
      p('direction', "'prev' | 'next'", 'required', 'Направление (prev скашивает нижний левый угол, next - верхний правый).', 'SwkSlideDirection'),
      p('size', "'small' | 'default' | 'large'", "'default'", 'Размер кнопки (26 / 34 / 44px).', 'SwkControlSize'),
      p('variant', "'default' | 'primary' | 'ghost'", "'default'", 'Цветовой стиль кнопки.', 'SwkButtonVariant'),
      p('shape', "'chamfer' | 'square'", "'chamfer'", 'Скошенный угол SS14 или прямоугольник.', 'SwkShape'),
      p('disabled', 'boolean', 'false', 'Блокирует перелистывание на границе списка.', 'bool'),
    ],
    events: [{ name: 'onClick', payload: '() => void', description: 'Переход к предыдущему или следующему слайду.', sboxCallback: 'Action? OnClick' }],
  },
  subnav: {
    properties: [
      p('items', 'SubnavItem[]', '[]', 'Список вкладок вторичной навигации.', 'List<SwkSubnavItem>'),
      p('activeId', 'string', 'required', 'Активный пункт.', 'string'),
      p('variant', "'default' | 'divider' | 'pill'", "'default'", 'Базовый, с разделителями или акцентные пилюли.', 'SwkSubnavVariant'),
      p('shape', "'chamfer' | 'square'", "'chamfer'", 'Геометрия пилюль (скосы SS14 или прямоугольник).', 'SwkShape'),
      p('align', "'left' | 'center' | 'right'", "'left'", 'Выравнивание списка.', 'SwkAlign'),
    ],
    events: [{ name: 'onSelect', payload: '(id: string) => void', description: 'Переключение активного фильтра.', sboxCallback: 'Action<string>? OnSelect' }],
  },
  switcher: {
    properties: [
      p('panels', 'SwitcherPanel[]', '[]', 'Набор панелей с заголовком, иконкой и контентом.', 'List<SwkSwitcherPanel>'),
      p('triggerStyle', "'pill' | 'subnav' | 'tab'", "'pill'", 'Стиль переключателя (Subnav Pill, Divider или Tab).', 'SwkSwitcherTrigger'),
      p('activeId', 'string?', 'undefined', 'Управляемый идентификатор активной панели.', 'string?'),
    ],
    events: [{ name: 'onChange', payload: '(id: string) => void', description: 'Смена отображаемой панели.', sboxCallback: 'Action<string>? OnChange' }],
  },
  tab: {
    properties: [
      p('items', 'TabItem[]', '[]', 'Набор вкладок (id, label, icon, badge, disabled, content).', 'List<SwkTabItem>'),
      p('position', "'top' | 'bottom' | 'left' | 'right'", "'top'", 'Сторона размещения полосы вкладок.', 'SwkTabPosition'),
      p('align', "'left' | 'center' | 'right' | 'justify'", "'left'", 'Выравнивание или растягивание вкладок.', 'SwkTabAlign'),
      p('variant', "'underline' | 'chamfer'", "'underline'", 'Подчёркнутые вкладки или скошенные закладки SS14.', 'SwkTabVariant'),
    ],
    events: [{ name: 'onChange', payload: '(id: string) => void', description: 'Выбор активной вкладки (поддерживает стрелки, Home/End).', sboxCallback: 'Action<string>? OnChange' }],
  },
  thumbnav: {
    properties: [
      p('items', 'ThumbnavItem[]', '[]', 'Список карточек-миниатюр.', 'List<SwkThumbItem>'),
      p('activeId', 'string', 'required', 'Активная миниатюра.', 'string'),
      p('orientation', "'horizontal' | 'vertical'", "'horizontal'", 'Расположение ленты миниатюр.', 'SwkOrientation'),
      p('shape', "'chamfer' | 'square'", "'chamfer'", 'Скошенные 45° углы SS14 или прямоугольник.', 'SwkShape'),
    ],
    events: [{ name: 'onSelect', payload: '(id: string) => void', description: 'Выбор миниатюры.', sboxCallback: 'Action<string>? OnSelect' }],
  },

  // === LAYOUT & CONTAINERS ===
  align: {
    properties: [
      p('side', "'left' | 'center' | 'right'", "'left'", 'Горизонтальное выравнивание содержимого.', 'SwkAlign'),
    ],
  },
  card: {
    properties: [
      p('variant', "'default' | 'primary' | 'secondary' | 'elevated'", "'default'", 'Тон поверхности карточки.', 'SwkCardVariant'),
      p('size', "'small' | 'medium' | 'large'", "'medium'", 'Плотность внутренних отступов.', 'SwkControlSize'),
      p('shape', "'square' | 'chamfer'", "'square'", 'Прямоугольная панель или скошенный контур SS14.', 'SwkShape'),
      p('hover', 'boolean', 'false', 'Подсветка рамки и внешняя тень при наведении.', 'bool'),
      p('title', 'string?', 'undefined', 'Заголовок шапки карточки.', 'string?'),
      p('badge', 'ReactNode?', 'undefined', 'Слот бейджа/метки в шапке.', 'RenderFragment? Badge'),
      p('footer', 'ReactNode?', 'undefined', 'Нижняя панель действий карточки.', 'RenderFragment? Footer'),
    ],
  },
  column: {
    properties: [
      p('count', '2 | 3 | 4', '2', 'Количество текстовых колонок.', 'int'),
      p('divider', 'boolean', 'true', 'Рисует вертикальные линии между колонками.', 'bool'),
    ],
  },
  container: {
    properties: [
      p('size', "'xsmall' | 'small' | 'medium' | 'large' | 'expand'", "'medium'", 'Ограничение максимальной ширины (520 / 720 / 960 / 1200 / none).', 'SwkContainerSize'),
    ],
  },
  divider: {
    properties: [
      p('variant', "'default' | 'small' | 'icon' | 'vertical'", "'default'", 'Тип разделителя (полный, короткий, с иконкой/подписью, вертикальный).', 'SwkDividerVariant'),
      p('icon', 'SwkIconName', "'bolt'", 'Иконка для варианта icon.', 'string'),
      p('label', 'string?', 'undefined', 'Центральная текстовая метка.', 'string?'),
    ],
  },
  flex: {
    properties: [
      p('direction', "'row' | 'column' | 'row-reverse' | 'column-reverse'", "'row'", 'Направление главной оси (1:1 с S&box Yoga flex-direction).', 'SwkFlexDirection'),
      p('align', "'start' | 'center' | 'end' | 'stretch' | 'baseline'", "'center'", 'Выравнивание по поперечной оси.', 'SwkFlexAlign'),
      p('justify', "'start' | 'center' | 'end' | 'between' | 'around'", "'start'", 'Распределение вдоль главной оси.', 'SwkFlexJustify'),
      p('wrap', 'boolean', 'false', 'Перенос элементов на следующую строку.', 'bool'),
      p('gap', "'0' | 'xs' | 'sm' | 'md' | 'lg'", "'sm'", 'Токен-интервал между элементами.', 'SwkSpacingToken'),
    ],
  },
  grid: {
    properties: [
      p('cols', '1 | 2 | 3 | 4', '3', 'Число колонок адаптивной сетки.', 'int'),
      p('gap', "'collapse' | 'small' | 'medium' | 'large'", "'medium'", 'Отступ ячеек (collapse стыкует 1px швы и скашивает только внешние углы).', 'SwkGridGap'),
      p('shape', "'chamfer' | 'square'", "'chamfer'", 'Автоматические фаски SS14 на внешних углах (collapse) или каждой ячейке (gapped).', 'SwkShape'),
      p('divider', 'boolean', 'false', 'Вертикальные разделители между колонками.', 'bool'),
      p('match', 'boolean', 'false', 'Выравнивает высоту карточек в строке.', 'bool'),
    ],
  },
  height: {
    properties: [
      p('size', "'small' | 'medium' | 'large' | 'full'", "'small'", 'Фиксированная высота (110 / 180 / 260px / 100%).', 'SwkHeightSize'),
      p('scrollable', 'boolean', 'false', 'Включает вертикальную прокрутку при переполнении.', 'bool'),
    ],
  },
  margin: {
    properties: [
      p('size', "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'", "'md'", 'Шаг внешней шкалы отступов.', 'SwkSpacingToken'),
      p('side', "'all' | 'top' | 'bottom' | 'horizontal' | 'vertical'", "'all'", 'Целевые стороны отступа.', 'SwkBoxSide'),
    ],
  },
  padding: {
    properties: [
      p('size', "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'", "'md'", 'Шаг внутренней шкалы отступов.', 'SwkSpacingToken'),
    ],
  },
  position: {
    properties: [
      p('anchor', "'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'cover'", "'top-right'", 'Точка привязки внутри относительного контейнера.', 'SwkPositionAnchor'),
      p('inset', "'none' | 'small' | 'medium'", "'small'", 'Внутренний отступ от края контейнера (0 / 8 / 16px).', 'SwkSpacingToken'),
    ],
  },
  section: {
    properties: [
      p('variant', "'default' | 'muted' | 'primary' | 'secondary'", "'default'", 'Фоновый слой секции из палитры SS14.', 'SwkSurfaceVariant'),
      p('size', "'xsmall' | 'small' | 'medium' | 'large'", "'medium'", 'Вертикальный ритм внутренних отступов.', 'SwkSectionSize'),
    ],
  },
  sticky: {
    properties: [
      p('offset', 'number', '0', 'Верхний отступ закрепления в пикселях.', 'float'),
    ],
  },
  tile: {
    properties: [
      p('variant', "'default' | 'muted' | 'primary' | 'secondary'", "'default'", 'Тон плитки из палитры SS14.', 'SwkSurfaceVariant'),
      p('size', "'small' | 'medium' | 'large'", "'medium'", 'Размер внутренних отступов плитки.', 'SwkControlSize'),
      p('shape', "'chamfer' | 'square'", "'chamfer'", 'Скошенные 45° углы SS14 (автоматически адаптируются внутри Grid collapse).', 'SwkShape'),
    ],
  },
  width: {
    properties: [
      p('fraction', "'1-1' | '1-2' | '1-3' | '2-3' | '1-4' | '3-4' | 'auto' | 'expand'", "'1-1'", 'Доля ширины контейнера.', 'SwkWidthFraction'),
    ],
  },

  // === DATA DISPLAY & TYPOGRAPHY ===
  accordion: {
    properties: [
      p('items', 'AccordionItem[]', '[]', 'Секции аккордеона (id, title, meta, icon, content).', 'List<SwkAccordionItem>'),
      p('multiple', 'boolean', 'false', 'Разрешает держать открытыми сразу несколько секций.', 'bool'),
      p('collapsible', 'boolean', 'true', 'Если false, последняя открытая секция остаётся раскрытой.', 'bool'),
      p('variant', "'default' | 'separated'", "'default'", 'Единый блок с разделителями или отдельные карточки.', 'SwkAccordionVariant'),
      p('defaultOpenIds', 'string[]', '[]', 'Идентификаторы изначально раскрытых секций.', 'List<string>'),
    ],
    events: [{ name: 'toggle', payload: '(id: string) => void', description: 'Раскрытие или сворачивание секции.', sboxCallback: 'Action<string>? OnToggle' }],
  },
  article: {
    properties: [
      p('title', 'string', 'required', 'Заголовок документа или рапорта.', 'string'),
      p('meta', 'string?', 'undefined', 'Строка метаданных (автор, время, отдел).', 'string?'),
      p('lead', 'string?', 'undefined', 'Вводный абзац повышенной читаемости.', 'string?'),
      p('footer', 'ReactNode?', 'undefined', 'Нижняя полоса меток, бейджей и ссылок.', 'RenderFragment? Footer'),
    ],
  },
  badge: {
    properties: [
      p('variant', "'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'highlight'", "'primary'", 'Цветовая роль счётчика из палитры SS14.', 'SwkStatusVariant'),
      p('shape', "'chamfer' | 'square' | 'pill'", "'chamfer'", 'Скошенные 45° углы SS14 (по умолчанию), прямоугольник или капсула.', 'SwkBadgeShape'),
      p('size', "'small' | 'medium' | 'large'", "'medium'", 'Размер счётчика (18 / 22 / 26px).', 'SwkControlSize'),
      p('outline', 'boolean', 'false', 'Полупрозрачный контурный стиль.', 'bool'),
      p('icon', 'SwkIconName?', 'undefined', 'Опциональная рубленая иконка слева.', 'string?'),
    ],
  },
  base: {
    properties: [
      p('children', 'ReactNode', 'required', 'HTML/разметка абзацев, kbd, code, mark, blockquote и pre.', 'RenderFragment ChildContent'),
    ],
  },
  comment: {
    properties: [
      p('author', 'string', 'required', 'Имя автора или роль члена экипажа.', 'string'),
      p('meta', 'string?', 'undefined', 'Метка времени и канала связи.', 'string?'),
      p('avatarIcon', 'SwkIconName', "'person'", 'Иконка аватара.', 'string'),
      p('primary', 'boolean', 'false', 'Выделяет приоритетное сообщение рамкой и фоном.', 'bool'),
      p('actions', 'ReactNode?', 'undefined', 'Слот тегов или кнопок в шапке комментария.', 'RenderFragment? Actions'),
      p('replies', 'ReactNode?', 'undefined', 'Вложенная ветка ответов.', 'RenderFragment? Replies'),
    ],
  },
  countdown: {
    properties: [
      p('initialSeconds', 'number', '9425', 'Начальное время отсчёта в секундах.', 'int'),
      p('running', 'boolean', 'true', 'Запуск или пауза таймера.', 'bool'),
      p('showDays', 'boolean', 'true', 'Отображать ли ячейку дней.', 'bool'),
      p('separator', 'string', "':'", 'Разделитель между ячейками времени.', 'string'),
      p('shape', "'chamfer' | 'square'", "'chamfer'", 'Геометрия ячеек цифр.', 'SwkShape'),
    ],
  },
  'description-list': {
    properties: [
      p('items', 'DescriptionListItem[]', '[]', 'Пары term / description для телеметрии и спецификаций.', 'List<SwkDescriptionItem>'),
      p('divider', 'boolean', 'true', 'Горизонтальные разделители строк.', 'bool'),
      p('horizontal', 'boolean', 'false', 'Табличное расположение ключа слева и значения справа.', 'bool'),
    ],
  },
  filter: {
    properties: [
      p('items', 'FilterItem[]', '[]', 'Набор карточек с категориями и приоритетами.', 'List<SwkFilterItem>'),
      p('categories', 'string[]', '[]', 'Список фильтруемых категорий.', 'List<string>'),
    ],
  },
  heading: {
    properties: [
      p('as', "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'", "'h2'", 'Семантический тег заголовка.', 'string'),
      p('size', "'small' | 'medium' | 'large' | 'xlarge'", "'medium'", 'Типографический масштаб.', 'SwkHeadingSize'),
      p('modifier', "'none' | 'divider' | 'bullet' | 'line'", "'none'", 'Декоративный модификатор UIkit.', 'SwkHeadingModifier'),
      p('align', "'left' | 'center' | 'right'", "'left'", 'Горизонтальное выравнивание.', 'SwkAlign'),
    ],
  },
  label: {
    properties: [
      p('variant', "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'highlight'", "'default'", 'Семантический статус-бейдж SS14.', 'SwkLabelVariant'),
      p('shape', "'square' | 'chamfer'", "'square'", 'Прямоугольный или скошенный SS14 контур.', 'SwkShape'),
      p('size', "'small' | 'medium'", "'medium'", 'Высота метки (19 / 22px).', 'SwkControlSize'),
      p('icon', 'SwkIconName?', 'undefined', 'Опциональная рубленая иконка слева.', 'string?'),
    ],
  },
  leader: {
    properties: [
      p('label', 'ReactNode', 'required', 'Левая подпись позиции.', 'RenderFragment Label'),
      p('value', 'ReactNode', 'required', 'Правое числовое значение или цена.', 'RenderFragment Value'),
    ],
  },
  list: {
    properties: [
      p('items', 'ReactNode[]', '[]', 'Элементы списка.', 'List<RenderFragment>'),
      p('marker', "'none' | 'disc' | 'square' | 'decimal' | 'hyphen'", "'disc'", 'Стиль маркера пунктов.', 'SwkListMarker'),
      p('divider', 'boolean', 'false', 'Разделители между строками.', 'bool'),
      p('striped', 'boolean', 'false', 'Чередование фона строк.', 'bool'),
      p('size', "'collapse' | 'default' | 'large'", "'default'", 'Плотность вертикальных отступов.', 'SwkControlSize'),
      p('tone', "'default' | 'muted' | 'primary' | 'secondary'", "'default'", 'Цветовая тональность маркеров.', 'SwkSurfaceVariant'),
    ],
  },
  sortable: {
    properties: [
      p('items', 'SortableItem[]', '[]', 'Список перетаскиваемых элементов (id, label, meta).', 'List<SwkSortableItem>'),
    ],
    events: [{ name: 'onChange', payload: '(next: SortableItem[]) => void', description: 'Вызывается после перестановки мышью или кнопками вверх/вниз.', sboxCallback: 'Action<List<SwkSortableItem>>? OnReorder' }],
  },
  table: {
    properties: [
      p('columns', 'TableColumn<T>[]', '[]', 'Определение колонок, выравнивания и сортировки.', 'List<SwkTableColumn>'),
      p('rows', 'T[]', '[]', 'Массив строк данных.', 'List<T>'),
      p('striped', 'boolean', 'true', 'Чередование фона строк.', 'bool'),
      p('hover', 'boolean', 'true', 'Подсветка строки при наведении.', 'bool'),
      p('compact', 'boolean', 'false', 'Плотный режим TGUI для больших таблиц.', 'bool'),
      p('selectable', 'boolean', 'false', 'Выделение активной строки по клику.', 'bool'),
    ],
    events: [{ name: 'onSelectRow', payload: '(row: T) => void', description: 'Клик по строке таблицы.', sboxCallback: 'Action<T>? OnRowSelect' }],
  },
  text: {
    properties: [
      p('variant', "'default' | 'lead' | 'meta' | 'muted' | 'emphasis' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'", "'default'", 'Семантический цвет и стиль текста.', 'SwkTextVariant'),
      p('size', "'small' | 'default' | 'large'", "'default'", 'Размер шрифта.', 'SwkControlSize'),
      p('mono', 'boolean', 'false', 'Моноширинное начертание для телеметрии.', 'bool'),
      p('uppercase', 'boolean', 'false', 'Верхний регистр с трекингом.', 'bool'),
      p('truncate', 'boolean', 'false', 'Обрезка длинной строки с многоточием.', 'bool'),
    ],
  },

  // === FEEDBACK & STATUS ===
  alert: {
    properties: [
      p('variant', "'default' | 'primary' | 'success' | 'warning' | 'danger'", "'default'", 'Семантический тип уведомления из палитры SS14.', 'SwkStatusVariant'),
      p('title', 'string?', 'undefined', 'Заголовок сообщения.', 'string?'),
      p('icon', 'SwkIconName?', 'auto', 'Иконка Material Symbols Sharp.', 'string?'),
      p('closable', 'boolean', 'false', 'Добавляет кнопку закрытия Close.', 'bool'),
    ],
    events: [{ name: 'onClose', payload: '() => void', description: 'Событие закрытия баннера.', sboxCallback: 'Action? OnClose' }],
  },
  notification: {
    properties: [
      p('items', 'NotificationItem[]', '[]', 'Очередь активных уведомлений (id, title, message, variant).', 'List<SwkNotification>'),
      p('position', "'inline' | 'top-right' | 'top-left' | 'bottom-right' | 'bottom-center'", "'inline'", 'Якорь позиционирования стека тостов.', 'SwkNotifyPosition'),
    ],
    events: [{ name: 'onDismiss', payload: '(id: string) => void', description: 'Закрытие конкретного уведомления.', sboxCallback: 'Action<string>? OnDismiss' }],
  },
  placeholder: {
    properties: [
      p('icon', 'SwkIconName', "'layers'", 'Иконка пустого состояния.', 'string'),
      p('title', 'string?', 'undefined', 'Заголовок заглушки.', 'string?'),
      p('description', 'string?', 'undefined', 'Пояснительный текст.', 'string?'),
      p('action', 'ReactNode?', 'undefined', 'Кнопка первичного действия.', 'RenderFragment? Action'),
    ],
  },
  progress: {
    properties: [
      p('value', 'number', '0', 'Текущее значение шкалы.', 'float'),
      p('max', 'number', '100', 'Максимальное значение.', 'float'),
      p('variant', "'default' | 'primary' | 'success' | 'warning' | 'danger'", "'primary'", 'Семантический цвет индикатора.', 'SwkStatusVariant'),
      p('size', "'small' | 'medium' | 'large'", "'medium'", 'Высота полосы (7 / 11 / 16px).', 'SwkControlSize'),
      p('shape', "'chamfer' | 'square'", "'chamfer'", 'Скошенные края SS14 или прямоугольный трек.', 'SwkShape'),
      p('showValue', 'boolean', 'false', 'Выводит процент в моноширинном формате.', 'bool'),
    ],
  },
  spinner: {
    properties: [
      p('size', "'small' | 'medium' | 'large'", "'medium'", 'Диаметр индикатора (16 / 24 / 34px).', 'SwkControlSize'),
      p('label', 'string?', 'undefined', 'Текстовый статус рядом со спиннером.', 'string?'),
    ],
  },

  // === OVERLAYS & POPUPS ===
  drop: {
    properties: [
      p('trigger', 'ReactNode', 'required', 'Элемент-триггер, открывающий контейнер.', 'RenderFragment Trigger'),
      p('mode', "'click, hover' | 'click' | 'hover'", "'click, hover'", 'Режим открытия (клик фиксирует, hover использует мост и delayHide).', 'SwkDropMode'),
      p('position', 'SwkDropPosition (12 точек)', "'bottom-left'", 'Сторона и выравнивание относительно триггера.', 'SwkDropPosition'),
      p('width', "'default' | 'medium' | 'large'", "'default'", 'Минимальная ширина всплывающего блока (240 / 310 / 420px).', 'SwkDropWidth'),
      p('offset', 'number', '6', 'Зазор между триггером и панелью в пикселях.', 'float'),
      p('animation', "'fade' | 'slide-top' | 'scale-up'", "'fade'", 'Анимация появления контейнера.', 'SwkDropAnimation'),
      p('delayHide', 'number', '380', 'Задержка скрытия (мс) в hover-режиме.', 'int'),
    ],
  },
  dropbar: {
    properties: [
      p('open', 'boolean', 'false', 'Управляет видимостью полноширинной панели.', 'bool'),
      p('direction', "'top' | 'bottom' | 'left' | 'right'", "'top'", 'Сторона раскрытия и акцентной кромки.', 'SwkDirection'),
      p('size', "'default' | 'large'", "'default'", 'Стандартные или увеличенные внутренние отступы.', 'SwkControlSize'),
      p('title', 'string?', 'undefined', 'Заголовок шапки dropbar.', 'string?'),
    ],
    events: [{ name: 'onClose', payload: '() => void', description: 'Закрытие по кнопке Close или клавише Esc.', sboxCallback: 'Action? OnClose' }],
  },
  dropdown: {
    properties: [
      p('trigger', 'ReactNode', 'required', 'Кнопка или элемент открытия меню.', 'RenderFragment Trigger'),
      p('items', 'DropdownItem[]', '[]', 'Пункты меню, заголовки, разделители, shortcuts и danger-действия.', 'List<SwkMenuItem>'),
      p('columns', 'DropdownColumn[]?', 'undefined', 'Многоколоночная сетка разделов (UIkit uk-drop-grid).', 'List<SwkMenuColumn>?'),
      p('mode', "'click' | 'hover' | 'click, hover'", "'click'", 'Режим раскрытия (с hover-мостом и фиксацией клика).', 'SwkDropMode'),
      p('position', 'SwkDropPosition (12 точек)', "'bottom-left'", 'Позиция меню относительно триггера.', 'SwkDropPosition'),
      p('size', "'default' | 'large'", "'default'", 'Стандартная или увеличенная плотность отступов.', 'SwkControlSize'),
      p('animation', "'fade' | 'slide-top' | 'scale-up'", "'fade'", 'Анимация открытия меню.', 'SwkDropAnimation'),
    ],
    events: [{ name: 'onSelect', payload: '(id: string) => void', description: 'Выбор пункта меню.', sboxCallback: 'Action<string>? OnSelect' }],
  },
  lightbox: {
    properties: [
      p('slides', 'LightboxSlide[]', '[]', 'Коллекция слайдов (title, caption, accent, icon).', 'List<SwkLightboxSlide>'),
      p('openIndex', 'number | null', 'null', 'Индекс открытого слайда (null закрывает просмотр).', 'int?'),
    ],
    events: [{ name: 'onChangeIndex', payload: '(index: number | null) => void', description: 'Перелистывание стрелками или закрытие по Esc/фону.', sboxCallback: 'Action<int?>? OnIndexChange' }],
  },
  modal: {
    properties: [
      p('open', 'boolean', 'false', 'Управляет открытием диалога.', 'bool'),
      p('title', 'string?', 'undefined', 'Заголовок окна.', 'string?'),
      p('size', "'default' | 'large' | 'full'", "'default'", 'Ширина модального окна (500 / 760 / 100%).', 'SwkModalSize'),
      p('centered', 'boolean', 'true', 'Вертикальное центрирование в окне просмотра.', 'bool'),
      p('footer', 'ReactNode?', 'undefined', 'Зона кнопок подтверждения и отмены.', 'RenderFragment? Footer'),
    ],
    events: [{ name: 'onClose', payload: '() => void', description: 'Закрытие по кнопке, фону или клавише Esc.', sboxCallback: 'Action? OnClose' }],
  },
  offcanvas: {
    properties: [
      p('open', 'boolean', 'false', 'Открытие выдвижной панели.', 'bool'),
      p('side', "'left' | 'right'", "'right'", 'Сторона экрана для выдвижения.', 'SwkSide'),
      p('mode', "'slide' | 'overlay'", "'slide'", 'Режим отображения панели поверх интерфейса.', 'SwkOffcanvasMode'),
      p('title', 'string?', 'undefined', 'Заголовок шапки панели.', 'string?'),
    ],
    events: [{ name: 'onClose', payload: '() => void', description: 'Закрытие панели по фону, Close или Esc.', sboxCallback: 'Action? OnClose' }],
  },
  overlay: {
    properties: [
      p('variant', "'default' | 'primary' | 'dark'", "'dark'", 'Цвет и плотность подложки.', 'SwkOverlayVariant'),
      p('position', "'bottom' | 'top' | 'center' | 'cover'", "'bottom'", 'Область покрытия внутри контейнера.', 'SwkOverlayPosition'),
    ],
  },
  tooltip: {
    properties: [
      p('content', 'string', 'required', 'Текст всплывающей подсказки.', 'string'),
      p('position', "'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'right'", "'top'", 'Все 8 позиций UIkit с автоматическим удержанием в границах окна.', 'SwkTooltipPosition'),
      p('delay', 'number', '0', 'Задержка перед показом подсказки в миллисекундах.', 'int'),
      p('variant', "'default' | 'primary' | 'danger'", "'default'", 'Цветовое выделение подсказки.', 'SwkTooltipVariant'),
    ],
  },

  // === MEDIA & GRAPHICS ===
  background: {
    properties: [
      p('variant', "'default' | 'muted' | 'primary' | 'secondary' | 'grid'", "'grid'", 'Фоновая заливка или техническая сетка чертежа.', 'SwkBackgroundVariant'),
    ],
  },
  cover: {
    properties: [
      p('height', 'number', '180', 'Высота медиа-контейнера в пикселях.', 'float'),
      p('overlay', 'ReactNode?', 'undefined', 'Контент, накладываемый поверх медиа.', 'RenderFragment? Overlay'),
    ],
  },
  icon: {
    properties: [
      p('name', 'SwkIconName', 'required', 'Имя рубленой иконки Google Material Symbols Sharp.', 'string'),
      p('size', 'number', '16', 'Размер иконки в пикселях.', 'float'),
      p('filled', 'boolean', 'false', 'Переключает контурный (0) и залитый (1) глиф Material Sharp.', 'bool'),
      p('weight', '300 | 400 | 500 | 600', '400', 'Толщина штриха иконки.', 'int'),
    ],
  },
  image: {
    properties: [
      p('src', 'string?', 'undefined', 'URL изображения (при ошибке рендерится fallback-рамка).', 'string?'),
      p('alt', 'string', 'required', 'Альтернативное описание и подпись fallback.', 'string'),
      p('aspect', "'16-9' | '4-3' | '1-1'", "'16-9'", 'Пропорции рамки изображения.', 'SwkAspectRatio'),
      p('fit', "'cover' | 'contain'", "'cover'", 'Режим масштабирования изображения.', 'SwkObjectFit'),
      p('caption', 'string?', 'undefined', 'Подпись под изображением.', 'string?'),
    ],
  },
  marker: {
    properties: [
      p('xPercent', 'number', 'required', 'Координата X в процентах (0-100).', 'float'),
      p('yPercent', 'number', 'required', 'Координата Y в процентах (0-100).', 'float'),
      p('label', 'string', 'required', 'Подпись точки на карте.', 'string'),
      p('active', 'boolean', 'false', 'Выделяет активную точку цветом Highlight.', 'bool'),
    ],
    events: [{ name: 'onClick', payload: '() => void', description: 'Клик по маркеру на схеме.', sboxCallback: 'Action? OnSelect' }],
  },
  slider: {
    properties: [
      p('items', 'SliderCard[]', '[]', 'Карточки горизонтальной карусели.', 'List<SwkSliderCard>'),
    ],
  },
  slideshow: {
    properties: [
      p('slides', 'SlideshowSlide[]', '[]', 'Слайды с заголовком, описанием, иконкой и тоном.', 'List<SwkSlideshowSlide>'),
      p('autoplay', 'boolean', 'false', 'Автоматическое перелистывание каждые 3.2 сек.', 'bool'),
    ],
  },
  svg: {
    properties: [
      p('viewBox', 'string', "'0 0 24 24'", 'Координатная сетка SVG.', 'string'),
      p('width', 'number', '24', 'Ширина вектора в px.', 'float'),
      p('height', 'number', '24', 'Высота вектора в px.', 'float'),
      p('color', 'string', "'currentColor'", 'Цвет обводки, наследуемый от токенов.', 'Color'),
    ],
  },
  video: {
    properties: [
      p('src', 'string?', 'undefined', 'Источник MP4/WebM (без src работает интерактивная HUD-камера).', 'string?'),
      p('title', 'string', "'CAM-04 · ENGINEERING DECK'", 'Подпись камеры в верхнем HUD.', 'string'),
      p('autoplayMode', "'always' | 'inview' | 'hover' | 'manual'", "'always'", 'Режим автовоспроизведения UIkit (всегда, в зоне видимости, по наведению, вручную).', 'SwkVideoAutoplay'),
      p('restartOnPause', 'boolean', 'false', 'Сбрасывает позицию воспроизведения в 00:00 при паузе.', 'bool'),
      p('muted', 'boolean', 'true', 'Начальное состояние звука.', 'bool'),
    ],
  },

  // === UTILITIES & MOTION ===
  animation: {
    properties: [
      p(
        'type',
        "'spring-pop' | 'fade' | 'scale-up' | 'scale-down' | 'slide-top' | 'slide-bottom' | 'slide-left' | 'slide-right' | 'shake'",
        "'spring-pop'",
        'Пресет анимации на базе пружин Material Design 3 Expressive (разделение Spatial/Effects).',
        'SwkAnimationType'
      ),
      p('speed', "'fast' | 'default' | 'slow'", "'default'", 'Скорость пружины M3 Expressive (fast 350/150ms, default 500/200ms, slow 650/300ms).', 'SwkMotionSpeed'),
      p('playKey', 'number', '0', 'Счётчик для повторного перезапуска анимации.', 'int'),
    ],
    tokens: [
      { token: '--swk-motion-spatial-{fast|default|slow}-{curve|duration}', purpose: 'Spatial-пружины M3 Expressive (damping 0.6/0.8, overshoot на transform)' },
      { token: '--swk-motion-effects-{fast|default|slow}-{curve|duration}', purpose: 'Effects-пружины M3 Expressive (damping 1.0, без overshoot на opacity/color)' },
    ],
  },
  inverse: {
    properties: [
      p('mode', "'light' | 'dark'", "'light'", 'Целевая контрастная тема вложенной области.', 'SwkThemeMode'),
    ],
  },
  parallax: {
    properties: [
      p('title', 'string', "'SECTOR 07 · ORBITAL ARRAY'", 'Заголовок параллакс-сцены.', 'string'),
      p('subtitle', 'string', "'Scroll this container...'", 'Подзаголовок сцены.', 'string'),
    ],
  },
  print: {
    properties: [
      p('mode', "'screen-only' | 'print-only'", "'screen-only'", 'Показывает блок только на экране или только при печати.', 'SwkPrintMode'),
      p('simulatePrint', 'boolean', 'false', 'Локальная симуляция режима @media print в браузере.', 'bool'),
    ],
  },
  scroll: {
    properties: [
      p('targetId', 'string', 'required', 'ID якорного элемента для плавного скролла.', 'string'),
      p('label', 'string', 'required', 'Текст кнопки перехода.', 'string'),
    ],
  },
  scrollspy: {
    properties: [
      p('sections', '{ id: string; title: string; body: string }[]', '[]', 'Отслеживаемые секции с индикацией через IntersectionObserver.', 'List<SwkSpySection>'),
    ],
  },
  transition: {
    properties: [
      p('effect', "'fade' | 'scale-up' | 'slide-bottom' | 'slide-top'", "'slide-bottom'", 'Эффект появления оверлея при наведении.', 'SwkTransitionEffect'),
      p('overlay', 'ReactNode', 'required', 'Слой контента, раскрываемый по hover.', 'RenderFragment Overlay'),
    ],
  },
  utility: {
    properties: [
      p('bordered', 'boolean', 'true', 'Тонкая 1px граница --swk-border-default.', 'bool'),
      p('elevated', 'boolean', 'false', 'Поверхность elevated и внешняя тень.', 'bool'),
      p('scrollable', 'boolean', 'false', 'Ограничение высоты с вертикальной прокруткой.', 'bool'),
    ],
  },
  visibility: {
    properties: [
      p('mode', "'visible' | 'hidden' | 'hover-reveal'", "'visible'", 'Управление отображением или проявлением по наведению.', 'SwkVisibilityMode'),
    ],
  },
};

const DEFAULT_STATES: StateSpec[] = [
  { name: 'default', trigger: 'Базовое отображение', cssHook: '.swk-*', description: 'Спокойное состояние с 1px контуром SS14.' },
  { name: 'hover', trigger: 'Наведение курсора', cssHook: ':hover', description: 'Мягкая подсветка границы и поверхности.' },
  { name: 'focus', trigger: 'Фокус ввода', cssHook: ':focus-visible', description: 'Тонкая рамка --swk-focus-border и мягкий ореол --swk-focus-halo.' },
  { name: 'active', trigger: 'Выбрано / нажато', cssHook: '.is-active / :active', description: 'Подчёркнутое активное состояние.' },
];

const DEFAULT_PROPS: PropSpec[] = [
  p('children', 'ReactNode', '—', 'Вложенное содержимое компонента.', 'RenderFragment? ChildContent'),
  p('className', 'string?', 'undefined', 'Дополнительные SCSS-классы модификации.', 'string? Class'),
];

export function getComponentSpec(id: string): ComponentSpec {
  if (id === 'button') return BUTTON_SPEC;

  const catalogItem = COMPONENT_CATALOG.find((c) => c.id === id) ?? COMPONENT_CATALOG[0];
  const override = COMPONENT_META_OVERRIDES[id];
  const pascal = toPascal(catalogItem.id);
  const razorName = `Swk${pascal}`;

  return {
    id: catalogItem.id,
    name: catalogItem.name,
    category: catalogItem.category,
    status: 'stable',
    purpose: catalogItem.summary,
    uikitReference: catalogItem.uikitUrl,
    references: {
      tgui: 'Высокая плотность, чёткий 1px контур и компактная типографика TGUI',
      ss14: 'Цветовая палитра SS14 Nanotrasen и семантические статусы Palettes.cs',
      uikit: catalogItem.uikitUrl,
    },
    properties: override?.properties ?? DEFAULT_PROPS,
    events: override?.events ?? [
      {
        name: 'interaction',
        payload: 'component-specific callback',
        description: 'Событие пользовательского взаимодействия передаётся через чистый колбэк без привязки к DOM.',
        sboxCallback: 'Action? OnChange / OnClick',
      },
    ],
    states: override?.states ?? DEFAULT_STATES,
    variants: override?.variants ?? [
      { name: 'default', intent: 'Базовый стиль SS14', description: 'Стандартная поверхность --swk-bg-surface с 1px рамкой.' },
      { name: 'primary', intent: 'Акцент SS14 Navy', description: 'Выделение ключевого блока или элемента.' },
      { name: 'secondary', intent: 'Вторичный SS14 Cyan-Slate', description: 'Дополнительный акцентный тон.' },
    ],
    sizes: [
      { name: 'small', height: '24-26px', paddingX: '8-10px', fontSize: '12px', iconSize: '15px', description: 'Плотный терминальный масштаб.' },
      { name: 'medium', height: '30-34px', paddingX: '12-14px', fontSize: '13px', iconSize: '16px', description: 'Стандартный рабочий масштаб.' },
      { name: 'large', height: '38-42px', paddingX: '16-20px', fontSize: '14px', iconSize: '18px', description: 'Крупный акцентный масштаб.' },
    ],
    layoutRules: override?.layoutRules ?? [
      'Компоновка построена на Flexbox (совместимо с Yoga в S&box Panel).',
      'Все отступы, цвета и рамки берутся исключительно из токенов --swk-*.',
      'Не используется box-shadow: inset и CSS-wide ключевые слова в transition/box-shadow.',
    ],
    tokens: override?.tokens ?? [
      { token: '--swk-bg-surface / --swk-bg-elevated', purpose: 'Поверхности компонента' },
      { token: '--swk-border-default / --swk-border-strong', purpose: 'Тонкие 1px границы' },
      { token: '--swk-focus-border / --swk-focus-halo', purpose: 'Аккуратный контур фокуса' },
      { token: '--swk-text-primary / --swk-text-secondary', purpose: 'Типографика' },
    ],
    usageExamples: [],
    sbox: {
      razorClassName: razorName,
      basePanel: 'Panel (Sandbox.UI Razor Component)',
      stylesheetFile: `${razorName}.razor.scss`,
      layoutNotes: [
        `Контейнер .swk-${catalogItem.id} опирается на display: flex и токен-отступы, что переносится в S&box Yoga без переписывания раскладки.`,
      ],
      stylingNotes: [
        'Используются только совместимые с S&box свойства (border, background-color, flex, gap, transform, transition, внешние box-shadow, border-shape: polygon).',
        'Состояния выражены через :hover/:active/:focus и явные классы .is-active / .is-disabled.',
      ],
      compatibilityNotes: [
        'Совместим со ScreenPanel и WorldPanel; логика состояния отделена от браузерных DOM API.',
      ],
      pseudocodeRazor: `@namespace SpaceWebKit.UI
@inherits Panel

<root class="swk-${catalogItem.id}">
    @ChildContent
</root>

@code {
    public RenderFragment? ChildContent { get; set; }
}`,
    },
  };
}
