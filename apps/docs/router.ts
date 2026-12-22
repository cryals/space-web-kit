import { COMPONENT_CATALOG } from '@swk/design-system';

export type AppRoute =
  | { type: 'home' }
  | { type: 'docs-overview' }
  | { type: 'docs-tokens' }
  | { type: 'docs-component'; id: string };

export function routeToPath(route: AppRoute): string {
  switch (route.type) {
    case 'home':
      return '/';
    case 'docs-overview':
      return '/docs';
    case 'docs-tokens':
      return '/docs/tokens';
    case 'docs-component':
      return `/docs/${route.id}`;
  }
}

export function parseLocation(pathname: string, search: string): AppRoute {
  // Support legacy ?page=... links smoothly
  const params = new URLSearchParams(search);
  const legacyPage = params.get('page');
  if (legacyPage) {
    if (legacyPage === 'overview') return { type: 'docs-overview' };
    if (legacyPage === 'tokens') return { type: 'docs-tokens' };
    if (COMPONENT_CATALOG.some((c) => c.id === legacyPage)) {
      return { type: 'docs-component', id: legacyPage };
    }
  }

  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/index.html') {
    return { type: 'home' };
  }

  if (clean === '/docs') {
    return { type: 'docs-overview' };
  }

  if (clean === '/docs/tokens') {
    return { type: 'docs-tokens' };
  }

  if (clean.startsWith('/docs/')) {
    const id = clean.slice('/docs/'.length).toLowerCase();
    if (COMPONENT_CATALOG.some((c) => c.id === id)) {
      return { type: 'docs-component', id };
    }
    return { type: 'docs-overview' };
  }

  return { type: 'home' };
}
