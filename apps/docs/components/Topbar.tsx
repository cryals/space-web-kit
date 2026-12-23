import { useMemo, type MouseEvent } from 'react';
import {
  COMPONENT_CATALOG,
  getMotionSchemeDescription,
  SWK_MOTION_SCHEMES,
  SWK_PALETTES,
  type SwkColorMode,
  type SwkLocale,
  type SwkMotionScheme,
  type SwkPaletteId,
  type SwkShapeMode,
} from '@swk/design-system';
import { Icon } from '@swk/components';
import { useLocale } from '../i18n';
import { routeToPath, type AppRoute } from '../router';
import type { ViewportPreset } from './PreviewStage';
import { SegmentedControl, type SegmentedOption } from './SegmentedControl';

interface TopbarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  palette: SwkPaletteId;
  onPaletteChange: (palette: SwkPaletteId) => void;
  colorMode: SwkColorMode;
  onColorModeChange: (mode: SwkColorMode) => void;
  shape: SwkShapeMode;
  onShapeChange: (shape: SwkShapeMode) => void;
  motionScheme: SwkMotionScheme;
  onMotionSchemeChange: (scheme: SwkMotionScheme) => void;
  viewport: ViewportPreset;
  onViewportChange: (viewport: ViewportPreset) => void;
  mobileNavOpen: boolean;
  onToggleMobileNav: () => void;
}

const SHAPE_OPTIONS: readonly SegmentedOption<SwkShapeMode>[] = [
  { id: 'nano', label: 'Chamfer' },
  { id: 'tgui', label: 'Sharp' },
];

const LOCALE_OPTIONS: readonly SegmentedOption<SwkLocale>[] = [
  { id: 'ru', label: 'RU', title: 'Русский язык' },
  { id: 'en', label: 'EN', title: 'English language' },
];

const COMPACT_MOTION_LABELS: Record<SwkMotionScheme, string> = {
  expressive: 'M3E',
  standard: 'Std',
  reduced: 'Red',
  off: 'Off',
};

const PALETTE_OPTIONS: readonly SegmentedOption<SwkPaletteId>[] = SWK_PALETTES.map((p) => ({
  id: p.id,
  label: (
    <>
      <span
        className="docs-swatch-dot"
        style={{ backgroundColor: p.swatches.primary }}
      />
      <span>{p.name}</span>
    </>
  ),
}));

export function Topbar({
  route,
  onNavigate,
  palette,
  onPaletteChange,
  colorMode,
  onColorModeChange,
  shape,
  onShapeChange,
  motionScheme,
  onMotionSchemeChange,
  viewport,
  onViewportChange,
  mobileNavOpen,
  onToggleMobileNav,
}: TopbarProps) {
  const { locale, setLocale, tr } = useLocale();
  const isDocs = route.type !== 'home';
  const activePalette = SWK_PALETTES.find((p) => p.id === palette) ?? SWK_PALETTES[0];

  const motionOptions = useMemo<readonly SegmentedOption<SwkMotionScheme>[]>(
    () =>
      SWK_MOTION_SCHEMES.map((m) => ({
        id: m.id,
        label: COMPACT_MOTION_LABELS[m.id],
        title: getMotionSchemeDescription(m, locale),
      })),
    [locale]
  );

  const viewportOptions = useMemo<readonly SegmentedOption<ViewportPreset>[]>(
    () => [
      { id: 'full', label: tr('100%', 'Full') },
      { id: '1024', label: '1024' },
      { id: '768', label: '768' },
      { id: '390', label: '390' },
    ],
    [tr]
  );

  const navLink = (target: AppRoute) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <header className="docs-topbar">
      <div className="docs-topbar__left">
        <button
          type="button"
          className="docs-menu-btn"
          onClick={onToggleMobileNav}
          aria-label={
            mobileNavOpen
              ? tr('Закрыть меню навигации', 'Close navigation menu')
              : tr('Открыть меню навигации', 'Open navigation menu')
          }
          aria-expanded={mobileNavOpen}
        >
          <Icon name={mobileNavOpen ? 'close' : 'menu'} size={19} />
        </button>

        <a
          href={routeToPath({ type: 'home' })}
          className="docs-brand"
          style={{ textDecoration: 'none' }}
          onClick={navLink({ type: 'home' })}
        >
          <span className="docs-brand__mark">SWK</span>
          <span className="docs-brand__name">SPACE-WEB-KIT</span>
        </a>
        <span className="docs-version">v1.0</span>

        <nav className="docs-topnav" aria-label={tr('Основная навигация', 'Primary')}>
          <a
            href={routeToPath({ type: 'docs-overview' })}
            className={`docs-topnav__link ${route.type === 'docs-overview' ? 'is-active' : ''}`}
            style={{ textDecoration: 'none' }}
            onClick={navLink({ type: 'docs-overview' })}
          >
            {tr('Документация', 'Docs')}
          </a>
          <a
            href={routeToPath({ type: 'docs-component', id: 'button' })}
            className={`docs-topnav__link ${route.type === 'docs-component' ? 'is-active' : ''}`}
            style={{ textDecoration: 'none' }}
            onClick={navLink({ type: 'docs-component', id: 'button' })}
          >
            {tr('Компоненты', 'Components')}
            <span className="docs-pill">{COMPONENT_CATALOG.length}</span>
          </a>
          <a
            href={routeToPath({ type: 'docs-tokens' })}
            className={`docs-topnav__link ${route.type === 'docs-tokens' ? 'is-active' : ''}`}
            style={{ textDecoration: 'none' }}
            onClick={navLink({ type: 'docs-tokens' })}
          >
            {tr('Дизайн-система', 'Design System')}
          </a>
        </nav>
      </div>

      <div className="docs-topbar__right">
        <div
          className="docs-toolbar-group docs-toolbar-group--motion"
          title={tr('Профиль анимаций M3E', 'M3E Motion Profile')}
        >
          <Icon name="bolt" size={14} className="docs-toolbar-icon" />
          <SegmentedControl
            options={motionOptions}
            value={motionScheme}
            onChange={onMotionSchemeChange}
            ariaLabel={tr('Профиль анимаций', 'Motion Profile')}
          />
        </div>

        <div
          className="docs-toolbar-group docs-toolbar-group--shape"
          title={tr('Геометрия граней', 'Surface Geometry')}
        >
          <SegmentedControl
            options={SHAPE_OPTIONS}
            value={shape}
            onChange={onShapeChange}
            ariaLabel={tr('Геометрия граней', 'Surface Geometry')}
          />
        </div>

        {isDocs && (
          <div
            className="docs-toolbar-group docs-toolbar-group--viewport"
            title={tr('Ширина области превью', 'Preview Viewport Width')}
          >
            <Icon name="desktop_windows" size={15} className="docs-toolbar-icon" />
            <SegmentedControl
              options={viewportOptions}
              value={viewport}
              onChange={onViewportChange}
              ariaLabel={tr('Ширина превью', 'Preview Viewport Width')}
            />
          </div>
        )}

        <div
          className="docs-toolbar-group docs-toolbar-group--theme"
          title={tr('Палитра и тема', 'Palette & Color Mode')}
        >
          <SegmentedControl
            options={PALETTE_OPTIONS}
            value={palette}
            onChange={onPaletteChange}
            ariaLabel={tr('Палитра', 'Palette')}
            className="docs-theme-pills"
          />

          <button
            type="button"
            className="docs-theme-cycle-btn"
            aria-label={tr('Переключить палитру', 'Switch palette')}
            onClick={() => {
              const idx = SWK_PALETTES.findIndex((p) => p.id === palette);
              const next = SWK_PALETTES[(idx + 1) % SWK_PALETTES.length];
              onPaletteChange(next.id);
            }}
          >
            <span
              className="docs-swatch-dot"
              style={{ backgroundColor: activePalette.swatches.primary }}
            />
            <span>{activePalette.name}</span>
          </button>

          <button
            type="button"
            className={`docs-mode-toggle ${colorMode === 'light' ? 'is-light' : 'is-dark'}`}
            aria-label={
              colorMode === 'dark'
                ? tr('Переключить на светлую тему', 'Switch to light theme')
                : tr('Переключить на темную тему', 'Switch to dark theme')
            }
            title={
              colorMode === 'dark'
                ? tr('Переключить на светлую тему', 'Switch to light theme')
                : tr('Переключить на темную тему', 'Switch to dark theme')
            }
            onClick={() => onColorModeChange(colorMode === 'dark' ? 'light' : 'dark')}
          >
            <span key={colorMode} className="docs-mode-toggle__icon">
              <Icon name={colorMode === 'dark' ? 'dark_mode' : 'light_mode'} size={16} />
            </span>
          </button>
        </div>

        <div
          className="docs-toolbar-group docs-toolbar-group--lang"
          title={tr('Язык интерфейса', 'Interface Language')}
        >
          <SegmentedControl
            options={LOCALE_OPTIONS}
            value={locale}
            onChange={setLocale}
            ariaLabel={tr('Язык сайта', 'Language')}
          />
        </div>
      </div>
    </header>
  );
}
