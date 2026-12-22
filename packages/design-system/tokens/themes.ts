export type SwkShapeMode = 'nano' | 'tgui';

export type SwkThemeId = 'nanotrasen' | 'ss14-system' | 'light-neutral';

export interface SwkThemeMeta {
  id: SwkThemeId;
  name: string;
  origin: string;
  mode: 'dark' | 'light';
  description: string;
  swatches: {
    canvas: string;
    surface: string;
    primary: string;
    secondary: string;
    danger: string;
    accent: string;
  };
}

export const SWK_THEMES: readonly SwkThemeMeta[] = [
  {
    id: 'nanotrasen',
    name: 'SS14 Nanotrasen',
    origin: 'SS14 NanotrasenStylesheet (Default)',
    mode: 'dark',
    description:
      'Базовая цветовая палитра SPACE-WEB-KIT из Space Station 14: Navy (#4b5076), Cyan-Slate (#384e60), Green (#367843), Red (#a82428) и Gold (#a88b5e).',
    swatches: {
      canvas: '#13151d',
      surface: '#1a1d27',
      primary: '#4b5076',
      secondary: '#384e60',
      danger: '#a82428',
      accent: '#a88b5e',
    },
  },
  {
    id: 'ss14-system',
    name: 'SS14 System',
    origin: 'SS14 SystemStylesheet',
    mode: 'dark',
    description:
      'Системная палитра SS14: Cyan (#3b5568), Neutral (#43474d), Green (#367843), Red (#a82428) и Maroon (#9b2236).',
    swatches: {
      canvas: '#131619',
      surface: '#1a1e23',
      primary: '#3b5568',
      secondary: '#43474d',
      danger: '#a82428',
      accent: '#9b2236',
    },
  },
  {
    id: 'light-neutral',
    name: 'Light Neutral',
    origin: 'Light Contrast Check',
    mode: 'light',
    description:
      'Светлая проверочная тема для контроля читаемости и контрастности компонентов.',
    swatches: {
      canvas: '#f3f5f8',
      surface: '#ffffff',
      primary: '#484d75',
      secondary: '#384e60',
      danger: '#b42225',
      accent: '#8f7448',
    },
  },
] as const;

export const SEMANTIC_TOKEN_GROUPS = [
  {
    group: 'Surfaces & Backgrounds',
    tokens: [
      { name: '--swk-bg-canvas', role: 'Основной фон приложения / экрана' },
      { name: '--swk-bg-surface', role: 'Поверхность панелей, карточек и окон' },
      { name: '--swk-bg-elevated', role: 'Приподнятые поверхности, меню, дропдауны' },
      { name: '--swk-bg-inset', role: 'Утопленные области, превью-холст, поля ввода' },
      { name: '--swk-bg-subtle', role: 'Мягкая подложка для ховеров и строк' },
    ],
  },
  {
    group: 'Borders & Focus',
    tokens: [
      { name: '--swk-border-subtle', role: 'Тонкие разделители секций (1px)' },
      { name: '--swk-border-default', role: 'Стандартная 1px обводка контролов' },
      { name: '--swk-border-strong', role: 'Усиленная обводка при наведении' },
      { name: '--swk-focus-border', role: 'Подсветка тонкой рамки в фокусе (SS14 Gold / Cyan)' },
      { name: '--swk-focus-halo', role: 'Плотный полупрозрачный внешний ореол фокуса' },
    ],
  },
  {
    group: 'Text & Foreground',
    tokens: [
      { name: '--swk-text-primary', role: 'Основной текст и подписи контролов' },
      { name: '--swk-text-secondary', role: 'Вспомогательные подписи и описания' },
      { name: '--swk-text-muted', role: 'Метаданные, плейсхолдеры, отключённый текст' },
      { name: '--swk-text-on-accent', role: 'Текст поверх залитых акцентных элементов' },
    ],
  },
  {
    group: 'Interactive Intent Colors (SS14 Palette)',
    tokens: [
      { name: '--swk-primary', role: 'Основное действие (SS14 Navy)' },
      { name: '--swk-secondary', role: 'Вторичное действие (SS14 Cyan-Slate)' },
      { name: '--swk-danger', role: 'Деструктивное действие (SS14 Red)' },
      { name: '--swk-positive', role: 'Подтверждение / выбранное состояние (SS14 Green)' },
      { name: '--swk-warning', role: 'Предупреждение (SS14 Amber)' },
      { name: '--swk-highlight', role: 'Акцент / фокус (SS14 Gold)' },
    ],
  },
] as const;
