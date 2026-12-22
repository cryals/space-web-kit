import { useCallback, useEffect, useState } from 'react';
import type { SwkMotionScheme, SwkShapeMode, SwkThemeId } from '@swk/design-system';
import type { ViewportPreset } from './components/PreviewStage';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { ButtonPage } from './pages/ButtonPage';
import { ComponentPage } from './pages/ComponentPage';
import { HomePage } from './pages/HomePage';
import { OverviewPage } from './pages/OverviewPage';
import { TokensPage } from './pages/TokensPage';
import { parseLocation, routeToPath, type AppRoute } from './router';

function getInitialPrefs() {
  const params = new URLSearchParams(window.location.search);
  const rawTheme = params.get('theme');
  const theme: SwkThemeId =
    rawTheme === 'ss14-system' ||
    rawTheme === 'light-neutral' ||
    rawTheme === 'nanotrasen'
      ? rawTheme
      : 'nanotrasen';

  const rawShape = params.get('shape');
  const shape: SwkShapeMode = rawShape === 'tgui' ? 'tgui' : 'nano';

  const rawMotion = params.get('motion');
  const motion: SwkMotionScheme = rawMotion === 'standard' ? 'standard' : 'expressive';

  return {
    theme,
    shape,
    motion,
    route: parseLocation(window.location.pathname, window.location.search),
  };
}

export function App() {
  const initial = getInitialPrefs();
  const [theme, setTheme] = useState<SwkThemeId>(initial.theme);
  const [shape, setShape] = useState<SwkShapeMode>(initial.shape);
  const [motionScheme, setMotionScheme] = useState<SwkMotionScheme>(initial.motion);
  const [viewport, setViewport] = useState<ViewportPreset>('full');
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-swk-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-swk-shape', shape);
  }, [shape]);

  useEffect(() => {
    document.documentElement.setAttribute('data-swk-motion', motionScheme);
  }, [motionScheme]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseLocation(window.location.pathname, window.location.search));
      setMobileNavOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileNavOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileNavOpen]);

  const handleNavigate = useCallback((nextRoute: AppRoute) => {
    const nextPath = routeToPath(nextRoute);
    if (window.location.pathname !== nextPath || window.location.search !== '') {
      window.history.pushState(null, '', nextPath);
    }
    setRoute(nextRoute);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const isHome = route.type === 'home';

  return (
    <div className="docs-shell">
      <Topbar
        route={route}
        onNavigate={handleNavigate}
        theme={theme}
        onThemeChange={setTheme}
        shape={shape}
        onShapeChange={setShape}
        viewport={viewport}
        onViewportChange={setViewport}
        mobileNavOpen={mobileNavOpen}
        onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)}
      />

      {isHome ? (
        <>
          <Sidebar
            route={route}
            onNavigate={handleNavigate}
            mobileOpen={mobileNavOpen}
            onCloseMobile={() => setMobileNavOpen(false)}
            drawerOnly
          />
          <HomePage
            theme={theme}
            onThemeChange={setTheme}
            shape={shape}
            onShapeChange={setShape}
            onNavigate={handleNavigate}
          />
        </>
      ) : (
        <div className="docs-workspace">
          <Sidebar
            route={route}
            onNavigate={handleNavigate}
            mobileOpen={mobileNavOpen}
            onCloseMobile={() => setMobileNavOpen(false)}
          />
          <main className="docs-main">
            {route.type === 'docs-overview' && (
              <OverviewPage onNavigate={handleNavigate} />
            )}
            {route.type === 'docs-tokens' && (
              <TokensPage
                theme={theme}
                onThemeChange={setTheme}
                motionScheme={motionScheme}
                onMotionSchemeChange={setMotionScheme}
              />
            )}
            {route.type === 'docs-component' && route.id === 'button' && (
              <ButtonPage viewport={viewport} />
            )}
            {route.type === 'docs-component' && route.id !== 'button' && (
              <ComponentPage componentId={route.id} viewport={viewport} />
            )}
          </main>
        </div>
      )}
    </div>
  );
}
