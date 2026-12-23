import { useMemo, useState, type MouseEvent } from 'react';
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  type CatalogItem,
} from '@swk/design-system';
import { Icon, usePresence } from '@swk/components';
import { routeToPath, type AppRoute } from '../router';

interface SidebarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  drawerOnly?: boolean;
}

export function Sidebar({
  route,
  onNavigate,
  mobileOpen,
  onCloseMobile,
  drawerOnly = false,
}: SidebarProps) {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();
  const backdropPresence = usePresence(mobileOpen, 'default');
  const clearPresence = usePresence(Boolean(query), 'fast');

  const grouped = useMemo(() => {
    const filtered = COMPONENT_CATALOG.filter((item) => {
      if (!normalized) return true;
      return (
        item.name.toLowerCase().includes(normalized) ||
        item.id.toLowerCase().includes(normalized) ||
        item.summary.toLowerCase().includes(normalized)
      );
    });

    return COMPONENT_CATEGORIES.map((category) => ({
      category,
      items: filtered.filter((item) => item.category === category.id),
    })).filter((g) => g.items.length > 0);
  }, [normalized]);

  const totalMatches = grouped.reduce((acc, g) => acc + g.items.length, 0);

  const navClick = (target: AppRoute) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <>
      {backdropPresence.mounted && (
        <div
          className={[
            'docs-sidebar-backdrop',
            backdropPresence.isExiting && 'swk-is-exiting',
          ]
            .filter(Boolean)
            .join(' ')}
          onClick={backdropPresence.isExiting ? undefined : onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={[
          'docs-sidebar',
          drawerOnly && 'docs-sidebar--drawer-only',
          mobileOpen && 'is-mobile-open',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label="Component Navigation"
      >
        <div className="docs-sidebar__drawer-head">
          <div className="docs-brand">
            <span className="docs-brand__mark">SWK</span>
            <span className="docs-brand__name">SPACE-WEB-KIT</span>
          </div>
          <button
            type="button"
            className="docs-menu-btn docs-menu-btn--inside"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="docs-sidebar__search">
          <div className="docs-search-box">
            <Icon name="search" size={15} className="docs-search-box__icon" />
            <input
              type="search"
              className="docs-search-box__input"
              placeholder="Search 81 components..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search components"
            />
            {clearPresence.mounted && (
              <button
                type="button"
                className={[
                  'docs-search-box__clear',
                  clearPresence.isExiting && 'swk-is-exiting',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <Icon name="close" size={14} />
              </button>
            )}
          </div>

          <div className="docs-sidebar__meta">
            <span>
              {totalMatches} / {COMPONENT_CATALOG.length} components
            </span>
            <span className="docs-muted" style={{ fontSize: 11 }}>
              SS14 + TGUI
            </span>
          </div>
        </div>

        <div className="docs-sidebar__scroll">
          <div className="docs-nav-group">
            <div className="docs-nav-group__title">Getting Started</div>
            <a
              href={routeToPath({ type: 'home' })}
              className={`docs-nav-item ${route.type === 'home' ? 'is-active' : ''}`}
              style={{ textDecoration: 'none' }}
              onClick={navClick({ type: 'home' })}
            >
              <span>Home</span>
            </a>
            <a
              href={routeToPath({ type: 'docs-overview' })}
              className={`docs-nav-item ${route.type === 'docs-overview' ? 'is-active' : ''}`}
              style={{ textDecoration: 'none' }}
              onClick={navClick({ type: 'docs-overview' })}
            >
              <span>Docs Overview &amp; S&amp;box</span>
            </a>
            <a
              href={routeToPath({ type: 'docs-tokens' })}
              className={`docs-nav-item ${route.type === 'docs-tokens' ? 'is-active' : ''}`}
              style={{ textDecoration: 'none' }}
              onClick={navClick({ type: 'docs-tokens' })}
            >
              <span>Design Tokens &amp; SS14 Palette</span>
            </a>
          </div>

          {grouped.map(({ category, items }) => (
            <div key={category.id} className="docs-nav-group">
              <div className="docs-nav-group__title">
                <span>{category.label}</span>
                <span className="docs-nav-group__count">{items.length}</span>
              </div>
              {items.map((item: CatalogItem) => {
                const isActive = route.type === 'docs-component' && route.id === item.id;
                const target: AppRoute = { type: 'docs-component', id: item.id };
                return (
                  <a
                    key={item.id}
                    href={routeToPath(target)}
                    className={`docs-nav-item ${isActive ? 'is-active' : ''}`}
                    style={{ textDecoration: 'none' }}
                    onClick={navClick(target)}
                  >
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </div>
          ))}

          {grouped.length === 0 && (
            <div className="docs-sidebar__empty">Ничего не найдено по запросу «{query}».</div>
          )}
        </div>
      </aside>
    </>
  );
}
