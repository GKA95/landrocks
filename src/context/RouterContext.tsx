import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AppRoute, ROUTES_META } from '../config/routes';

interface RouterContextValue {
  currentRoute: AppRoute;
  queryParams: URLSearchParams;
  navigate: (to: string) => void;
  attachedChecklistSummary: string;
  setAttachedChecklistSummary: (summary: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function parseLocation(): { route: AppRoute; params: URLSearchParams } {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const validRoutes = Object.keys(ROUTES_META) as AppRoute[];
  const matched = validRoutes.includes(pathname as AppRoute) ? (pathname as AppRoute) : '/';
  return {
    route: matched,
    params: new URLSearchParams(window.location.search),
  };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(parseLocation);
  const [attachedChecklistSummary, setAttachedChecklistSummary] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setLocationState(parseLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update document title & meta description per route for clean SPA SEO
  useEffect(() => {
    const meta = ROUTES_META[locationState.route];
    document.title = meta.seoTitle;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', meta.seoDescription);
    updateMeta('meta[property="og:title"]', meta.seoTitle);
    updateMeta('meta[property="og:description"]', meta.seoDescription);
    updateMeta('meta[name="twitter:title"]', meta.seoTitle);
    updateMeta('meta[name="twitter:description"]', meta.seoDescription);
  }, [locationState.route]);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('http') || to.startsWith('tel:') || to.startsWith('mailto:')) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }

    const [rawPath, rawSearch] = to.split('?');
    const cleanPath = rawPath.replace(/\/+$/, '') || '/';
    const validRoutes = Object.keys(ROUTES_META) as AppRoute[];
    const targetRoute: AppRoute = validRoutes.includes(cleanPath as AppRoute)
      ? (cleanPath as AppRoute)
      : '/';

    const fullUrl = rawSearch ? `${targetRoute}?${rawSearch}` : targetRoute;
    window.history.pushState({}, '', fullUrl);
    setLocationState({
      route: targetRoute,
      params: new URLSearchParams(rawSearch || ''),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <RouterContext.Provider
      value={{
        currentRoute: locationState.route,
        queryParams: locationState.params,
        navigate,
        attachedChecklistSummary,
        setAttachedChecklistSummary,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
