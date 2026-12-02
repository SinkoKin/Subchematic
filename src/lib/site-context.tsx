import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useReducedMotion } from './useReducedMotion';

type SiteContextValue = {
  reducedMotion: boolean;
  introDone: boolean;
  showIntro: boolean;
  finishIntro: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

const INTRO_KEY = 'subs-intro-seen';

function introShouldShow(reduced: boolean) {
  if (typeof window === 'undefined') return false;
  if (reduced) return false;
  if (new URLSearchParams(window.location.search).has('skipIntro')) return false;
  try {
    return !window.sessionStorage.getItem(INTRO_KEY);
  } catch {
    return true;
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(() => introShouldShow(reducedMotion));
  const [introDone, setIntroDone] = useState(() => !introShouldShow(reducedMotion));

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* storage may be unavailable */
    }
    setShowIntro(false);
    setIntroDone(true);
  }, []);

  const value = useMemo(
    () => ({ reducedMotion, introDone, showIntro, finishIntro }),
    [reducedMotion, introDone, showIntro, finishIntro],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error('useSite must be used inside SiteProvider');
  return context;
}
