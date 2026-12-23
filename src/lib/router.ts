import { useEffect, useState, useCallback } from 'react';

export type AppRoute = '/' | '/subscribe' | '/recycle' | '/relief';

const VALID_ROUTES: AppRoute[] = ['/', '/subscribe', '/recycle', '/relief'];
const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
const USE_HASH_ROUTING = BASE_PATH.length > 0;

export function normalizeRoute(rawPath: string): AppRoute {
  const withoutHash = rawPath.replace(/^#/, '');
  let stripped = withoutHash;
  if (BASE_PATH && stripped.startsWith(BASE_PATH)) {
    stripped = stripped.slice(BASE_PATH.length);
  }
  const cleaned = stripped.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(cleaned as AppRoute)) {
    return cleaned as AppRoute;
  }
  return '/';
}

function readCurrentRoute(): AppRoute {
  if (USE_HASH_ROUTING) {
    if (window.location.hash) {
      return normalizeRoute(window.location.hash);
    }
    return normalizeRoute(window.location.pathname);
  }
  return normalizeRoute(window.location.pathname);
}

export function useRouter() {
  const [route, setRoute] = useState<AppRoute>(readCurrentRoute);

  useEffect(() => {
    const syncRoute = () => setRoute(readCurrentRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const navigate = useCallback((to: AppRoute) => {
    const target = normalizeRoute(to);
    if (USE_HASH_ROUTING) {
      const nextHash = target === '/' ? '#/' : `#${target}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
    } else if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { route, navigate };
}
