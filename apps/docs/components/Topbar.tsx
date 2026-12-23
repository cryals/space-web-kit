import type { MouseEvent } from 'react';
import {
  COMPONENT_CATALOG,
  SWK_MOTION_SCHEMES,
  SWK_PALETTES,
  type SwkColorMode,
  type SwkMotionScheme,
  type SwkPaletteId,
  type SwkShapeMode,
} from '@swk/design-system';
import { Icon } from '@swk/components';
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

const VIEWPORT_OPTIONS: readonly SegmentedOption<ViewportPreset>[] = [
  { id: 'full', label: 'Full' },
  { id: '1024', label: '1024' },
  { id: '768', label: '768' },
  { id: '390', label: '390' },
];

const SHAPE_OPTIONS: readonly SegmentedOption<SwkShapeMode>[] = [
  { id: 'nano', label: 'Chamfer' },
  { id: 'tgui', label: 'Sharp' },
];

const COMPACT_MOTION_LABELS: Record<SwkMotionScheme, string> = {
  expressive: 'M3E',
  standard: 'Std',
  reduced: 'Red',
  off: 'Off',
};

const MOTION_OPTIONS: readonly SegmentedOption<SwkMotionScheme>[] = SWK_MOTION_SCHEMES.map(
  (m) => ({
    id: m.id,
    label: COMPACT_MOTION_LABELS[m.id],
    title: m.description,
  })
);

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
  const isDocs = route.type !== 'home';
  const activePalette = SWK_PALETTES.find((p) => p.id === palette) ?? SWK_PALETTES[0];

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
          aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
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

        <nav className="docs-topnav" aria-label="Primary">
          <a
            href={routeToPath({ type: 'docs-overview' })}
            className={`docs-topnav__link ${route.type === 'docs-overview' ? 'is-active' : ''}`}
            style={{ textDecoration: 'none' }}
            onClick={navLink({ type: 'docs-overview' })}
          >
            Docs
          </a>
          <a
            href={routeToPath({ type: 'docs-component', id: 'button' })}
            className={`docs-topnav__link ${route.type === 'docs-component' ? 'is-active' : ''}`}
            style={{ textDecoration: 'none' }}
            onClick={navLink({ type: 'docs-component', id: 'button' })}
          >
            Components
            <span className="docs-pill">{COMPONENT_CATALOG.length}</span>
          </a>
          <a
            href={routeToPath({ type: 'docs-tokens' })}
            className={`docs-topnav__link ${route.type === 'docs-tokens' ? 'is-active' : ''}`}
            style={{ textDecoration: 'none' }}
            onClick={navLink({ type: 'docs-tokens' })}
          >
            Design System
          </a>
        </nav>
      </div>

      <div className="docs-topbar__right">
        <div className="docs-toolbar-group docs-toolbar-group--motion" title="M3E Motion Profile">
          <Icon name="bolt" size={14} className="docs-toolbar-icon" />
          <SegmentedControl
            options={MOTION_OPTIONS}
            value={motionScheme}
            onChange={onMotionSchemeChange}
            ariaLabel="Motion Profile"
          />
        </div>

        <div className="docs-toolbar-group docs-toolbar-group--shape" title="Surface Geometry">
          <SegmentedControl
            options={SHAPE_OPTIONS}
            value={shape}
            onChange={onShapeChange}
            ariaLabel="Surface Geometry"
          />
        </div>

        {isDocs && (
          <div
            className="docs-toolbar-group docs-toolbar-group--viewport"
            title="Preview Viewport Width"
          >
            <Icon name="desktop_windows" size={15} className="docs-toolbar-icon" />
            <SegmentedControl
              options={VIEWPORT_OPTIONS}
              value={viewport}
              onChange={onViewportChange}
              ariaLabel="Preview Viewport Width"
            />
          </div>
        )}

        <div className="docs-toolbar-group docs-toolbar-group--theme" title="Palette & Color Mode">
          <SegmentedControl
            options={PALETTE_OPTIONS}
            value={palette}
            onChange={onPaletteChange}
            ariaLabel="Palette"
            className="docs-theme-pills"
          />

          <button
            type="button"
            className="docs-theme-cycle-btn"
            aria-label="Switch palette"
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
            aria-label={colorMode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={colorMode === 'dark' ? 'Переключить на светлую тему' : 'Переключить на темную тему'}
            onClick={() => onColorModeChange(colorMode === 'dark' ? 'light' : 'dark')}
          >
            <span key={colorMode} className="docs-mode-toggle__icon">
              <Icon name={colorMode === 'dark' ? 'dark_mode' : 'light_mode'} size={16} />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
