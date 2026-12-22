import type { MouseEvent } from 'react';
import {
  COMPONENT_CATALOG,
  SWK_THEMES,
  type SwkShapeMode,
  type SwkThemeId,
} from '@swk/design-system';
import { Icon } from '@swk/components';
import { routeToPath, type AppRoute } from '../router';
import type { ViewportPreset } from './PreviewStage';

interface TopbarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  theme: SwkThemeId;
  onThemeChange: (theme: SwkThemeId) => void;
  shape: SwkShapeMode;
  onShapeChange: (shape: SwkShapeMode) => void;
  viewport: ViewportPreset;
  onViewportChange: (viewport: ViewportPreset) => void;
  mobileNavOpen: boolean;
  onToggleMobileNav: () => void;
}

const VIEWPORTS: { id: ViewportPreset; label: string }[] = [
  { id: 'full', label: 'Full' },
  { id: '1024', label: '1024' },
  { id: '768', label: '768' },
  { id: '390', label: '390' },
];

const SHORT_THEME_LABELS: Record<SwkThemeId, string> = {
  nanotrasen: 'SS14 Navy',
  'ss14-system': 'SS14 Cyan',
  'light-neutral': 'Light',
};

export function Topbar({
  route,
  onNavigate,
  theme,
  onThemeChange,
  shape,
  onShapeChange,
  viewport,
  onViewportChange,
  mobileNavOpen,
  onToggleMobileNav,
}: TopbarProps) {
  const isDocs = route.type !== 'home';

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
        <div className="docs-toolbar-group docs-toolbar-group--shape" title="Surface Geometry">
          <div className="docs-segmented">
            <button
              type="button"
              className={`docs-segmented__btn ${shape === 'nano' ? 'is-active' : ''}`}
              onClick={() => onShapeChange('nano')}
            >
              SS14 Chamfer
            </button>
            <button
              type="button"
              className={`docs-segmented__btn ${shape === 'tgui' ? 'is-active' : ''}`}
              onClick={() => onShapeChange('tgui')}
            >
              TGUI Sharp
            </button>
          </div>
        </div>

        {isDocs && (
          <div
            className="docs-toolbar-group docs-toolbar-group--viewport"
            title="Preview Viewport Width"
          >
            <Icon name="desktop_windows" size={15} className="docs-toolbar-icon" />
            <div className="docs-segmented">
              {VIEWPORTS.map((vp) => (
                <button
                  key={vp.id}
                  type="button"
                  className={`docs-segmented__btn ${viewport === vp.id ? 'is-active' : ''}`}
                  onClick={() => onViewportChange(vp.id)}
                >
                  {vp.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="docs-toolbar-group docs-toolbar-group--theme" title="Theme">
          <Icon
            name={theme === 'light-neutral' ? 'light_mode' : 'dark_mode'}
            size={15}
            className="docs-toolbar-icon"
          />
          <div className="docs-segmented docs-theme-pills">
            {SWK_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`docs-segmented__btn ${theme === t.id ? 'is-active' : ''}`}
                onClick={() => onThemeChange(t.id)}
              >
                <span
                  className="docs-swatch-dot"
                  style={{ backgroundColor: t.swatches.primary }}
                />
                <span>{SHORT_THEME_LABELS[t.id]}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="docs-theme-cycle-btn"
            aria-label="Switch theme"
            onClick={() => {
              const idx = SWK_THEMES.findIndex((t) => t.id === theme);
              const next = SWK_THEMES[(idx + 1) % SWK_THEMES.length];
              onThemeChange(next.id);
            }}
          >
            <span
              className="docs-swatch-dot"
              style={{
                backgroundColor:
                  SWK_THEMES.find((t) => t.id === theme)?.swatches.primary,
              }}
            />
            <span>{SHORT_THEME_LABELS[theme]}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
