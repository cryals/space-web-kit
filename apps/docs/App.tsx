import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  getMotionExitMs,
  type SwkColorMode,
  type SwkLocale,
  type SwkMotionScheme,
  type SwkPaletteId,
  type SwkShapeMode,
} from '@swk/design-system';
import { getActiveMotionScheme } from '@swk/components';
import { BootSkeletonOverlay } from './components/BootSkeletonOverlay';
import type { ViewportPreset } from './components/PreviewStage';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { LocaleProvider } from './i18n';
import { ButtonPage } from './pages/ButtonPage';
import { ComponentPage } from './pages/ComponentPage';
import { HomePage } from './pages/HomePage';
import { OverviewPage } from './pages/OverviewPage';
import { TokensPage } from './pages/TokensPage';
import { parseLocation, routeToPath, type AppRoute } from './router';

function getRouteKey(route: AppRoute): string {
  return route.type === 'docs-component' ? `${route.type}:${route.id}` : route.type;
}

function getInitialPrefs() {
  const params = new URLSearchParams(window.location.search);
  const rawTheme = params.get('theme');
  const rawMode = params.get('mode');

  const palette: SwkPaletteId = rawTheme === 'ss14-system' || rawTheme === 'cyan' ? 'ss14-system' : 'nanotrasen';
  const colorMode: SwkColorMode =
    rawMode === 'light' || rawTheme === 'light-neutral' ? 'light' : 'dark';

  const rawShape = params.get('shape');
  const shape: SwkShapeMode = rawShape === 'tgui' ? 'tgui' : 'nano';

  const rawMotion = params.get('motion');
  // M3 Expressive (`expressive`) is enabled by default unless explicitly overridden via `?motion=...`
  const motion: SwkMotionScheme =
    rawMotion === 'expressive' ||
    rawMotion === 'standard' ||
    rawMotion === 'reduced' ||
    rawMotion === 'off'
      ? rawMotion
      : 'expressive';

  const rawLang = params.get('lang');
  let storedLang: string | null = null;
  try {
    storedLang = window.localStorage.getItem('swk-locale');
  } catch {
    storedLang = null;
  }
  const locale: SwkLocale =
    rawLang === 'en' || rawLang === 'ru'
      ? rawLang
      : storedLang === 'en' || storedLang === 'ru'
        ? storedLang
        : 'ru';

  return {
    palette,
    colorMode,
    shape,
    motion,
    locale,
    route: parseLocation(window.location.pathname, window.location.search),
  };
}

export function App() {
  const initialRef = useRef<ReturnType<typeof getInitialPrefs> | null>(null);
  if (!initialRef.current) {
    initialRef.current = getInitialPrefs();
  }
  const initial = initialRef.current;

  const [palette, setPalette] = useState<SwkPaletteId>(initial.palette);
  const [colorMode, setColorMode] = useState<SwkColorMode>(initial.colorMode);
  const [shape, setShape] = useState<SwkShapeMode>(initial.shape);
  const [motionScheme, setMotionScheme] = useState<SwkMotionScheme>(initial.motion);
  const [locale, setLocaleState] = useState<SwkLocale>(initial.locale);
  const [viewport, setViewport] = useState<ViewportPreset>('full');
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [displayedRoute, setDisplayedRoute] = useState<AppRoute>(initial.route);
  const [routePhase, setRoutePhase] = useState<'entering' | 'exiting'>('entering');
  const [booted, setBooted] = useState<boolean>(() => initial.motion === 'off');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const setLocale = useCallback((next: SwkLocale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem('swk-locale', next);
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const bootVariantRef = useRef<'home' | 'docs'>(
    initial.route.type === 'home' ? 'home' : 'docs'
  );

  // Sync root data attributes synchronously before paint so M3E boot animations read the right profile on frame 0
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-swk-theme', palette);
  }, [palette]);

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-swk-mode', colorMode);
  }, [colorMode]);

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-swk-shape', shape);
  }, [shape]);

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-swk-motion', motionScheme);
  }, [motionScheme]);

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.title =
      locale === 'en'
        ? 'SPACE-WEB-KIT - Universal UI Kit Documentation'
        : 'SPACE-WEB-KIT - Документация универсального UI Kit';
  }, [locale]);

  // Mark initial boot complete only AFTER all staggered M3E boot animations have settled
  // (130ms base + stagger + 500ms spatial default) so removing `.is-booting` never snaps running springs.
  useEffect(() => {
    if (booted) return;
    const ms = motionScheme === 'reduced' ? 340 : 1020;
    const timer = window.setTimeout(() => setBooted(true), ms);
    return () => window.clearTimeout(timer);
  }, [booted, motionScheme]);

  // Interruptible two-phase page-to-page route transition (Home <-> Docs <-> Tokens <-> Component)
  useEffect(() => {
    const nextKey = getRouteKey(route);
    const currentKey = getRouteKey(displayedRoute);
    if (nextKey === currentKey) return;

    const exitMs = getMotionExitMs('fast', getActiveMotionScheme());
    if (exitMs <= 0) {
      setDisplayedRoute(route);
      setRoutePhase('entering');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    setRoutePhase('exiting');
    const timer = window.setTimeout(() => {
      setDisplayedRoute(route);
      setRoutePhase('entering');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, exitMs);

    return () => window.clearTimeout(timer);
  }, [route, displayedRoute]);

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
  }, []);

  const isDisplayedHome = displayedRoute.type === 'home';
  const displayedRouteKey = getRouteKey(displayedRoute);
  const leavingWorkspace =
    !isDisplayedHome && routePhase === 'exiting' && route.type === 'home';

  return (
    <LocaleProvider locale={locale} onChange={setLocale}>
      <div className={['docs-shell', !booted && 'is-booting'].filter(Boolean).join(' ')}>
        <BootSkeletonOverlay variant={bootVariantRef.current} />

        <Topbar
          route={route}
          onNavigate={handleNavigate}
          palette={palette}
          onPaletteChange={setPalette}
          colorMode={colorMode}
          onColorModeChange={setColorMode}
          shape={shape}
          onShapeChange={setShape}
          motionScheme={motionScheme}
          onMotionSchemeChange={setMotionScheme}
          viewport={viewport}
          onViewportChange={setViewport}
          mobileNavOpen={mobileNavOpen}
          onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)}
        />

        {isDisplayedHome ? (
          <>
            <Sidebar
              route={route}
              onNavigate={handleNavigate}
              mobileOpen={mobileNavOpen}
              onCloseMobile={() => setMobileNavOpen(false)}
              drawerOnly
            />
            <div
              key="route-home"
              className={`docs-route-stage docs-route-stage--home is-route-${routePhase}`}
            >
              <HomePage
                palette={palette}
                onPaletteChange={setPalette}
                colorMode={colorMode}
                onColorModeChange={setColorMode}
                shape={shape}
                onShapeChange={setShape}
                motionScheme={motionScheme}
                onMotionSchemeChange={setMotionScheme}
                onNavigate={handleNavigate}
              />
            </div>
          </>
        ) : (
          <div
            className={[
              'docs-workspace',
              leavingWorkspace && 'is-workspace-exiting',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <Sidebar
              route={route}
              onNavigate={handleNavigate}
              mobileOpen={mobileNavOpen}
              onCloseMobile={() => setMobileNavOpen(false)}
            />
            <main className="docs-main">
              <div
                key={displayedRouteKey}
                className={`docs-route-stage is-route-${routePhase}`}
              >
                {displayedRoute.type === 'docs-overview' && (
                  <OverviewPage onNavigate={handleNavigate} />
                )}
                {displayedRoute.type === 'docs-tokens' && (
                  <TokensPage
                    palette={palette}
                    onPaletteChange={setPalette}
                    colorMode={colorMode}
                    onColorModeChange={setColorMode}
                    motionScheme={motionScheme}
                    onMotionSchemeChange={setMotionScheme}
                  />
                )}
                {displayedRoute.type === 'docs-component' && displayedRoute.id === 'button' && (
                  <ButtonPage viewport={viewport} />
                )}
                {displayedRoute.type === 'docs-component' && displayedRoute.id !== 'button' && (
                  <ComponentPage componentId={displayedRoute.id} viewport={viewport} />
                )}
              </div>
            </main>
          </div>
        )}
      </div>
    </LocaleProvider>
  );
}
