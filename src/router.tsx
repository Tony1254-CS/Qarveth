'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export type TransitionPhase = 'idle' | 'covering' | 'revealing';

export interface RouteMeta {
  code: string;
  label: string;
}

interface RouterContextValue {
  path: string;
  navigate: (to: string) => void;
  transitionPhase: TransitionPhase;
  transitionMeta: RouteMeta | null;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
  transitionPhase: 'idle',
  transitionMeta: null,
});

function normalizePath(raw: string): string {
  if (!raw || raw === '') return '/';
  const clean = raw.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean.startsWith('/') ? clean : `/${clean}`;
}

function getRouteMeta(targetPath: string): RouteMeta {
  if (targetPath === '/') return { code: '00', label: 'QARVETH STUDIO' };
  if (targetPath === '/services' || targetPath.startsWith('/services/')) {
    return { code: '01', label: 'ENGINEERING PRACTICES' };
  }
  if (targetPath === '/solutions') return { code: '02', label: 'ARCHITECTURE TOPOLOGIES' };
  if (targetPath === '/insights' || targetPath.startsWith('/insights/')) {
    return { code: '03', label: 'TECHNICAL MEMOS' };
  }
  if (targetPath === '/about') return { code: '04', label: 'STUDIO CHARTER' };
  if (targetPath === '/contact') return { code: '05', label: 'PROJECT SCOPING' };
  return { code: '00', label: 'QARVETH' };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>('idle');
  const [transitionMeta, setTransitionMeta] = useState<RouteMeta | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    const handlePopState = () => {
      clearTimers();
      setTransitionPhase('idle');
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      clearTimers();
    };
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, hash] = to.split('#');
    const targetPath = normalizePath(rawPath || '/');
    const currentPath = normalizePath(window.location.pathname);

    if (targetPath === currentPath) {
      if (hash) {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      window.history.pushState({}, '', to);
      setPath(targetPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    clearTimers();
    setTransitionMeta(getRouteMeta(targetPath));
    setTransitionPhase('covering');

    const swapTimer = window.setTimeout(() => {
      window.history.pushState({}, '', to);
      setPath(targetPath);
      window.scrollTo({ top: 0, behavior: 'auto' });

      const revealTimer = window.setTimeout(() => {
        setTransitionPhase('revealing');

        if (hash) {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'auto' });
        }

        const idleTimer = window.setTimeout(() => {
          setTransitionPhase('idle');
        }, 420);
        timersRef.current.push(idleTimer);
      }, 65);
      timersRef.current.push(revealTimer);
    }, 300);

    timersRef.current.push(swapTimer);
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate, transitionPhase, transitionMeta }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
