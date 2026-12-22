import type { ComponentSpec } from './types';

export const BUTTON_SPEC: ComponentSpec = {
  id: 'button',
  name: 'Button',
  category: 'actions',
  status: 'stable',
  purpose:
    'Базовый интерактивный элемент SPACE-WEB-KIT в стиле SS14 + TGUI: плотные пропорции, тонкая 1px обводка по всему периметру (включая 45° фаски SS14), рубленые иконки Google Material Symbols Sharp и переработанный аккуратный фокус.',
  uikitReference: 'https://getuikit.com/docs/button',
  references: {
    tgui: 'TGstation TGUI (компактные высоты 24/30/38px, быстрый 70ms отклик, selected/fluid/icon)',
    ss14: 'Space Station 14 (палитра NanotrasenStylesheet, 45° фаски button.svg, стыковка групп OpenRight/OpenBoth/OpenLeft)',
    uikit: 'https://getuikit.com/docs/button (варианты, размеры, fullWidth, button-group, иконки)',
  },
  properties: [
    {
      name: 'variant',
      type: "'primary' | 'secondary' | 'default' | 'danger' | 'ghost' | 'link'",
      defaultValue: "'default'",
      description: 'Семантический вариант оформления из палитры SS14.',
      sboxParamType: 'SwkButtonVariant',
    },
    {
      name: 'size',
      type: "'small' | 'medium' | 'large'",
      defaultValue: "'medium'",
      description: 'Размер контрола (24px / 30px / 38px) и масштаб иконки.',
      sboxParamType: 'SwkControlSize',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Блокирует взаимодействие и переводит контрол в приглушённое состояние.',
      sboxParamType: 'bool',
    },
    {
      name: 'loading',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Отображает спиннер и временно блокирует повторный клик.',
      sboxParamType: 'bool',
    },
    {
      name: 'icon',
      type: 'SwkIconName | undefined',
      defaultValue: 'undefined',
      description: 'Имя рубленой иконки Google Material Symbols Sharp.',
      sboxParamType: 'string?',
    },
    {
      name: 'iconPosition',
      type: "'left' | 'right'",
      defaultValue: "'left'",
      description: 'Положение иконки относительно подписи.',
      sboxParamType: 'SwkIconPosition',
    },
    {
      name: 'fullWidth',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Растягивает кнопку на 100% ширины контейнера.',
      sboxParamType: 'bool',
    },
    {
      name: 'selected',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Фиксирует активное состояние (SS14 Positive Green).',
      sboxParamType: 'bool',
    },
    {
      name: 'square',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Отключает 45° фаски для конкретной кнопки (строгие 2px углы TGUI).',
      sboxParamType: 'bool',
    },
  ],
  events: [
    {
      name: 'click',
      payload: '(event: MouseEvent) => void',
      description: 'Вызывается при активации, если disabled === false и loading === false.',
      sboxCallback: 'Action? OnClick',
    },
  ],
  states: [
    { name: 'default', trigger: 'Покой', cssHook: '.swk-btn', description: 'Базовый вид с тонкой 1px обводкой.' },
    { name: 'hover', trigger: 'Наведение', cssHook: ':hover / .swk-is-hovered', description: 'Подсветка заливки и 1px контура.' },
    { name: 'active', trigger: 'Нажатие', cssHook: ':active / .swk-is-active', description: 'Затемнение поверхности и сдвиг 1px.' },
    { name: 'focus', trigger: 'Клавиатурный фокус', cssHook: ':focus-visible / .swk-is-focused', description: 'Подсветка тонкой рамки --swk-focus-border + мягкий плотный ореол без грубой отступающей рамки.' },
    { name: 'disabled', trigger: 'disabled = true', cssHook: ':disabled / .swk-is-disabled', description: 'Приглушённая палитра, клик заблокирован.' },
    { name: 'loading', trigger: 'loading = true', cssHook: '.swk-is-loading', description: 'Встроенный спиннер, повторный клик заблокирован.' },
    { name: 'selected', trigger: 'selected = true', cssHook: '.swk-is-selected', description: 'Выбранный toggle-режим в SS14 Green.' },
  ],
  variants: [
    { name: 'primary', intent: 'Главное действие (SS14 Navy)', description: 'Основная операция панели или формы.' },
    { name: 'secondary', intent: 'Вторичное действие (SS14 Cyan-Slate)', description: 'Альтернативное заметное действие.' },
    { name: 'default', intent: 'Стандартное действие (SS14 Slate)', description: 'Рабочая кнопка для инструментов и консолей.' },
    { name: 'danger', intent: 'Опасное действие (SS14 Red)', description: 'Удаление, сброс, аварийная блокировка.' },
    { name: 'ghost', intent: 'Низкоприоритетное действие', description: 'Прозрачная в покое, тонкая 1px рамка при наведении.' },
    { name: 'link', intent: 'Текстовая ссылка', description: 'Без подложки, с подчёркиванием при наведении и фокусе.' },
  ],
  sizes: [
    { name: 'small', height: '24px', paddingX: '9px', fontSize: '11px', iconSize: '15px', description: 'Компактные таблицы, тулбары, плотные терминалы.' },
    { name: 'medium', height: '30px', paddingX: '13px', fontSize: '13px', iconSize: '17px', description: 'Базовый размер по умолчанию.' },
    { name: 'large', height: '38px', paddingX: '18px', fontSize: '14px', iconSize: '19px', description: 'Крупные диалоги и главные действия.' },
  ],
  layoutRules: [
    'Внутренняя компоновка строго на Flexbox (inline-flex, align-items: center, justify-content: center).',
    'Точная 1px обводка по всему 6-гранному периметру включая 45° фаски (в браузере - 2-слойный polygon; в S&box - нативный border-shape: polygon + border: 1px solid).',
    'ButtonGroup использует стыковку SS14 OpenRight / OpenBoth / OpenLeft с единой 1px перегородкой.',
  ],
  tokens: [
    { token: '--swk-primary / --swk-primary-border', purpose: 'Заливка и тонкий 1px контур primary' },
    { token: '--swk-secondary / --swk-secondary-border', purpose: 'Заливка и контур secondary' },
    { token: '--swk-default-bg / --swk-default-border', purpose: 'Поверхность и контур default' },
    { token: '--swk-danger / --swk-danger-border', purpose: 'Опасное действие danger' },
    { token: '--swk-positive / --swk-positive-border', purpose: 'Активное состояние selected' },
    { token: '--swk-focus-border / --swk-focus-halo', purpose: 'Подсветка рамки и мягкий ореол фокуса' },
  ],
  usageExamples: [
    {
      title: 'Variants',
      code: `<Button variant="primary">Launch</Button>
<Button variant="secondary">Configure</Button>
<Button variant="default">Inspect</Button>
<Button variant="danger">Purge</Button>
<Button variant="ghost">Cancel</Button>
<Button variant="link">Logs</Button>`,
    },
    {
      title: 'Material Symbols Sharp Icons & Loading',
      code: `<Button variant="primary" icon="power_settings_new">Activate Reactor</Button>
<Button variant="default" icon="arrow_forward" iconPosition="right">Next Sector</Button>
<Button variant="default" icon="settings" ariaLabel="Settings" />
<Button variant="primary" loading>Synchronizing...</Button>`,
    },
    {
      title: 'SS14 Joined ButtonGroup',
      code: `<ButtonGroup>
  <Button variant="default" icon="shield">Safe</Button>
  <Button variant="default" icon="bolt" selected>Override</Button>
  <Button variant="danger" icon="warning">Lockdown</Button>
</ButtonGroup>`,
    },
  ],
  sbox: {
    razorClassName: 'SwkButton',
    basePanel: 'Panel (Sandbox.UI Razor Component)',
    stylesheetFile: 'SwkButton.razor.scss',
    layoutNotes: [
      'Flexbox-раскладка переносится 1:1 в Yoga-движок S&box Panel.',
      'Иконки Material Symbols Sharp подключаются как .ttf/.woff2 шрифт или SVG/texture-атлас в ресурсах проекта.',
    ],
    stylingNotes: [
      'В S&box двухслойный clip-path упрощается до нативного border-shape: polygon(...) + border: 1px solid var(--_btn-border).',
      'Фокус использует :focus с border-color: var(--swk-focus-border) и filter: drop-shadow(0 0 3px var(--swk-focus-halo)).',
      'Нигде не используется box-shadow: inset.',
    ],
    compatibilityNotes: [
      'Работает одинаково в ScreenPanel (HUD/меню) и WorldPanel (терминалы в 3D-мире).',
    ],
    pseudocodeRazor: `@namespace SpaceWebKit.UI
@inherits Panel

<root class="@BuildClasses()" onclick="@HandleClick">
    @if (Loading)
    {
        <span class="swk-btn__spinner" />
    }
    else if (!string.IsNullOrEmpty(Icon) && IconPosition == SwkIconPosition.Left)
    {
        <SwkIcon Name="@Icon" class="swk-btn__icon" />
    }

    @if (ChildContent is not null)
    {
        <span class="swk-btn__label">@ChildContent</span>
    }

    @if (!Loading && !string.IsNullOrEmpty(Icon) && IconPosition == SwkIconPosition.Right)
    {
        <SwkIcon Name="@Icon" class="swk-btn__icon" />
    }
</root>`,
  },
};
