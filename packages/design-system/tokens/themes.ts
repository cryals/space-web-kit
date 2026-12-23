export type SwkShapeMode = 'nano' | 'tgui';

export type SwkColorMode = 'dark' | 'light';

export type SwkPaletteId = 'nanotrasen' | 'ss14-system';

export type SwkThemeId = SwkPaletteId | 'light-neutral';

export interface SwkPaletteMeta {
  id: SwkPaletteId;
  name: string;
  origin: string;
  description: string;
  swatches: {
    canvas: string;
    surface: string;
    primary: string;
    secondary: string;
    danger: string;
    accent: string;
  };
  lightSwatches: {
    canvas: string;
    surface: string;
    primary: string;
    secondary: string;
    danger: string;
    accent: string;
  };
}

export const SWK_PALETTES: readonly SwkPaletteMeta[] = [
  {
    id: 'nanotrasen',
    name: 'Navy',
    origin: 'SS14 NanotrasenStylesheet (Default)',
    description:
      'Глубокая палитра Navy (#4b5076), Cyan-Slate (#384e60), Green (#367843), Red (#a82428) и Gold (#a88b5e) в темном и светлом режимах.',
    swatches: {
      canvas: '#13151d',
      surface: '#1a1d27',
      primary: '#4b5076',
      secondary: '#384e60',
      danger: '#a82428',
      accent: '#a88b5e',
    },
    lightSwatches: {
      canvas: '#f3f5f8',
      surface: '#ffffff',
      primary: '#484d75',
      secondary: '#384e60',
      danger: '#b42225',
      accent: '#8f7448',
    },
  },
  {
    id: 'ss14-system',
    name: 'Cyan',
    origin: 'SS14 SystemStylesheet',
    description:
      'Системная палитра Cyan (#3b5568), Slate (#43474d), Green (#367843), Red (#a82428) и Maroon (#9b2236) в темном и светлом режимах.',
    swatches: {
      canvas: '#131619',
      surface: '#1a1e23',
      primary: '#3b5568',
      secondary: '#43474d',
      danger: '#a82428',
      accent: '#9b2236',
    },
    lightSwatches: {
      canvas: '#f1f5f7',
      surface: '#ffffff',
      primary: '#2d5d73',
      secondary: '#434c54',
      danger: '#b42225',
      accent: '#9b2236',
    },
  },
] as const;

export interface SwkThemeMeta {
  id: SwkThemeId;
  name: string;
  origin: string;
  mode: SwkColorMode;
  description: string;
  swatches: SwkPaletteMeta['swatches'];
}

// Backwards-compatible list for consumers referencing SWK_THEMES
export const SWK_THEMES: readonly SwkThemeMeta[] = [
  {
    id: 'nanotrasen',
    name: 'Navy',
    origin: SWK_PALETTES[0].origin,
    mode: 'dark',
    description: SWK_PALETTES[0].description,
    swatches: SWK_PALETTES[0].swatches,
  },
  {
    id: 'ss14-system',
    name: 'Cyan',
    origin: SWK_PALETTES[1].origin,
    mode: 'dark',
    description: SWK_PALETTES[1].description,
    swatches: SWK_PALETTES[1].swatches,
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
