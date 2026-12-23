import { COMPONENT_CATALOG } from '@swk/design-system';

export type AppRoute =
  | { type: 'home' }
  | { type: 'docs-overview' }
  | { type: 'docs-tokens' }
  | { type: 'docs-component'; id: string };

const RAW_BASE = import.meta.env.BASE_URL || '/';
const BASE_PREFIX = RAW_BASE === '/' ? '' : RAW_BASE.replace(/\/+$/, '');

function withBase(path: string): string {
  if (!BASE_PREFIX) return path;
  if (path === '/') return `${BASE_PREFIX}/`;
  return `${BASE_PREFIX}${path}`;
}

function stripBase(pathname: string): string {
  if (!BASE_PREFIX) return pathname;
  if (pathname === BASE_PREFIX || pathname === `${BASE_PREFIX}/`) return '/';
  if (pathname.startsWith(`${BASE_PREFIX}/`)) {
    return pathname.slice(BASE_PREFIX.length);
  }
  return pathname;
}

export function routeToPath(route: AppRoute): string {
  switch (route.type) {
    case 'home':
      return withBase('/');
    case 'docs-overview':
      return withBase('/docs');
    case 'docs-tokens':
      return withBase('/docs/tokens');
    case 'docs-component':
      return withBase(`/docs/${route.id}`);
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

  const relativePath = stripBase(pathname);
  const clean = relativePath.replace(/\/+$/, '') || '/';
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
