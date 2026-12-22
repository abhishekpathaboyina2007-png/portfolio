import { useCallback, useEffect, useState } from 'react';

export type AppRoute = '/' | '/owner';

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function stripBase(pathname: string): string {
  if (!BASE_PREFIX) return pathname || '/';
  if (pathname === BASE_PREFIX) return '/';
  if (pathname.startsWith(`${BASE_PREFIX}/`)) {
    return pathname.slice(BASE_PREFIX.length) || '/';
  }
  return pathname || '/';
}

function withBase(route: AppRoute): string {
  if (!BASE_PREFIX) return route;
  return route === '/' ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${route}`;
}

function resolveRoute(pathname: string): AppRoute {
  const relative = stripBase(pathname).replace(/\/+$/, '') || '/';
  if (relative === '/owner' || relative.startsWith('/owner/')) {
    return '/owner';
  }
  return '/';
}

export function useRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? resolveRoute(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target: AppRoute) => {
    const nextPath = withBase(target);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return { route, navigate };
}
